# Aura

**Your AI Companion for Optimal Living**

Aura is a full-stack AI-powered personal wellness and productivity platform that combines real-time environmental monitoring, health tracking, and intelligent insights to help you work smarter, live healthier, and find balance.

---

## Features

### AI-Powered Intelligence
- **AI Copilot** — Context-aware assistant powered by Gemini AI for personalized recommendations
- **Smart Recommendations** — GPT-4 driven engine that fuses health, environment, and schedule data
- **Predictive Insights** — ML-based burnout risk assessment and performance forecasting
- **Morning Briefing** — AI-generated daily summary of your day ahead

### Health & Biometric Tracking
- **Wearable Integration** — Sync with Apple Watch for heart rate, sleep, and activity data
- **Phone as Wearable** — Use your smartphone's accelerometer for motion tracking and focus scoring
- **Aura Vision** — Webcam-based emotion detection using face-api.js
- **Wellbeing Score** — Composite 0-100 score across sleep, stress, focus, activity, environment, and social factors

### Environment Monitoring
- **Air Quality Index (AQI)** — Real-time monitoring with color-coded health warnings
- **Live Traffic** — Commute time estimates and traffic alerts via Google Maps
- **Weather Integration** — Current conditions and forecasts from OpenWeatherMap
- **Crowd Density** — Public space occupancy tracking

### Productivity
- **Task Management** — AI-powered prioritization with due dates and categories
- **Focus Sessions** — Pomodoro timer with session analytics
- **Google Calendar Sync** — OAuth-based calendar integration
- **Integration Hub** — Connect Spotify, Slack, Todoist, and Strava

### Wellness & Lifestyle
- **Sleep Optimization** — Sleep schedule tracking with personalized recommendations
- **Hydration & Nutrition** — Water intake, caffeine, and meal logging
- **Movement Tracker** — Step counting, exercise logging, and sedentary alerts
- **Mindfulness** — Mood tracking, guided meditation, and gratitude journaling

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 19, TypeScript, Vite, TailwindCSS, Radix UI |
| **Backend** | Python, FastAPI, Uvicorn, Pydantic |
| **AI/ML** | OpenAI GPT-4, Google Gemini, face-api.js |
| **APIs** | Google Maps, OpenWeatherMap, AQI.cn, Google OAuth |
| **Integrations** | Spotify, Slack, Todoist, Strava, Apple Health |

---

## Project Structure

```
Aura/
├── frontend/                # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/      # 40+ React components
│   │   ├── contexts/        # React Context (Privacy)
│   │   ├── lib/             # Utilities & type definitions
│   │   ├── App.tsx          # Main application
│   │   └── main.tsx         # Entry point
│   ├── public/              # Static assets & ML models
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                 # Python FastAPI
│   ├── main.py              # API endpoints & AI engine
│   ├── requirements.txt
│   └── .env.example
│
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **Python** >= 3.9
- API keys for: OpenAI, Google Maps, Google Gemini, AQI.cn

### 1. Clone the Repository

```bash
git clone https://github.com/jayzz999/Aura.git
cd Aura
```

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your API keys

# Start the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 3. Frontend Setup

```bash
cd frontend
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your API keys

# Start the dev server
npm run dev
```

The frontend runs on `http://localhost:5174` and the backend on `http://localhost:8000`.

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `OPENAI_API_KEY` | OpenAI API key for GPT-4 recommendations |
| `GOOGLE_MAPS_API_KEY` | Google Maps Directions API key |
| `GEMINI_API_KEY` | Google Gemini API key |
| `AQI_TOKEN` | AQI.cn air quality data token |

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_GOOGLE_MAPS_API_KEY` | Google Maps API key |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth Client ID |
| `VITE_GEMINI_API_KEY` | Google Gemini API key |
| `VITE_API_URL` | Backend API URL (default: `http://localhost:8000`) |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/city/aqi` | Air quality data |
| `GET` | `/api/city/traffic` | Real-time traffic conditions |
| `GET` | `/api/city/crowd` | Crowd density levels |
| `POST` | `/api/aura/recommend` | AI-powered recommendations |
| `GET` | `/api/wearable/vitals` | Wearable health data |
| `POST` | `/api/health/sync` | Sync Apple Health data |
| `POST` | `/api/motion/update` | Phone accelerometer data |
| `GET` | `/api/motion/current` | Latest motion data |
| `POST` | `/api/gemini` | AI Copilot chat |
| `POST` | `/api/copilot/draft` | AI content generation |

---

## Architecture

```
User (Browser)
     │
     ▼
React Frontend ──── Axios ────▶ FastAPI Backend
     │                              │
     ├── Google OAuth               ├── OpenAI GPT-4
     ├── Google Maps SDK            ├── Google Gemini
     ├── face-api.js                ├── OpenWeatherMap
     └── Accelerometer API          ├── Google Maps Directions
                                    └── AQI.cn
```

---

## License

This project was built for a hackathon.
