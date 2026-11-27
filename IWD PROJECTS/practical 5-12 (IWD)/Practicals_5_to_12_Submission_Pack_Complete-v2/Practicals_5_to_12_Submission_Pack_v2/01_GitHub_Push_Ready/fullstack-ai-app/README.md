# Intelligent Web Dashboard (Full-Stack AI App — Experiments 5 to 12)

End-to-end full-stack web application built with **React (Vite) + Flask + MongoDB + Chart.js + Pillow + Web Speech API + Docker**, covering **Experiments 5 through 12**.

## Architecture

```
Browser (React + Vite + Chart.js + Web Speech API)
        │  HTTP / JSON (Axios)
        ▼
Flask REST API (Routes, Validation, AI/ML Services)
        │  PyMongo
        ▼
MongoDB (Local or MongoDB Atlas)
```

## Experiment 5–12 Mapping

| Exp | Title | Key Files |
|-----|-------|-----------|
| **5** | Flask Sentiment Analysis REST API + MongoDB | `backend/app.py`, `backend/db.py`, `backend/services/sentiment_service.py`, `backend/test_api.py` |
| **6** | React → Flask API Integration | `frontend/src/services/api.js`, `frontend/src/pages/Sentiment.jsx` |
| **7** | Model Performance Dashboard | `backend/app.py` (`/api/stats`), `frontend/src/pages/Dashboard.jsx`, `frontend/src/components/ChartPanel.jsx` |
| **8** | Image Classification Interface | `backend/services/image_service.py`, `frontend/src/pages/ImageClassifier.jsx`, `frontend/src/components/FileUploader.jsx` |
| **9** | Web Speech API (Voice Input) | `frontend/src/components/VoiceInput.jsx`, `frontend/src/pages/Sentiment.jsx` |
| **10** | Integrated Application + MongoDB CRUD | `frontend/src/App.jsx`, `Navbar.jsx`, `Sidebar.jsx`, `Home.jsx`, `History.jsx` |
| **11** | Docker Containerization | `backend/Dockerfile`, `frontend/Dockerfile`, `frontend/nginx.conf`, `docker-compose.yml` |
| **12** | Cloud Deployment (Render + Vercel + Atlas) | `render.yaml`, `frontend/vercel.json`, `.env.example` |

---

## 1. Local Setup & Running (Windows PowerShell / CMD)

### Terminal 1 — Backend (Flask + MongoDB)
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
python app.py
```
Backend runs at: `http://127.0.0.1:5000`

> **Optional Hugging Face Transformer Model (Experiment 5):**
> To use the pretrained `transformers` DistilBERT pipeline instead of the fast built-in lexicon fallback:
> ```powershell
> pip install transformers torch
> ```
> Then set `USE_TRANSFORMERS=true` in `backend/.env` and restart `python app.py`.

### Terminal 2 — Frontend (React + Vite)
```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```
Frontend runs at: `http://localhost:5173`

---

## 2. Testing the API (Experiment 5)

Run the automated 10-sentence + error-handling test script while Flask is running:
```powershell
cd backend
python test_api.py
```

Or test manually in PowerShell:
```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:5000/predict" -Method POST -ContentType "application/json" -Body '{"text": "I really enjoyed this product."}'
```

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Root status check |
| `GET` | `/api/health` | API + MongoDB connection status |
| `POST` | `/predict` | Experiment 5 Sentiment Prediction endpoint |
| `POST` | `/api/sentiment` | Full-stack Sentiment Prediction (saves to MongoDB) |
| `POST` | `/api/classify` | Image upload & classification (`multipart/form-data`, key: `image`) |
| `GET` | `/api/stats` | Model metrics, accuracy runs, class counts & confusion matrix |
| `GET` | `/api/predictions` | Read all saved predictions from MongoDB |
| `POST` | `/api/predictions` | Create a prediction record |
| `PUT` | `/api/predictions/<id>` | Update a prediction label |
| `DELETE` | `/api/predictions/<id>` | Delete a prediction record |

---

## 3. Running with Docker (Experiment 11)

Make sure Docker Desktop is running, then from the project root:
```bash
docker compose up --build
```
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000/api/health`
- MongoDB: `mongodb://localhost:27017`

To stop containers:
```bash
docker compose down
```

---

## 4. Cloud Deployment Checklist (Experiment 12)

1. **MongoDB Atlas:** Create a free M0 cluster, add a database user, allow network access, and copy the connection string (`MONGO_URI`).
2. **Backend on Render:**
   - Connect your GitHub repo to Render (`New > Web Service`, root directory: `backend`).
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn app:app --bind 0.0.0.0:$PORT`
   - Environment variables: `MONGO_URI`, `DB_NAME=ai_fullstack`, `FRONTEND_ORIGIN=https://<your-vercel-app>.vercel.app`, `USE_TRANSFORMERS=false`.
3. **Frontend on Vercel:**
   - Import the same GitHub repo on Vercel (Root Directory: `frontend`).
   - Add environment variable: `VITE_API_URL=https://<your-render-app>.onrender.com/api`.
   - Deploy and test end-to-end!

---

## 5. GitHub Workflow

```bash
git init
git branch -M main
git add .
git commit -m "Complete Experiments 5 to 12 full-stack AI dashboard"
git remote add origin https://github.com/<your-username>/fullstack-ai-app.git
git push -u origin main
```
