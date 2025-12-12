const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const cors = require('cors');
const Database = require('better-sqlite3');
const ComicRuleEngine = require('./rules');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? true // Allow all origins in production (frontend served from same server)
    : ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files - check frontend/dist first (production), then backend/public (legacy)
const frontendDistPath = path.join(__dirname, '..', 'frontend', 'dist');
const backendPublicPath = path.join(__dirname, 'public');

// Try frontend/dist first for production
app.use(express.static(frontendDistPath));
// Fallback to backend/public for local development
app.use(express.static(backendPublicPath));

// Simple in-memory database
let users = [];
let comics = [];
let recommendationHistory = [];
let nextUserId = 1;
let nextHistoryId = 1;

// Initialize rule engine
const ruleEngine = new ComicRuleEngine();

// Database path
const DB_PATH = path.join(__dirname, '..', 'diogenese.db');

// Helper functions - Load from SQLite database
function loadComicsFromDB() {
  try {
    const db = new Database(DB_PATH);
    const rows = db.prepare('SELECT * FROM comics').all();
    db.close();

    comics = rows.map(row => ({
      id: row.id,
      title: row.title,
      genre: row.genre,
      tipe: row.tipe,
      release_date: row.release_date,
      status: row.status,
      rating: parseFloat(row.rating),
      peak_view: parseInt(row.peak_view),
      score: 0,
      matched_rules: []
    }));

    console.log(`Loaded ${comics.length} comics from database`);
    return true;
  } catch (error) {
    console.error('Error loading comics from database:', error);
    return false;
  }
}

// Fallback: Load from CSV if database is empty
async function loadComicsFromCSV() {
  try {
    const csvPath = path.join(__dirname, '..', 'data', 'datachina.csv');
    const csvContent = await fs.readFile(csvPath, 'utf-8');

    const lines = csvContent.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());

    comics = lines.slice(1).map((line, idx) => {
      const values = line.split(',').map(v => v.trim());
      const comic = { id: idx + 1 };

      headers.forEach((header, i) => {
        comic[header.toLowerCase()] = values[i];
      });

      // Convert rating to float
      if (comic.rating) comic.rating = parseFloat(comic.rating);
      if (comic.peak_view) comic.peak_view = parseInt(comic.peak_view);

      return comic;
    });

    console.log(`Loaded ${comics.length} comics from CSV`);
    return true;
  } catch (error) {
    console.error('Error loading comics from CSV:', error);
    return false;
  }
}

function hashPassword(password) {
  // Simple hash function (in production use bcrypt)
  return Buffer.from(password).toString('base64');
}

function verifyPassword(password, hash) {
  return Buffer.from(password).toString('base64') === hash;
}

// API Routes

// Register
app.post('/api/register', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Semua field wajib diisi' });
  }

  if (users.find(u => u.username === username)) {
    return res.status(400).json({ error: 'Username sudah ada' });
  }

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email sudah terdaftar' });
  }

  const newUser = {
    id: nextUserId++,
    username,
    email,
    password_hash: hashPassword(password),
    created_at: new Date().toISOString()
  };

  users.push(newUser);

  res.json({
    id: newUser.id,
    username: newUser.username,
    email: newUser.email
  });
});

// Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username dan password wajib diisi' });
  }

  const user = users.find(u => u.username === username);

  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'Username atau password salah' });
  }

  res.json({
    id: user.id,
    username: user.username,
    email: user.email
  });
});

// Get recommendations
app.post('/api/recommend', (req, res) => {
  const { userId, genre, tipe, status, min_rating, min_year } = req.body;

  // Helper to capitalize first letter
  const capitalize = (str) => str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : '';

  const preferences = {
    genres: genre ? genre.split(',').map(g => capitalize(g.trim())) : [],
    types: tipe ? [capitalize(tipe)] : [],
    statuses: status ? [capitalize(status)] : [],
    min_rating: min_rating ? parseFloat(min_rating) : 0,
    min_year: min_year ? parseInt(min_year) : 0
  };

  console.log('Received request with preferences:', preferences);

  const recommendations = ruleEngine.forwardChain(preferences, comics);
  const topRecommendations = recommendations.slice(0, 10);

  // Save to history if user is logged in
  if (userId) {
    const explanations = {};
    topRecommendations.forEach(comic => {
      explanations[comic.title] = ruleEngine.explainRecommendation(comic);
    });

    const history = {
      id: nextHistoryId++,
      user_id: userId,
      search_params: preferences,
      results: topRecommendations.map(r => r.title),
      explanations,
      created_at: new Date().toISOString()
    };

    recommendationHistory.push(history);
  }

  res.json({
    recommendations: topRecommendations,
    explanations: topRecommendations.reduce((acc, comic) => {
      acc[comic.title] = ruleEngine.explainRecommendation(comic);
      return acc;
    }, {})
  });
});

// Get recommendation explanation
app.get('/api/recommendation-explanation/:comicTitle', (req, res) => {
  const { comicTitle } = req.params;
  const { historyId } = req.query;

  if (historyId) {
    const history = recommendationHistory.find(h => h.id === parseInt(historyId));
    if (history && history.explanations) {
      return res.json({
        explanation: history.explanations[decodeURIComponent(comicTitle)] || 'Penjelasan tidak tersedia'
      });
    }
  }

  res.json({ explanation: 'Penjelasan tidak tersedia' });
});

// Get user history
app.get('/api/history/:userId', (req, res) => {
  const { userId } = req.params;
  const userHistory = recommendationHistory
    .filter(h => h.user_id === parseInt(userId))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  res.json(userHistory);
});

// Get all comics
app.get('/api/comics', (req, res) => {
  res.json(comics);
});

// Serve index.html for client-side routing
app.get('*', (req, res) => {
  const fs = require('fs');
  // Try frontend/dist first (production), then backend/public (legacy)
  if (fs.existsSync(path.join(frontendDistPath, 'index.html'))) {
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  } else {
    res.sendFile(path.join(backendPublicPath, 'index.html'));
  }
});

// Start server
async function start() {
  // Try loading from database first
  let comicsLoaded = loadComicsFromDB();

  // If database is empty or failed, try CSV as fallback
  if (!comicsLoaded || comics.length === 0) {
    console.log('Database empty or not available, trying CSV...');
    comicsLoaded = await loadComicsFromCSV();
  }

  if (!comicsLoaded || comics.length === 0) {
    console.warn('Warning: Could not load comics. Starting with empty database.');
  }

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Total comics loaded: ${comics.length}`);
  });
}

start();

