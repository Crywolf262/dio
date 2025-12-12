# Diogenese - Comic Recommendation System

Sistem rekomendasi komik menggunakan Forward Chaining Rule Engine, dibangun dengan Node.js + Express untuk backend dan React + Vite untuk frontend.

## Struktur Direktori

```
diogenese/
├── backend/              # Node.js + Express API
│   ├── server.js        # Main server file
│   ├── rules.js         # Forward Chaining Rule Engine
│   ├── package.json     # Backend dependencies (5 packages)
│   └── public/          # Static files (built from frontend)
├── frontend/            # React + Vite
│   ├── src/
│   │   ├── pages/       # Login, Register, Home, History
│   │   ├── components/  # RecommendationCard
│   │   ├── styles/      # CSS files
│   │   └── App.jsx      # Main app component
│   ├── index.html       # HTML entry point
│   ├── vite.config.js   # Vite configuration
│   └── package.json     # Frontend dependencies
├── data/
│   └── datachina.csv    # Comic data
├── package.json         # Root scripts
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## Setup & Installation

### Prerequisites
- Node.js 14+ dan npm

### 1. Kloning dan Navigasi
```bash
cd diogenese
```

### 2. Install Dependencies
```bash
npm run setup
# atau manual:
cd backend && npm install
cd ../frontend && npm install
cd ..
```

### 3. Development Mode
```bash
npm run dev
```

Ini akan menjalankan:
- Backend API: `http://localhost:3000`
- Frontend Dev Server: `http://localhost:5173`

### 4. Build untuk Production
```bash
npm run build
# Frontend akan di-build ke backend/public
```

### 5. Run Production
```bash
npm start
# Backend akan serve frontend dari http://localhost:3000
```

## Features

### Backend (Express.js)
- **User Authentication**: Register dan Login (simple password hashing)
- **Comic Database**: Load data dari CSV
- **Forward Chaining Rule Engine**: 
  - 17 rules berdasarkan genre, tipe, status, rating, dan tahun
  - Intelligent filtering dan scoring
  - Explanation generation
- **API Endpoints**:
  - `POST /api/register` - Registrasi user
  - `POST /api/login` - Login user
  - `POST /api/recommend` - Get recommendations
  - `GET /api/history/:userId` - Get recommendation history
  - `GET /api/comics` - Get all comics

### Frontend (React + Vite)
- **Pages**:
  - Login - Autentikasi user
  - Register - Daftar user baru
  - Home - Search dan filter komik
  - History - Lihat riwayat pencarian
- **Components**:
  - RecommendationCard - Display komik dengan penjelasan
- **Features**:
  - Filter berdasarkan genre, tipe, status, rating, tahun
  - Explanation rules untuk setiap rekomendasi
  - Search history
  - Responsive design

## Rule Engine

### Available Rules (17 Total)

#### Genre Rules
- `action_lover` (Weight: 2.0)
- `fantasy_enthusiast` (Weight: 1.8)
- `drama_seeker` (Weight: 1.5)
- `comedy_lover` (Weight: 1.3)

#### Type Rules
- `manga_preference` (Weight: 1.5)
- `manhwa_preference` (Weight: 1.5)
- `manhua_preference` (Weight: 1.5)

#### Status Rules
- `ongoing_preference` (Weight: 1.2)
- `completed_preference` (Weight: 1.2)

#### Rating Rules
- `high_rating` (Rating ≥ 8.5) (Weight: 2.0)
- `good_rating` (8.0 ≤ Rating < 8.5) (Weight: 1.5)
- `decent_rating` (7.5 ≤ Rating < 8.0) (Weight: 1.2)

#### Year Rules
- `recent_comics` (≥ 2018) (Weight: 1.3)
- `modern_comics` (2010-2017) (Weight: 1.1)
- `classic_comics` (< 2010) (Weight: 1.0)

#### Combo Rules
- `action_fantasy_combo` (Weight: 2.5)
- `completed_high_rating` (Weight: 2.2)

## Backend Dependencies (5)

```json
{
  "express": "^4.18.2",      // Web framework
  "cors": "^2.8.5",          // CORS middleware
  "dotenv": "^16.0.3",       // Environment variables
  "csv-parser": "^3.0.0",    // CSV parsing
  "body-parser": "^1.20.2"   // Request body parsing
}
```

## Frontend Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "axios": "^1.6.2",
  "vite": "^5.0.0",
  "@vitejs/plugin-react": "^4.2.0"
}
```

## API Examples

### Register
```bash
POST /api/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secure_password"
}
```

### Login
```bash
POST /api/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "secure_password"
}
```

### Get Recommendations
```bash
POST /api/recommend
Content-Type: application/json

{
  "userId": 1,
  "genre": "Action,Fantasy",
  "tipe": "manga",
  "status": "ongoing",
  "min_rating": 8.0,
  "min_year": 2018
}
```

### Get History
```bash
GET /api/history/1
```

## Environment Variables

Buat file `.env` di root direktori:

```
PORT=3000
NODE_ENV=development
```

## Migrasi dari Flask

### What Changed

| Aspek | Flask | Express |
|-------|-------|---------|
| Framework | Flask | Express.js |
| Language | Python | JavaScript |
| Database | SQLAlchemy + SQLite | In-memory (JSON) |
| Rule Engine | Python class | JavaScript class |
| Frontend | Jinja2 templates | React components |
| Build | None | Vite |
| Password | werkzeug.security | Base64 (simple) |

### Key Improvements
1. **Simplified Backend**: In-memory data untuk faster prototyping
2. **Modern Frontend**: React + Vite untuk better UX
3. **Type Safety**: JavaScript ES6+ dengan clear structure
4. **Performance**: Vite untuk faster development
5. **Deployment**: Single Node.js server menjalankan API + frontend

## Development Tips

1. **Hot Reload**: Frontend otomatis reload saat ada perubahan
2. **Console Logs**: Backend logs tersedia di terminal
3. **CORS**: Frontend dev server di-proxy ke backend automatically
4. **Data Persistence**: Data hilang saat server restart (use database untuk production)

## Future Improvements

- [ ] Integrate real database (MongoDB, PostgreSQL)
- [ ] Add JWT authentication
- [ ] Implement recommendation caching
- [ ] Add unit tests
- [ ] Deploy to production (Heroku, Vercel, etc.)
- [ ] Add more advanced filtering options
- [ ] Implement user ratings untuk better recommendations

## License

MIT
