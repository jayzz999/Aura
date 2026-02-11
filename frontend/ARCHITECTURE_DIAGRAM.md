# AURA - Complete System Architecture

## Table of Contents
1. [High-Level Architecture Overview](#high-level-architecture-overview)
2. [Frontend Architecture](#frontend-architecture)
3. [Backend Architecture](#backend-architecture)
4. [Data Flow Diagrams](#data-flow-diagrams)
5. [Component Hierarchy](#component-hierarchy)
6. [API Integration Architecture](#api-integration-architecture)
7. [Deployment Architecture](#deployment-architecture)

---

## High-Level Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                    AURA PLATFORM                                    │
│                     AI-Powered Wellness & Productivity Assistant                    │
└─────────────────────────────────────────────────────────────────────────────────────┘

                                  ┌──────────────┐
                                  │   END USER   │
                                  │  (Browser/   │
                                  │   Mobile)    │
                                  └──────┬───────┘
                                         │
                    ┌────────────────────┼────────────────────┐
                    │                    │                    │
            ┌───────▼────────┐  ┌────────▼────────┐  ┌───────▼────────┐
            │   Web Browser   │  │  iOS Shortcut   │  │ Device Sensors │
            │   (Chrome,      │  │  (Apple Watch   │  │ (Accelerometer,│
            │   Safari, etc)  │  │   Sync)         │  │  Webcam, GPS)  │
            └───────┬─────────┘  └────────┬────────┘  └───────┬────────┘
                    │                     │                    │
                    └──────────┬──────────┴──────────┬─────────┘
                               │                     │
                    ┌──────────▼─────────────────────▼──────────┐
                    │         FRONTEND LAYER                    │
                    │  ┌────────────────────────────────────┐   │
                    │  │  React 19.2 + TypeScript + Vite    │   │
                    │  │  - 40+ Components                  │   │
                    │  │  - Real-time State Management      │   │
                    │  │  - Privacy Context Provider        │   │
                    │  │  - TailwindCSS + Glassmorphism     │   │
                    │  └────────────────────────────────────┘   │
                    │  Port: 5174 (dev) / 3000 (prod)          │
                    └───────────────────┬───────────────────────┘
                                        │
                    ┌───────────────────┼───────────────────┐
                    │                   │                   │
         ┌──────────▼──────────┐ ┌──────▼─────────┐ ┌──────▼──────────┐
         │  FastAPI Backend    │ │  Express Proxy │ │  CDN (Static)   │
         │  (Python 3.12)      │ │  (Gemini CORS  │ │  (Vercel/       │
         │  Port: 8000         │ │   Workaround)  │ │   Cloudflare)   │
         └──────────┬──────────┘ │  Port: 3001    │ └─────────────────┘
                    │             └────────────────┘
                    │
         ┌──────────▼──────────────────────────────────────┐
         │          BACKEND LAYER (FastAPI)                │
         │  ┌──────────────────────────────────────────┐   │
         │  │  API Endpoints (REST)                    │   │
         │  │  - /api/aura/recommend (AI Brain)        │   │
         │  │  - /api/city/* (AQI, Traffic, Weather)   │   │
         │  │  - /api/wearable/vitals                  │   │
         │  │  - /api/health/sync (Apple Watch)        │   │
         │  │  - /api/motion/* (Phone tracking)        │   │
         │  │  - /api/copilot/draft (AI tasks)         │   │
         │  │  - /api/gemini (Conversational AI)       │   │
         │  └──────────────────────────────────────────┘   │
         │                                                  │
         │  ┌──────────────────────────────────────────┐   │
         │  │  Business Logic Layer                    │   │
         │  │  - Multi-modal AI fusion                 │   │
         │  │  - Traffic-calendar intelligence         │   │
         │  │  - Focus score calculation               │   │
         │  │  - Health status determination           │   │
         │  └──────────────────────────────────────────┘   │
         │                                                  │
         │  ┌──────────────────────────────────────────┐   │
         │  │  In-Memory Data Store (Temporary)        │   │
         │  │  - latest_health_data (global dict)      │   │
         │  │  - latest_motion_data (global dict)      │   │
         │  └──────────────────────────────────────────┘   │
         └──────────────────┬───────────────────────────────┘
                            │
         ┌──────────────────┼──────────────────────────────┐
         │                  │                              │
┌────────▼──────────┐ ┌─────▼────────┐ ┌──────────▼─────────────┐
│  EXTERNAL APIs    │ │  AI/ML Layer │ │  Google Services       │
│                   │ │              │ │                        │
│ • AQI API         │ │ • OpenAI     │ │ • Google Maps API      │
│   (aqicn.org)     │ │   GPT-4      │ │   - Directions         │
│                   │ │   Turbo      │ │   - Traffic            │
│ • Weather API     │ │              │ │   - Geocoding          │
│   (Google)        │ │ • Google     │ │                        │
│                   │ │   Gemini     │ │ • Google Calendar API  │
│                   │ │   2.0 Flash  │ │   - OAuth 2.0          │
│                   │ │              │ │   - Event sync         │
│                   │ │              │ │                        │
│                   │ │              │ │ • Google Weather API   │
└───────────────────┘ └──────────────┘ └────────────────────────┘
```

---

## Frontend Architecture

### Layer 1: Application Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          AURA FRONTEND ARCHITECTURE                         │
│                        React 19.2 + TypeScript + Vite                       │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  Entry Point: main.tsx                                                      │
│  ├── React.StrictMode                                                       │
│  └── App.tsx (Root Component)                                               │
└─────────────────────────────────────────────────────────────────────────────┘
                                     │
                    ┌────────────────┼────────────────┐
                    │                                 │
┌───────────────────▼────────────┐   ┌────────────────▼────────────────┐
│   Context Providers            │   │   Global State Management       │
│                                │   │                                 │
│  • PrivacyContext              │   │  • useState hooks (40+ states)  │
│    - Location permissions      │   │  • healthData                   │
│    - Camera permissions        │   │  • tasks                        │
│    - Microphone permissions    │   │  • calendarEvents               │
│    - Data sharing preferences  │   │  • auraData                     │
│                                │   │  • aqi, traffic, crowd          │
│  • GoogleOAuthProvider         │   │  • activeSection (navigation)   │
│    - Calendar integration      │   │  • isVisionEnabled              │
│    - OAuth token management    │   │  • trafficAlertActive           │
└────────────────────────────────┘   └─────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  Layout Components                                                          │
│  ├── AnimatedBackground (floating orbs, gradient animation)                │
│  ├── Sidebar (6-section navigation)                                        │
│  └── StartPage (hero animation, entry gate)                                │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  6 Main Sections (Navigation Tabs)                                         │
│                                                                             │
│  1. Dashboard    2. Wellness    3. Productivity    4. Insights             │
│     5. Settings    6. Integrations                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Layer 2: Component Breakdown by Section

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  SECTION 1: DASHBOARD (activeSection === 'dashboard')                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────┐  ┌─────────────────────────────────────────┐  │
│  │  HealthInput            │  │  LiveEnvironment                        │  │
│  │  • Stress slider (1-10) │  │  • Real-time weather                    │  │
│  │  • Focus slider (1-10)  │  │  • AQI status + color coding            │  │
│  │  • Energy dropdown      │  │  • Temperature, humidity, wind          │  │
│  └─────────────────────────┘  │  • Auto-refresh every 30s               │  │
│                               └─────────────────────────────────────────┘  │
│                                                                             │
│  ┌─────────────────────────┐  ┌─────────────────────────────────────────┐  │
│  │  WearableVitals         │  │  PhoneMotion                            │  │
│  │  • Heart Rate (BPM)     │  │  • Motion state (at_rest/fidgeting/     │  │
│  │  • HRV (ms)             │  │    walking/active)                      │  │
│  │  • Sleep hours          │  │  • Focus score (0-10)                   │  │
│  │  • Steps, calories      │  │  • Movement intensity                   │  │
│  │  • QR code for pairing  │  │  • Fidget count                         │  │
│  │  • Real Apple Watch     │  │  • Start/Stop tracking button           │  │
│  │    sync via Shortcut    │  │  • Uses DeviceMotion API                │  │
│  └─────────────────────────┘  └─────────────────────────────────────────┘  │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  TaskList                                                           │   │
│  │  • Add/edit/delete tasks                                            │   │
│  │  • Task type (admin/creative/email/analysis)                        │   │
│  │  • Priority badges                                                  │   │
│  │  • Checkbox completion                                              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  CalendarLogin                                                      │   │
│  │  • Google OAuth sign-in button                                      │   │
│  │  • Event list (next 10 events)                                      │   │
│  │  • Location, time, virtual/physical badge                           │   │
│  │  • Travel time calculation                                          │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  AuraInsights (AI Brain Output)                                     │   │
│  │  • Recommendations cards (wellness/productivity/environment/traffic) │   │
│  │  • Priority badges (high/medium/low)                                │   │
│  │  • Smart schedule suggestions                                       │   │
│  │  • Auto-refresh every 500ms when data changes                       │   │
│  │  • Traffic alert detection (keywords: "traffic", "leave")           │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  LiveMap (Conditional - shows when traffic alert active)            │   │
│  │  • Google Maps integration (@vis.gl/react-google-maps)              │   │
│  │  • Real-time route display                                          │   │
│  │  • Traffic polyline (red = heavy, green = clear)                    │   │
│  │  • Origin/destination markers                                       │   │
│  │  • ETA display                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  AuraVision (Webcam-based stress detection)                         │   │
│  │  • face-api.js integration                                          │   │
│  │  • Real-time facial expression analysis                             │   │
│  │  • Emotion detection (happy/sad/angry/stressed)                     │   │
│  │  • Privacy-first (local processing only)                            │   │
│  │  • Toggle on/off                                                    │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  AICopilot                                                          │   │
│  │  • Chat interface with Gemini AI                                    │   │
│  │  • Voice input (Web Speech API)                                     │   │
│  │  • Text-to-speech output                                            │   │
│  │  • Conversation history                                             │   │
│  │  • Quick actions (create presentation, write email, schedule)       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  SECTION 2: WELLNESS (activeSection === 'wellness')                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  WellbeingScore                                                     │   │
│  │  • Composite score (0-100)                                          │   │
│  │  • Calculated from health, sleep, movement, stress                  │   │
│  │  • Circular progress indicator                                      │   │
│  │  • Breakdown by category                                            │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  SleepOptimization                                                  │   │
│  │  • Sleep goal setting (hours)                                       │   │
│  │  • Sleep quality tracking (1-10)                                    │   │
│  │  • Bedtime reminder                                                 │   │
│  │  • Wake-up time calculator                                          │   │
│  │  • Sleep debt calculation                                           │   │
│  │  • Chart: 7-day sleep history                                       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  MovementTracker                                                    │   │
│  │  • Daily step goal                                                  │   │
│  │  • Active minutes                                                   │   │
│  │  • Sedentary alerts (after 60min sitting)                           │   │
│  │  • Stretch reminders                                                │   │
│  │  • Integration with wearable data                                   │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  HydrationNutrition                                                 │   │
│  │  • Water intake tracking (ml)                                       │   │
│  │  • Daily hydration goal                                             │   │
│  │  • Quick-add buttons (250ml, 500ml, 750ml)                          │   │
│  │  • Meal logging                                                     │   │
│  │  • Caffeine tracking (with health warnings)                         │   │
│  │  • Nutrition insights                                               │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  MindfulnessMentalHealth                                            │   │
│  │  • Mood tracking (5-level scale)                                    │   │
│  │  • Guided meditation timer                                          │   │
│  │  • Breathing exercises (4-7-8, box breathing)                       │   │
│  │  • Gratitude journal (3 items/day)                                  │   │
│  │  • Mental health check-ins                                          │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  SECTION 3: PRODUCTIVITY (activeSection === 'productivity')                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  FocusSessions (Pomodoro Timer)                                     │   │
│  │  • Customizable work duration (15/25/45/60 min)                     │   │
│  │  • Customizable break duration (5/10/15 min)                        │   │
│  │  • Start/Pause/Reset controls                                       │   │
│  │  • Session counter                                                  │   │
│  │  • Audio notifications                                              │   │
│  │  • Focus score integration                                          │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  NotificationCenter                                                 │   │
│  │  • Smart notification filtering                                     │   │
│  │  • DND mode (Do Not Disturb)                                        │   │
│  │  • Priority notifications only                                      │   │
│  │  • Notification history                                             │   │
│  │  • Custom quiet hours                                               │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  (TaskList and CalendarLogin also available in this section)               │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  SECTION 4: INSIGHTS (activeSection === 'insights')                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  MorningBriefing                                                    │   │
│  │  • AI-generated daily overview                                      │   │
│  │  • Weather summary                                                  │   │
│  │  • Calendar highlights                                              │   │
│  │  • Top priority tasks                                               │   │
│  │  • Health insights                                                  │   │
│  │  • Motivational quote                                               │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  AnalyticsDashboard                                                 │   │
│  │  • Weekly wellbeing trends (line chart)                             │   │
│  │  • Productivity patterns (bar chart)                                │   │
│  │  • Sleep quality over time                                          │   │
│  │  • Focus score history                                              │   │
│  │  • Correlation matrix (what affects your wellbeing)                 │   │
│  │  • Export data (CSV/JSON)                                           │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  PredictiveInsights                                                 │   │
│  │  • Burnout risk prediction                                          │   │
│  │  • Optimal performance times                                        │   │
│  │  • Sleep debt forecast                                              │   │
│  │  • Recommended task scheduling                                      │   │
│  │  • Environmental impact predictions (AQI trends)                    │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  SECTION 5: SETTINGS (activeSection === 'settings')                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  ThemeCustomizer                                                    │   │
│  │  • 5 Color schemes (Default/Sunset/Ocean/Forest/Lavender)           │   │
│  │  • Light/Dark/Auto mode                                             │   │
│  │  • Font size adjustment                                             │   │
│  │  • Accent color picker                                              │   │
│  │  • Live preview                                                     │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  DataPrivacy                                                        │   │
│  │  • Location permissions toggle                                      │   │
│  │  • Camera permissions toggle                                        │   │
│  │  • Microphone permissions toggle                                    │   │
│  │  • Data sharing preferences                                         │   │
│  │  • Local processing options                                         │   │
│  │  • Data export (download all data)                                  │   │
│  │  • Data deletion (clear all data)                                   │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  SECTION 6: INTEGRATIONS (activeSection === 'integrations')                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  IntegrationHub                                                     │   │
│  │  • Google Calendar (OAuth connected)                                │   │
│  │  • Spotify (music & mood correlation)                               │   │
│  │  • Slack (work communication, status sync)                          │   │
│  │  • Todoist (task management sync)                                   │   │
│  │  • Strava (fitness activity sync)                                   │   │
│  │  • Connect/Disconnect buttons                                       │   │
│  │  • Sync status indicators                                           │   │
│  │  • Data flow preview                                                │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Layer 3: UI Component Library (Shadcn/Radix UI)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Reusable UI Components (src/components/ui/)                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  • Button (variants: default, outline, ghost, destructive)                 │
│  • Card (container with header, content, footer)                           │
│  • Input (text, email, password, number)                                   │
│  • Label (accessible form labels)                                          │
│  • Select (dropdown with search)                                           │
│  • Slider (range input with custom styling)                                │
│  • Switch (toggle on/off)                                                  │
│  • Dialog (modal with overlay)                                             │
│  • Textarea (multi-line text input)                                        │
│                                                                             │
│  Custom Components:                                                        │
│  • GlassCard (glassmorphism container, used 50+ times)                     │
│  • LoadingState (skeleton loaders)                                         │
│  • EmptyState (no data placeholder)                                        │
│  • ErrorBoundary (React error handling)                                    │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Backend Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      FASTAPI BACKEND ARCHITECTURE                           │
│                         Python 3.12 + FastAPI                               │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  main.py (Single-file architecture for hackathon speed)                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌────────────────────────────────────────────────────────────────────┐    │
│  │  FastAPI App Initialization                                        │    │
│  │  • CORS Middleware (allow all origins)                             │    │
│  │  • Pydantic Models (request/response validation)                   │    │
│  │  • Global in-memory data stores                                    │    │
│  └────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│  ┌────────────────────────────────────────────────────────────────────┐    │
│  │  Global Configuration                                              │    │
│  │  • AQI_TOKEN = "1edd3f987a509447bc741a905e0678932e1abe65"           │    │
│  │  • OPENAI_API_KEY = "sk-proj-..."                                  │    │
│  │  • GOOGLE_MAPS_API_KEY = "AIzaSyDtBHH0..."                         │    │
│  │  • GEMINI_API_KEY = "AIzaSyARr8xBbWCGFkb..."                       │    │
│  └────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│  ┌────────────────────────────────────────────────────────────────────┐    │
│  │  In-Memory Data Stores (Production: Use MongoDB/PostgreSQL)        │    │
│  │                                                                    │    │
│  │  latest_health_data = {                                            │    │
│  │      "heart_rate_bpm": 72,                                         │    │
│  │      "hrv_ms": 55,                                                 │    │
│  │      "status": "normal",                                           │    │
│  │      "steps": 8234,                                                │    │
│  │      "is_mock": True  # Real data from Apple Watch when synced    │    │
│  │  }                                                                 │    │
│  │                                                                    │    │
│  │  latest_motion_data = {                                            │    │
│  │      "state": "at_rest",                                           │    │
│  │      "focusScore": 8.0,                                            │    │
│  │      "fidgetCount": 0                                              │    │
│  │  }                                                                 │    │
│  └────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  API ENDPOINTS (RESTful)                                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  GET /                                                              │   │
│  │  • Health check                                                     │   │
│  │  • Returns API version and available endpoints                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  GET /api/city/aqi                                                  │   │
│  │  • Fetches live AQI for Dubai from aqicn.org                        │   │
│  │  • Returns: { location, aqi, status }                               │   │
│  │  • Fallback to mock data if API fails                               │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  GET /api/wearable/vitals                                           │   │
│  │  • Returns latest health data from Apple Watch                      │   │
│  │  • Returns: { heart_rate_bpm, hrv_ms, steps, sleep_hours, ... }    │   │
│  │  • is_mock flag indicates if data is real or placeholder            │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  POST /api/health/sync                                              │   │
│  │  • Receives Apple Health data from iOS Shortcut                     │   │
│  │  • Validates with Pydantic model                                    │   │
│  │  • Updates latest_health_data global dict                           │   │
│  │  • Calculates health status (normal/elevated/stressed)              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  POST /api/motion/update                                            │   │
│  │  • Receives phone motion data from frontend                         │   │
│  │  • Updates latest_motion_data                                       │   │
│  │  • Returns: { success: true }                                       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  GET /api/motion/current                                            │   │
│  │  • Returns latest phone motion data                                 │   │
│  │  • Used by desktop to display phone's focus tracking               │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  POST /api/aura/recommend (THE AI BRAIN - Most Complex)            │   │
│  │  ┌───────────────────────────────────────────────────────────────┐ │   │
│  │  │  Input:                                                        │ │   │
│  │  │  • health_data (stress, focus, energy)                         │ │   │
│  │  │  • tasks (list of to-dos)                                      │ │   │
│  │  │  • calendar_events (Google Calendar)                           │ │   │
│  │  │  • weather_data (from Google Weather API)                      │ │   │
│  │  └───────────────────────────────────────────────────────────────┘ │   │
│  │  ┌───────────────────────────────────────────────────────────────┐ │   │
│  │  │  Processing Steps:                                             │ │   │
│  │  │                                                                │ │   │
│  │  │  1. Fetch AQI data (await get_aqi_data())                     │ │   │
│  │  │  2. Fetch wearable data (await get_wearable_data())           │ │   │
│  │  │  3. For each calendar event:                                  │ │   │
│  │  │     • Check if virtual (Zoom/Teams/Google Meet)               │ │   │
│  │  │     • If not virtual, get travel time from Google Maps        │ │   │
│  │  │       (await get_travel_time(origin, destination))            │ │   │
│  │  │     • Add travel_time_min to event                            │ │   │
│  │  │  4. Build comprehensive prompt for GPT-4                      │ │   │
│  │  │  5. Call OpenAI API (model: gpt-4-turbo-preview)              │ │   │
│  │  │     • System prompt: Traffic alert rules + multi-modal fusion │ │   │
│  │  │     • User prompt: All aggregated data                        │ │   │
│  │  │     • Response format: JSON                                   │ │   │
│  │  │  6. Parse JSON response                                       │ │   │
│  │  └───────────────────────────────────────────────────────────────┘ │   │
│  │  ┌───────────────────────────────────────────────────────────────┐ │   │
│  │  │  Output:                                                       │ │   │
│  │  │  {                                                             │ │   │
│  │  │    "recommendations": [                                        │ │   │
│  │  │      {                                                         │ │   │
│  │  │        "type": "traffic" | "wellness" | "productivity" | ...,  │ │   │
│  │  │        "message": "Leave now! Traffic is heavy - 40 minutes",  │ │   │
│  │  │        "priority": "high" | "medium" | "low"                   │ │   │
│  │  │      }                                                         │ │   │
│  │  │    ],                                                          │ │   │
│  │  │    "smart_schedule": [                                         │ │   │
│  │  │      {                                                         │ │   │
│  │  │        "task_id": 1,                                           │ │   │
│  │  │        "title": "Review quarterly report",                     │ │   │
│  │  │        "suggested_status": "do_now" | "defer" | "delegate",   │ │   │
│  │  │        "reasoning": "High focus + low stress = ideal time"     │ │   │
│  │  │      }                                                         │ │   │
│  │  │    ]                                                           │ │   │
│  │  │  }                                                             │ │   │
│  │  └───────────────────────────────────────────────────────────────┘ │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  POST /api/copilot/draft                                            │   │
│  │  • AI-powered draft generator                                       │   │
│  │  • Input: task_title, task_type                                     │   │
│  │  • Uses GPT-4 to generate email drafts, creative content, etc.      │   │
│  │  • Returns: { draft_content }                                       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  POST /api/gemini                                                   │   │
│  │  • Conversational AI using Google Gemini                            │   │
│  │  • Input: { prompt }                                                │   │
│  │  • Calls Gemini 2.0 Flash API                                       │   │
│  │  • Returns: { response }                                            │   │
│  │  • Used by AICopilot component                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  Helper Functions (Internal)                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  async def get_aqi_data()                                                  │
│  • Fetches from https://api.aqicn.org/feed/dubai/?token={AQI_TOKEN}        │
│  • Converts numerical AQI to status (Good/Moderate/Unhealthy/...)          │
│  • Returns fallback data if API fails                                      │
│                                                                             │
│  async def get_wearable_data()                                             │
│  • Returns latest_health_data from global dict                             │
│  • In production: Query database for user's latest health record           │
│                                                                             │
│  async def get_travel_time(origin: str, destination: str) -> int           │
│  • Calls Google Directions API with departure_time=now                     │
│  • Prefers duration_in_traffic over regular duration                       │
│  • Returns travel time in minutes (-1 if route not found)                  │
│  • URL: maps.googleapis.com/maps/api/directions/json                       │
│                                                                             │
│  def get_aqi_status(aqi: int) -> str                                       │
│  • Maps AQI number to status string                                        │
│  • 0-50: Good, 51-100: Moderate, 101-150: Unhealthy for Sensitive, ...     │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagrams

### Flow 1: AI Recommendation Engine (Core Feature)

```
┌─────────────┐
│    USER     │
│  Dashboard  │
└──────┬──────┘
       │ 1. User inputs health data (stress, focus, energy)
       │    User adds tasks, connects Google Calendar
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│  FRONTEND (React)                                           │
│  • healthData state                                         │
│  • tasks state                                              │
│  • calendarEvents state (from Google OAuth)                │
│  • weatherData state (from Google Weather API)             │
└──────┬──────────────────────────────────────────────────────┘
       │ 2. Every 500ms, check if data changed
       │    If yes, call getAuraRecommendations()
       │
       ▼
┌──────────────────────────────────────────────────────────────┐
│  HTTP POST Request                                           │
│  URL: http://127.0.0.1:8000/api/aura/recommend               │
│  Body: {                                                     │
│    health_data: { stress: 7, focus: 4, energy: "low" },     │
│    tasks: [ { id: 1, title: "Write report", type: "admin" } │
│    calendar_events: [ { summary: "Team meeting", ... } ],   │
│    weather_data: { temp: 28, humidity: 65, ... }            │
│  }                                                           │
└──────┬───────────────────────────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│  BACKEND (FastAPI) - /api/aura/recommend endpoint          │
│                                                             │
│  Step 1: Fetch AQI data                                    │
│  ┌────────────────────────────────────────────┐            │
│  │ GET https://api.aqicn.org/feed/dubai/...   │            │
│  │ Returns: { aqi: 85, status: "Moderate" }   │            │
│  └────────────────────────────────────────────┘            │
│                                                             │
│  Step 2: Get wearable vitals                               │
│  ┌────────────────────────────────────────────┐            │
│  │ latest_health_data (global dict)            │            │
│  │ Returns: { heart_rate: 78, hrv: 52, ... }   │            │
│  └────────────────────────────────────────────┘            │
│                                                             │
│  Step 3: Process calendar events with Google Maps         │
│  ┌────────────────────────────────────────────┐            │
│  │ For each event in calendar_events:          │            │
│  │   • Is it virtual? → travel_time = 0         │            │
│  │   • Not virtual? → Call Google Directions   │            │
│  │     GET maps.googleapis.com/maps/api/       │            │
│  │         directions/json?origin=JLT&dest=... │            │
│  │     Returns: { duration_in_traffic: 2400 }  │            │
│  │     Convert to minutes: 2400/60 = 40 min    │            │
│  │   • Add travel_time_min: 40 to event        │            │
│  └────────────────────────────────────────────┘            │
│                                                             │
│  Step 4: Build comprehensive AI prompt                     │
│  ┌────────────────────────────────────────────┐            │
│  │ System Prompt:                              │            │
│  │ "You are Aura, an AI wellness assistant.   │            │
│  │  CRITICAL: Analyze traffic for all events. │            │
│  │  Generate HIGH priority alerts if:         │            │
│  │  - Meeting in 60min, travel=40min → alert  │            │
│  │  Message MUST contain 'traffic' or 'leave'"│            │
│  │                                             │            │
│  │ User Prompt:                                │            │
│  │ "HEALTH: stress=7, focus=4, energy=low     │            │
│  │  WEARABLE: HR=78, HRV=52                   │            │
│  │  ENVIRONMENT: AQI=85 (Moderate), Temp=28   │            │
│  │  CALENDAR: [                                │            │
│  │    { summary: 'Client meeting',            │            │
│  │      start: '2025-11-15T14:00:00',         │            │
│  │      location: 'Business Bay',             │            │
│  │      travel_time_min: 40 }                 │            │
│  │  ]                                          │            │
│  │  TASKS: [ 'Write report', 'Send emails' ]"│            │
│  └────────────────────────────────────────────┘            │
│                                                             │
│  Step 5: Call OpenAI API                                   │
│  ┌────────────────────────────────────────────┐            │
│  │ POST https://api.openai.com/v1/chat/...    │            │
│  │ Model: gpt-4-turbo-preview                  │            │
│  │ Response format: JSON                       │            │
│  │ Temperature: 0.7                            │            │
│  └────────────────────────────────────────────┘            │
│                          │                                  │
│                          ▼                                  │
│  ┌────────────────────────────────────────────┐            │
│  │ GPT-4 Response (JSON):                      │            │
│  │ {                                           │            │
│  │   "recommendations": [                      │            │
│  │     {                                       │            │
│  │       "type": "traffic",                    │            │
│  │       "message": "Leave soon! Heavy traffic │            │
│  │                   - allow 40 minutes",      │            │
│  │       "priority": "high"                    │            │
│  │     },                                      │            │
│  │     {                                       │            │
│  │       "type": "wellness",                   │            │
│  │       "message": "High stress + low energy. │            │
│  │                   Take a 10-min break",     │            │
│  │       "priority": "medium"                  │            │
│  │     }                                       │            │
│  │   ],                                        │            │
│  │   "smart_schedule": [                       │            │
│  │     {                                       │            │
│  │       "task_id": 1,                         │            │
│  │       "title": "Write report",              │            │
│  │       "suggested_status": "defer",          │            │
│  │       "reasoning": "Low focus - wait"       │            │
│  │     }                                       │            │
│  │   ]                                         │            │
│  │ }                                           │            │
│  └────────────────────────────────────────────┘            │
│                                                             │
│  Step 6: Return to frontend                                │
└──────┬──────────────────────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────────────────────────┐
│  FRONTEND (React) - Receives AI response                     │
│  • setAuraData(response)                                     │
│  • AuraInsights component re-renders                         │
│  • Checks for "traffic" or "leave" in messages               │
│  • If found: setTrafficAlertActive(true)                     │
│  • LiveMap component becomes visible                         │
└──────┬───────────────────────────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│  UI UPDATE                                                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ AuraInsights Component:                             │   │
│  │ ┌───────────────────────────────────────────────┐   │   │
│  │ │ ⚠️ HIGH PRIORITY                              │   │   │
│  │ │ Leave soon! Heavy traffic - allow 40 minutes  │   │   │
│  │ └───────────────────────────────────────────────┘   │   │
│  │ ┌───────────────────────────────────────────────┐   │   │
│  │ │ 💚 MEDIUM PRIORITY                            │   │   │
│  │ │ High stress + low energy. Take a 10-min break │   │   │
│  │ └───────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ LiveMap Component (now visible):                    │   │
│  │ [Google Maps with route visualization]              │   │
│  │ • Red polyline (heavy traffic)                      │   │
│  │ • ETA: 40 minutes                                    │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Flow 2: Apple Watch Health Sync

```
┌─────────────────┐
│  Apple Watch    │
│  • Heart Rate   │
│  • HRV          │
│  • Steps        │
│  • Sleep        │
└────────┬────────┘
         │ 1. User opens "Health" app on iPhone
         │
         ▼
┌─────────────────────────────────────────────┐
│  iPhone (iOS Shortcut)                      │
│  • Get Health Sample (Heart Rate)           │
│  • Get Health Sample (HRV)                  │
│  • Get Health Sample (Steps)                │
│  • Get Health Sample (Sleep Analysis)       │
│  • Format as JSON                           │
└────────┬────────────────────────────────────┘
         │ 2. HTTP POST Request
         │
         ▼
┌──────────────────────────────────────────────────┐
│  POST http://10.30.70.64:8000/api/health/sync   │
│  Body: {                                         │
│    "heart_rate_bpm": 72.5,                       │
│    "hrv_ms": 55.2,                               │
│    "steps": 8234,                                │
│    "active_energy": 425,                         │
│    "sleep_hours": 7.5,                           │
│    "respiratory_rate": 16,                       │
│    "blood_oxygen": 98,                           │
│    "timestamp": 1731628800                       │
│  }                                               │
└────────┬─────────────────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────────────────┐
│  BACKEND (FastAPI) - /api/health/sync endpoint      │
│                                                      │
│  1. Validate with Pydantic model (AppleHealthData)  │
│  2. Determine health status:                        │
│     • heart_rate > 100 → "elevated"                 │
│     • heart_rate > 85 → "slightly_elevated"         │
│     • hrv < 30 → "stressed"                         │
│     • Else → "normal"                               │
│  3. Update global dict:                             │
│     latest_health_data.update({                     │
│       "heart_rate_bpm": 73,  # rounded              │
│       "hrv_ms": 55,                                 │
│       "status": "normal",                           │
│       "is_mock": False  # Mark as real data         │
│     })                                              │
│  4. Return success response                         │
└────────┬─────────────────────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────────────────┐
│  FRONTEND (WearableVitals component)                │
│  • Polls GET /api/wearable/vitals every 5 seconds   │
│  • Detects is_mock: false                           │
│  • Updates UI with real data                        │
│  • Shows "Synced" badge with timestamp              │
└──────────────────────────────────────────────────────┘
```

### Flow 3: Phone Motion Tracking (Phone as Wearable)

```
┌────────────────────┐
│  User's Phone      │
│  (Mobile Browser)  │
└─────────┬──────────┘
          │ 1. User opens AURA on phone
          │    Navigates to PhoneMotion component
          │
          ▼
┌────────────────────────────────────────────────────────┐
│  PhoneMotionClient Component (React)                   │
│  • Click "Start Tracking" button                      │
│  • Request DeviceMotion permission                     │
│  • Start listening to accelerometer                    │
└─────────┬──────────────────────────────────────────────┘
          │ 2. Phone accelerometer fires events
          │    ~60 times per second
          │
          ▼
┌──────────────────────────────────────────────────────────┐
│  Device Motion Event Handler                            │
│  event = {                                              │
│    accelerationIncludingGravity: {                      │
│      x: 0.05, y: 0.03, z: 9.81                         │
│    }                                                    │
│  }                                                      │
│                                                         │
│  Calculate total acceleration:                          │
│  total = √(x² + y² + z²) = √(0.05² + 0.03² + 9.81²)   │
│        = 9.81 m/s²                                      │
│                                                         │
│  Check movement:                                        │
│  if (total > 10.5) → fidget detected! fidgetCount++    │
│                                                         │
│  Calculate focus score:                                 │
│  focusScore = 10 - (fidgetCount × 0.5) - movementPenalty│
│  focusScore = max(0, min(10, focusScore))              │
│                                                         │
│  Determine state:                                       │
│  • total > 12 → "active"                                │
│  • total > 11 → "walking"                               │
│  • total > 10.5 → "fidgeting"                          │
│  • Else → "at_rest"                                    │
└─────────┬────────────────────────────────────────────────┘
          │ 3. Every 1 second, send data to backend
          │
          ▼
┌────────────────────────────────────────────────────────────┐
│  POST http://10.30.70.64:8000/api/motion/update           │
│  Body: {                                                   │
│    "state": "fidgeting",                                   │
│    "focusScore": 8.5,                                      │
│    "movementIntensity": 10.7,                              │
│    "fidgetCount": 3,                                       │
│    "isActive": true                                        │
│  }                                                         │
└─────────┬──────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────┐
│  BACKEND - /api/motion/update endpoint                     │
│  • Updates latest_motion_data global dict                  │
│  • Adds timestamp                                          │
│  • Returns success                                         │
└─────────┬───────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────┐
│  DESKTOP BROWSER (Different device!)                       │
│  • PhoneMotion component polls GET /api/motion/current     │
│  • Receives latest data from phone                         │
│  • Displays:                                               │
│    "📱 Phone Focus Score: 8.5/10"                          │
│    "State: Fidgeting"                                      │
│    "Last updated: 2 seconds ago"                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
App.tsx
├── AnimatedBackground
├── StartPage (conditional: !hasEntered)
└── Main App (conditional: hasEntered)
    ├── Sidebar
    │   ├── Logo
    │   └── Navigation Buttons (6 sections)
    │
    └── Main Content Area (switches based on activeSection)
        │
        ├── DASHBOARD SECTION
        │   ├── Row 1
        │   │   ├── HealthInput (GlassCard)
        │   │   └── LiveEnvironment (GlassCard)
        │   ├── Row 2
        │   │   ├── WearableVitals (GlassCard)
        │   │   │   └── QRCodeSVG
        │   │   └── PhoneMotion (GlassCard)
        │   ├── Row 3
        │   │   ├── TaskList (GlassCard)
        │   │   │   └── Task items with Checkbox
        │   │   └── CalendarLogin (GlassCard)
        │   │       ├── GoogleLogin button
        │   │       └── Event list
        │   ├── Row 4
        │   │   └── AuraInsights (GlassCard)
        │   │       ├── Recommendation cards
        │   │       └── Smart schedule
        │   ├── Row 5 (conditional: trafficAlertActive)
        │   │   └── LiveMap
        │   │       └── @vis.gl/react-google-maps
        │   ├── Row 6
        │   │   └── AuraVision (GlassCard)
        │   │       └── Video element + Canvas
        │   └── Row 7
        │       └── AICopilot (GlassCard)
        │           ├── Chat messages
        │           ├── Voice input button
        │           └── Text input
        │
        ├── WELLNESS SECTION
        │   ├── WellbeingScore (GlassCard)
        │   ├── SleepOptimization (GlassCard)
        │   ├── MovementTracker (GlassCard)
        │   ├── HydrationNutrition (GlassCard)
        │   └── MindfulnessMentalHealth (GlassCard)
        │
        ├── PRODUCTIVITY SECTION
        │   ├── FocusSessions (GlassCard)
        │   ├── NotificationCenter (GlassCard)
        │   ├── TaskList (reused)
        │   └── CalendarLogin (reused)
        │
        ├── INSIGHTS SECTION
        │   ├── MorningBriefing (GlassCard)
        │   ├── AnalyticsDashboard (GlassCard)
        │   └── PredictiveInsights (GlassCard)
        │
        ├── SETTINGS SECTION
        │   ├── ThemeCustomizer (GlassCard)
        │   └── DataPrivacy (GlassCard)
        │       └── PrivacyContext.Provider
        │
        └── INTEGRATIONS SECTION
            └── IntegrationHub (GlassCard)
                ├── Google Calendar integration
                ├── Spotify integration
                ├── Slack integration
                ├── Todoist integration
                └── Strava integration
```

---

## API Integration Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      EXTERNAL API INTEGRATIONS                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────┐
│  GOOGLE CLOUD APIS                 │
├────────────────────────────────────┤
│                                    │
│  1. Google Maps JavaScript API     │
│     • Used by: LiveMap component   │
│     • Loaded via: @vis.gl library  │
│     • API Key: VITE_GOOGLE_MAPS... │
│     • Features:                    │
│       - Map display                │
│       - Markers                    │
│       - Polylines (routes)         │
│       - Traffic layer              │
│                                    │
│  2. Google Directions API          │
│     • Called from: Backend         │
│     • Endpoint: /directions/json   │
│     • Parameters:                  │
│       - origin (lat,lng or address)│
│       - destination                │
│       - departure_time=now         │
│     • Returns:                     │
│       - duration_in_traffic        │
│       - routes with polyline       │
│     • Cost: $5/1000 requests       │
│                                    │
│  3. Google Calendar API            │
│     • Used by: CalendarLogin       │
│     • OAuth 2.0 flow               │
│     • Scopes:                      │
│       - calendar.readonly          │
│     • Features:                    │
│       - List events                │
│       - Event details              │
│       - Timezone conversion        │
│                                    │
│  4. Google Weather API             │
│     • Called from: Frontend        │
│     • Returns current conditions   │
│     • Data: temp, humidity, wind   │
│                                    │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│  AI/ML APIS                        │
├────────────────────────────────────┤
│                                    │
│  1. OpenAI GPT-4 Turbo             │
│     • Model: gpt-4-turbo-preview   │
│     • Called from: Backend         │
│     • Endpoints used:              │
│       - /api/aura/recommend        │
│       - /api/copilot/draft         │
│     • Features:                    │
│       - JSON response format       │
│       - System prompts             │
│       - Temperature: 0.7           │
│       - Max tokens: 200-1000       │
│     • Cost: $0.027 per request     │
│       (with caching: $0.0027)      │
│                                    │
│  2. Google Gemini 2.0 Flash        │
│     • Model: gemini-2.0-flash-exp  │
│     • Called from: Backend         │
│     • Proxied via: Express server  │
│     •  (port 3001 CORS workaround) │
│     • Endpoint: /api/gemini        │
│     • Features:                    │
│       - Conversational AI          │
│       - Multi-turn dialogue        │
│       - Generation config          │
│     • Cost: $0.0003 per request    │
│       (100x cheaper than GPT-4!)   │
│                                    │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│  ENVIRONMENTAL DATA APIS           │
├────────────────────────────────────┤
│                                    │
│  1. AQICN (Air Quality)            │
│     • API: aqicn.org               │
│     • Token: 1edd3f98...           │
│     • Endpoint:                    │
│       /feed/dubai/?token={token}   │
│     • Returns:                     │
│       - AQI value (0-500)          │
│       - Station location           │
│       - Pollutant breakdown        │
│     • Update frequency: 1 hour     │
│     • Cost: FREE (personal use)    │
│                                    │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│  BROWSER APIS (Client-side)       │
├────────────────────────────────────┤
│                                    │
│  1. Geolocation API                │
│     • navigator.geolocation        │
│     • Used for: User location      │
│     • Requires: Permission prompt  │
│                                    │
│  2. DeviceMotion API               │
│     • DeviceMotionEvent            │
│     • Used for: Phone tracking     │
│     • Returns: x, y, z acceleration│
│     • Requires: HTTPS              │
│                                    │
│  3. MediaDevices API (Webcam)      │
│     • navigator.mediaDevices       │
│     • getUserMedia()               │
│     • Used by: AuraVision          │
│     • Requires: Camera permission  │
│                                    │
│  4. Web Speech API                 │
│     • SpeechRecognition            │
│     • SpeechSynthesis              │
│     • Used by: AICopilot           │
│     • Browser support: Chrome, Edge│
│                                    │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│  THIRD-PARTY LIBRARIES             │
├────────────────────────────────────┤
│                                    │
│  1. face-api.js                    │
│     • Facial expression detection  │
│     • Runs in browser (TensorFlow) │
│     • Models: SSD, Face landmarks  │
│     • Used by: AuraVision          │
│                                    │
│  2. @react-oauth/google            │
│     • Google OAuth 2.0 wrapper     │
│     • Used by: CalendarLogin       │
│     • Handles token management     │
│                                    │
│  3. qrcode.react                   │
│     • QR code generation           │
│     • Used by: WearableVitals      │
│     • For phone pairing            │
│                                    │
└────────────────────────────────────┘
```

---

## Deployment Architecture

### Current Development Setup

```
┌─────────────────────────────────────────────────────────────┐
│  DEVELOPER MACHINE (localhost)                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Terminal 1: Frontend Dev Server                   │    │
│  │  $ npm run dev                                      │    │
│  │  → Vite server on http://localhost:5174            │    │
│  │  → Hot Module Replacement (HMR)                     │    │
│  │  → Serves React app                                │    │
│  └────────────────────────────────────────────────────┘    │
│                                                             │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Terminal 2: Backend API Server                    │    │
│  │  $ cd ../aura-hackathon                            │    │
│  │  $ python main.py                                   │    │
│  │  → FastAPI + Uvicorn on http://localhost:8000      │    │
│  │  → Auto-reload on file changes                     │    │
│  └────────────────────────────────────────────────────┘    │
│                                                             │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Terminal 3: Gemini API Proxy                      │    │
│  │  $ npm run server                                   │    │
│  │  → Express server on http://localhost:3001         │    │
│  │  → CORS workaround for Gemini API                  │    │
│  └────────────────────────────────────────────────────┘    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Recommended Production Deployment

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         PRODUCTION ARCHITECTURE                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  FRONTEND HOSTING (Vercel or Netlify)                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Build Process:                                                             │
│  1. $ npm run build                                                         │
│     → TypeScript compilation                                                │
│     → Vite production build                                                 │
│     → Output: dist/ folder                                                  │
│                                                                             │
│  2. Deploy to Vercel:                                                       │
│     $ vercel deploy --prod                                                  │
│     → Automatic HTTPS                                                       │
│     → Global CDN                                                            │
│     → URL: https://aura-app.vercel.app                                      │
│                                                                             │
│  Environment Variables (Vercel):                                            │
│  • VITE_GOOGLE_MAPS_API_KEY                                                 │
│  • VITE_GOOGLE_CLIENT_ID                                                    │
│  • VITE_GEMINI_API_KEY                                                      │
│  • VITE_API_URL=https://api.aura-app.com                                    │
│                                                                             │
│  Features:                                                                  │
│  ✓ Auto-scaling                                                             │
│  ✓ Zero-downtime deployments                                                │
│  ✓ Preview deployments (PR branches)                                        │
│  ✓ Analytics built-in                                                       │
│                                                                             │
│  Cost: $0/month (Free tier) or $20/month (Pro)                              │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  BACKEND HOSTING (Railway, Render, or AWS)                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Option A: Railway (Recommended for MVP)                                    │
│  ┌───────────────────────────────────────────────────────────────────┐     │
│  │  1. Create requirements.txt:                                      │     │
│  │     fastapi==0.104.1                                              │     │
│  │     uvicorn==0.24.0                                               │     │
│  │     httpx==0.25.2                                                 │     │
│  │     openai==1.3.7                                                 │     │
│  │     pydantic==2.5.2                                               │     │
│  │                                                                   │     │
│  │  2. Create Procfile:                                              │     │
│  │     web: uvicorn main:app --host 0.0.0.0 --port $PORT             │     │
│  │                                                                   │     │
│  │  3. Deploy:                                                       │     │
│  │     $ railway up                                                  │     │
│  │     → URL: https://aura-backend.up.railway.app                    │     │
│  │                                                                   │     │
│  │  Environment Variables (Railway):                                 │     │
│  │  • AQI_TOKEN                                                      │     │
│  │  • OPENAI_API_KEY                                                 │     │
│  │  • GOOGLE_MAPS_API_KEY                                            │     │
│  │  • GEMINI_API_KEY                                                 │     │
│  │                                                                   │     │
│  │  Cost: $5/month (Starter) or $20/month (Developer)                │     │
│  └───────────────────────────────────────────────────────────────────┘     │
│                                                                             │
│  Option B: AWS (For Scale)                                                  │
│  ┌───────────────────────────────────────────────────────────────────┐     │
│  │  Architecture:                                                    │     │
│  │  • EC2 t3.medium (2 vCPU, 4GB RAM): $30/month                     │     │
│  │  • Application Load Balancer: $20/month                           │     │
│  │  • RDS PostgreSQL (for user data): $15/month                      │     │
│  │  • ElastiCache Redis (caching): $15/month                         │     │
│  │  • S3 + CloudFront (static assets): $10/month                     │     │
│  │                                                                   │     │
│  │  Total: ~$90/month (scales to 10K users)                          │     │
│  └───────────────────────────────────────────────────────────────────┘     │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  DATABASE (MongoDB Atlas or PostgreSQL)                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  MongoDB Atlas (Recommended):                                               │
│  • Free tier: 512MB storage (first 1,000 users)                             │
│  • M10 tier: $57/month (10GB, production-ready)                             │
│  • Auto-scaling, backups, monitoring                                        │
│  • Connection string: mongodb+srv://...                                     │
│                                                                             │
│  Collections:                                                               │
│  • users (auth, profile)                                                    │
│  • health_data (historical vitals)                                          │
│  • tasks (to-do lists)                                                      │
│  • calendar_events (cached Google Calendar)                                 │
│  • insights (AI recommendations history)                                    │
│  • analytics (aggregated metrics)                                           │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  CACHING LAYER (Redis/Upstash)                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Upstash Redis (Serverless):                                                │
│  • Free tier: 10K requests/day                                              │
│  • Paid: $0.20 per 100K requests                                            │
│                                                                             │
│  Cache Strategy:                                                            │
│  • Traffic data: 5-minute TTL                                               │
│  • Weather data: 1-hour TTL                                                 │
│  • AQI data: 1-hour TTL                                                     │
│  • AI recommendations: 10-minute TTL (if inputs unchanged)                  │
│                                                                             │
│  Keys:                                                                      │
│  • traffic:{origin}:{destination} → travel_time                             │
│  • weather:{city} → weather_data                                            │
│  • aqi:{city} → aqi_data                                                    │
│  • reco:{user_id}:{hash} → ai_response                                      │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  CDN & STATIC ASSETS (Cloudflare)                                           │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Cloudflare Free Tier:                                                      │
│  • Unlimited bandwidth                                                      │
│  • DDoS protection                                                          │
│  • SSL/TLS encryption                                                       │
│  • Global CDN (200+ locations)                                              │
│  • Cache static assets (JS, CSS, images)                                    │
│                                                                             │
│  Setup:                                                                     │
│  1. Point domain to Vercel                                                  │
│  2. Enable "Proxy" in Cloudflare DNS                                        │
│  3. Configure cache rules                                                   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  MONITORING & ANALYTICS                                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  1. Sentry (Error Tracking)                                                 │
│     • Free: 5,000 errors/month                                              │
│     • Frontend + Backend monitoring                                         │
│     • Real-time alerts                                                      │
│                                                                             │
│  2. PostHog (Product Analytics)                                             │
│     • Free: 1M events/month                                                 │
│     • User behavior tracking                                                │
│     • Feature flags                                                         │
│                                                                             │
│  3. Vercel Analytics                                                        │
│     • Built-in with Vercel deployment                                       │
│     • Core Web Vitals                                                       │
│     • Page load times                                                       │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Complete Request Flow (End-to-End)

```
USER OPENS APP
      │
      ▼
┌─────────────────────────────────┐
│ Browser loads index.html        │
│ → Fetches JS bundle from CDN    │
│ → Initializes React app         │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│ StartPage animation plays       │
│ User clicks "Enter"              │
│ → hasEntered = true              │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│ Dashboard renders                │
│ 1. HealthInput                   │
│ 2. LiveEnvironment               │
│    → GET /api/city/aqi           │
│    → Returns AQI data            │
│ 3. WearableVitals                │
│    → GET /api/wearable/vitals    │
│    → Returns health data         │
│ 4. TaskList (empty initially)    │
│ 5. CalendarLogin (not connected) │
└──────────┬──────────────────────┘
           │
           ▼
USER ADDS TASKS & ADJUSTS HEALTH
      │
      ▼
┌─────────────────────────────────────┐
│ useEffect detects data change       │
│ (healthData, tasks, calendarEvents) │
│ → Waits 500ms (debounce)            │
│ → Calls getAuraRecommendations()    │
└──────────┬──────────────────────────┘
           │
           ▼
┌────────────────────────────────────────────┐
│ POST /api/aura/recommend                   │
│ ┌────────────────────────────────────────┐ │
│ │ Backend aggregates:                    │ │
│ │ • Health data (from request)           │ │
│ │ • AQI (fetch from aqicn.org)           │ │
│ │ • Wearable (from global dict)          │ │
│ │ • Traffic (Google Maps for each event) │ │
│ └────────────────────────────────────────┘ │
│ ┌────────────────────────────────────────┐ │
│ │ Calls OpenAI GPT-4:                    │ │
│ │ • Sends comprehensive prompt           │ │
│ │ • Waits ~2-3 seconds                   │ │
│ │ • Returns JSON recommendations         │ │
│ └────────────────────────────────────────┘ │
└──────────┬─────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│ Frontend receives AI response       │
│ → setAuraData(response)              │
│ → AuraInsights renders               │
│ → Checks for "traffic" keyword      │
│ → If found: LiveMap appears          │
└─────────────────────────────────────┘
```

---

## Technology Stack Summary

### Frontend
- **Framework:** React 19.2.0
- **Language:** TypeScript
- **Build Tool:** Vite 7.2.2
- **Styling:** TailwindCSS 3.4.18
- **UI Components:** Radix UI (Dialog, Slider, Switch, Select)
- **Icons:** Lucide React
- **Maps:** @vis.gl/react-google-maps
- **OAuth:** @react-oauth/google
- **HTTP Client:** Axios
- **Face Detection:** face-api.js
- **QR Codes:** qrcode.react

### Backend
- **Framework:** FastAPI
- **Language:** Python 3.12
- **Server:** Uvicorn
- **Validation:** Pydantic
- **HTTP Client:** httpx
- **AI:** OpenAI GPT-4, Google Gemini

### APIs & Services
- Google Maps (Directions, Traffic, Geocoding)
- Google Calendar (OAuth 2.0)
- Google Weather
- OpenAI GPT-4 Turbo
- Google Gemini 2.0 Flash
- AQICN (Air Quality)

### Browser APIs
- DeviceMotion (accelerometer)
- Geolocation
- MediaDevices (webcam)
- Web Speech (voice recognition + TTS)

### Development
- **Package Manager:** npm
- **Version Control:** Git
- **Code Quality:** ESLint, TypeScript strict mode

### Deployment (Recommended)
- **Frontend:** Vercel (free tier)
- **Backend:** Railway ($5/month)
- **Database:** MongoDB Atlas (free tier)
- **Caching:** Upstash Redis (free tier)
- **CDN:** Cloudflare (free tier)
- **Monitoring:** Sentry + PostHog (free tiers)

---

**Document Version:** 1.0
**Last Updated:** November 15, 2025
**Maintained By:** AURA Development Team
