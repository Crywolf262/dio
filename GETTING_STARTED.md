# Diogenese - Getting Started Guide

## Instalasi Cepat (3 Langkah)

### Langkah 1: Install Dependencies
```bash
cd diogenese
npm run setup
```
Ini akan install dependencies di `backend/` dan `frontend/`

### Langkah 2: Run Development Server
```bash
npm run dev
```

### Langkah 3: Akses Aplikasi
- Frontend: `http://localhost:5173` (dev)
- Backend API: `http://localhost:3000`
- Production: `http://localhost:3000` (setelah build)

---

## Command Reference

### Setup
```bash
npm run setup              # Install semua dependencies
npm run backend:install   # Install hanya backend
npm run frontend:install  # Install hanya frontend
```

### Development
```bash
npm run dev               # Run backend + frontend (recommended)
npm run backend:dev       # Run hanya backend
npm run frontend:dev      # Run hanya frontend
```

### Production
```bash
npm run build             # Build frontend ke backend/public
npm start                 # Start server production
```

---

## Workflow Development

### 1. Backend Changes
Edit file di `backend/` (server.js atau rules.js):
```bash
npm run backend:dev
# Server akan auto-restart saat ada perubahan
```

### 2. Frontend Changes
Edit file di `frontend/src/`:
```bash
npm run frontend:dev
# Browser akan auto-reload
```

### 3. Keduanya Sekaligus
```bash
npm run dev
# Terminal akan show output dari kedua server
```

---

## Troubleshooting

### Port sudah digunakan
```bash
# Jika port 3000 sudah digunakan
PORT=3001 npm run backend:dev

# Jika port 5173 sudah digunakan
# Edit frontend/vite.config.js: server.port = 5174
```

### Module not found errors
```bash
# Clear node_modules dan reinstall
rm -rf node_modules backend/node_modules frontend/node_modules
npm run setup
```

### CSV data tidak load
- Pastikan file `data/datachina.csv` ada
- Check backend console untuk error messages
- Backend akan start tetap tanpa data, tapi recommendation tidak akan working

### Frontend tidak connect ke backend
- Pastikan backend running di http://localhost:3000
- Check browser console untuk network errors
- Vite otomatis proxy requests dari `/api` ke backend

### CORS errors
- Buka `backend/server.js` dan add CORS middleware jika diperlukan:
```javascript
const cors = require('cors');
app.use(cors());
```

---

## File Structure Detail

```
diogenese/
├── backend/
│   ├── server.js              # Express server
│   ├── rules.js               # Rule engine
│   ├── package.json           # Dependencies: express, cors, etc.
│   └── public/                # Build output (frontend)
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx      # Login page
│   │   │   ├── Register.jsx   # Register page
│   │   │   ├── Home.jsx       # Main recommendation page
│   │   │   └── History.jsx    # Search history
│   │   ├── components/
│   │   │   └── RecommendationCard.jsx  # Comic card component
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── Auth.css
│   │   │   ├── Home.css
│   │   │   ├── History.css
│   │   │   └── RecommendationCard.css
│   │   ├── App.jsx            # Main app component
│   │   └── main.jsx           # React entry point
│   ├── index.html             # HTML template
│   ├── vite.config.js         # Vite configuration
│   └── package.json           # Dependencies: react, axios, etc.
│
├── data/
│   └── datachina.csv          # Comic database
│
├── package.json               # Root scripts
├── README.md                  # Documentation
├── ARCHITECTURE.md            # Architecture diagram
├── MIGRATION.md               # Migration notes
├── GETTING_STARTED.md         # This file
├── .env.example               # Environment template
└── .gitignore                # Git ignore rules
```

---

## API Testing dengan CURL

### Register User
```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

### Get Recommendations
```bash
curl -X POST http://localhost:3000/api/recommend \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "genre": "Action,Fantasy",
    "tipe": "manga",
    "status": "ongoing",
    "min_rating": 8.0,
    "min_year": 2015
  }'
```

### Get User History
```bash
curl http://localhost:3000/api/history/1
```

---

## Configuration

### Backend Port (default: 3000)
Buat file `.env`:
```
PORT=3001
NODE_ENV=development
```

### Frontend Vite Port (default: 5173)
Edit `frontend/vite.config.js`:
```javascript
server: {
  port: 5174  // change this
}
```

### Backend API Proxy
Edit `frontend/vite.config.js`:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:3000',  // change this
    changeOrigin: true
  }
}
```

---

## Building untuk Production

### 1. Build Frontend
```bash
npm run build
# Frontend di-compile ke backend/public/
```

### 2. Test Production Build
```bash
npm start
# Open http://localhost:3000
```

### 3. Deploy
Gunakan service seperti:
- **Heroku** - `git push heroku main`
- **Vercel** - Frontend hanya
- **Railway** - Node.js hosting
- **Netlify** - Frontend hanya + API redirect

---

## Development Tips

1. **Debug Mode**: Add `console.log()` di:
   - Backend: Check terminal output
   - Frontend: Check browser DevTools

2. **Hot Module Replacement**: Frontend otomatis reload pada:
   - File changes
   - Style changes
   - Component updates

3. **API Debugging**: Use `curl` atau Postman untuk test endpoint

4. **Database Testing**: Data disimpan di memory:
   - Hilang saat restart
   - Tidak persistent
   - Gunakan database untuk production

5. **Performance**: 
   - Vite build lebih cepat dari Webpack
   - React fast refresh development
   - Express static serving untuk production

---

## Next Steps

1. ✅ Setup dan run aplikasi
2. ✅ Test register/login
3. ✅ Test recommendation search
4. ✅ Check history feature
5. ✅ Build untuk production
6. **Optional**: Integrate database (MongoDB/PostgreSQL)
7. **Optional**: Add JWT authentication
8. **Optional**: Deploy ke cloud

---

## Useful Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Axios Documentation](https://axios-http.com/)

---

## Support

Jika ada error:
1. Check terminal output
2. Check browser console (F12)
3. Baca error message carefully
4. Check README.md dan ARCHITECTURE.md
5. Review API endpoints di backend/server.js

---

**Happy Coding! 🚀**
