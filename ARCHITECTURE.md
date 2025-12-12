```
DIOGENESE - Comic Recommendation System Architecture
====================================================

┌─────────────────────────────────────────────────────────────┐
│                       BROWSER / CLIENT                       │
└─────────────────────────────────────────────────────────────┘
                              │
                    (Port 5173 - Dev)
                    (Port 3000 - Prod)
                              │
        ┌─────────────────────┴─────────────────────┐
        │                                           │
┌───────▼────────────────────┐      ┌──────────────▼──────────┐
│   FRONTEND (React/Vite)    │      │  BACKEND (Express.js)  │
│                            │      │                        │
│ src/pages/                 │      │ server.js              │
│  ├── Login.jsx             │      │  - Route handlers      │
│  ├── Register.jsx          │      │  - User auth           │
│  ├── Home.jsx              │      │  - Recommendation API  │
│  └── History.jsx           │      │  - CSV loading         │
│                            │      │                        │
│ src/components/            │      │ rules.js               │
│  └── RecommendationCard    │      │  - Forward Chaining    │
│                            │      │  - 17 Rules            │
│ src/styles/                │      │  - Scoring engine      │
│  ├── App.css               │      │                        │
│  ├── Auth.css              │      │ public/                │
│  ├── Home.css              │      │  └── (built frontend)  │
│  ├── History.css           │      │                        │
│  └── RecommendationCard.css│      │ package.json           │
│                            │      │  ├── express^4.18      │
│ vite.config.js             │      │  ├── cors^2.8          │
│ package.json               │      │  ├── dotenv^16         │
│ index.html                 │      │  ├── csv-parser^3      │
│                            │      │  └── body-parser^1.20  │
└────────────────────────────┘      └───────────────────────┘
           │                                    │
           │                                    │
        (HTTP / JSON)                    (API Endpoints)
           │                                    │
           └──────────────────┬─────────────────┘
                              │
                        ┌─────▼────────┐
                        │  DATA LAYER  │
                        ├──────────────┤
                        │  users[]     │
                        │  comics[]    │
                        │  history[]   │
                        └──────────────┘
                              │
                    (data/datachina.csv)


API FLOW
========

1. User Registration/Login
   └─ POST /api/register | /api/login
      └─ Returns: { id, username, email }

2. Search & Recommendation
   └─ POST /api/recommend
      ├─ Parameters: genre, tipe, status, min_rating, min_year
      ├─ Rule Engine Processing
      │  ├─ Load all comics from memory
      │  ├─ Apply matching rules (forward chaining)
      │  ├─ Calculate scores
      │  └─ Sort by score
      └─ Returns: { recommendations[], explanations{} }

3. History
   └─ GET /api/history/:userId
      └─ Returns: Array of past searches with results

4. Explanation
   └─ GET /api/recommendation-explanation/:title
      └─ Returns: Rule-based explanation


RULE ENGINE (17 RULES)
======================

Genre (4 rules)
  ├─ action_lover         (2.0)
  ├─ fantasy_enthusiast   (1.8)
  ├─ drama_seeker         (1.5)
  └─ comedy_lover         (1.3)

Type (3 rules)
  ├─ manga_preference     (1.5)
  ├─ manhwa_preference    (1.5)
  └─ manhua_preference    (1.5)

Status (2 rules)
  ├─ ongoing_preference   (1.2)
  └─ completed_preference (1.2)

Rating (3 rules)
  ├─ high_rating          (2.0)  [≥ 8.5]
  ├─ good_rating          (1.5)  [8.0-8.5]
  └─ decent_rating        (1.2)  [7.5-8.0]

Year (3 rules)
  ├─ recent_comics        (1.3)  [≥ 2018]
  ├─ modern_comics        (1.1)  [2010-2017]
  └─ classic_comics       (1.0)  [< 2010]

Combo (2 rules)
  ├─ action_fantasy_combo (2.5)
  └─ completed_high_rating(2.2)


DEVELOPMENT WORKFLOW
====================

1. Install & Setup
   npm run setup
   
2. Development (Auto Reload)
   npm run dev
   ├─ Backend: http://localhost:3000
   └─ Frontend: http://localhost:5173

3. Test Changes
   - Backend: Edit server.js or rules.js → Auto restart
   - Frontend: Edit .jsx or .css → Hot reload

4. Build for Production
   npm run build
   (Builds frontend to backend/public)

5. Production Run
   npm start
   └─ Single server on http://localhost:3000


MIGRATION FROM FLASK
====================

Changed From          →        Changed To
─────────────────────         ─────────────────
app.py               →        backend/server.js
rule_fc.py           →        backend/rules.js
requirements.txt     →        backend/package.json
templates/*.html     →        frontend/src/pages/*.jsx
static/style.css     →        frontend/src/styles/*.css
static/scripts.js    →        frontend/src/ (React)
SQLAlchemy + SQLite  →        In-memory arrays
Flask routes         →        Express routes + React Router
Jinja2 templates     →        React components
werkzeug passwords   →        Base64 (upgrade to bcrypt)
```

