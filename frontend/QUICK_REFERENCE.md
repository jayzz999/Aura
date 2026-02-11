# AURA Frontend - Quick Reference Guide

## Quick Facts

- **Type:** React 19 + TypeScript 5.9 SPA
- **Build Tool:** Vite 7.2
- **Components:** 40 total
- **Type Definitions:** 50+ custom types
- **Dev Server:** Port 5174
- **Backend API:** Port 8000
- **Build Status:** ✅ Passing

---

## File Locations (Key Files)

| Purpose | Location |
|---------|----------|
| Main app | `/src/App.tsx` |
| Entry point | `/src/main.tsx` |
| All types | `/src/lib/types.ts` |
| Privacy context | `/src/contexts/PrivacyContext.tsx` |
| Sidebar nav | `/src/components/Sidebar.tsx` |
| AI Copilot | `/src/components/AICopilot.tsx` |
| Wearables | `/src/components/WearableVitals.tsx` |
| Phone motion | `/src/components/PhoneMotionClient.tsx` |
| Config | `/vite.config.ts`, `/tailwind.config.js` |
| Env vars | `/.env`, `/.env.example` |

---

## Component Categories

### Dashboard & Core (9 components)
- HealthInput, TaskList, AuraVision
- LiveEnvironment, LiveMap, WearableVitals
- PhoneMotion, Sidebar, StartPage

### AI Features (3 components)
- AICopilot, AuraInsights, PredictiveInsights

### Wellness (6 components)
- SleepOptimization, MovementTracker
- HydrationNutrition, MindfulnessMentalHealth
- MorningBriefing, WellbeingScore

### Productivity (3 components)
- FocusSessions, AnalyticsDashboard, TaskList

### Customization (3 components)
- ThemeCustomizer, IntegrationHub, DataPrivacy

### UI Components (11+ components)
- Button, Input, Select, Slider, Switch
- Dialog, Card, Label, Textarea
- GlassCard, AnimatedBackground

---

## State Management Pattern

```
App.tsx (Central State)
  ├── Navigation: activeSection
  ├── User Data: healthData, tasks
  ├── API Data: aqi, traffic, crowd, auraData
  ├── Features: isVisionEnabled, trafficAlertActive
  └── Loading: cityLoading, auraLoading

PrivacyContext (Global Settings)
  ├── dataCollection
  ├── locationTracking
  ├── cameraUsage
  └── microphoneUsage
```

---

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/city/aqi` | Air quality data |
| GET | `/api/city/traffic` | Traffic conditions |
| GET | `/api/city/crowd` | Crowd density |
| POST | `/api/aura/recommend` | AI recommendations |
| POST | `/api/copilot/draft` | Content generation |
| GET | `/api/wearable/vitals` | Health data |
| POST | `/api/phone/motion` | Motion tracking |

---

## Key Dependencies

### React & State
- `react@19.2` - UI library
- `react-dom@19.2` - DOM rendering
- `react-router-dom@7.9` - Client routing

### UI & Styling
- `tailwindcss@3.4` - CSS framework
- `radix-ui/*@latest` - Headless components
- `lucide-react@0.553` - Icons
- `class-variance-authority@0.7` - Component styles

### HTTP & API
- `axios@1.13` - HTTP client
- `@react-oauth/google@0.12` - Google OAuth

### Integrations
- `face-api.js@0.22` - Face detection
- `@vis.gl/react-google-maps@1.7` - Google Maps
- `qrcode.react@4.2` - QR codes

---

## Sidebar Navigation

| Section | Route | Purpose |
|---------|-------|---------|
| Dashboard | activeSection='dashboard' | Main hub |
| AI Copilot | activeSection='copilot' | Chat + voice |
| Wellness | activeSection='wellness' | Health tracking |
| Focus | activeSection='focus' | Pomodoro timer |
| Insights | activeSection='insights' | AI predictions |
| Settings | activeSection='settings' | Customization |

---

## Common Tasks

### Add a New Component
1. Create `src/components/MyFeature.tsx`
2. Import in `App.tsx`
3. Add to appropriate section based on activeSection
4. Add types to `src/lib/types.ts`
5. Style with Tailwind + GlassCard wrapper

### Make an API Call
```typescript
import axios from 'axios';

const fetchData = async () => {
  try {
    const response = await axios.get('http://127.0.0.1:8000/api/endpoint');
    setData(response.data);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### Use Privacy Context
```typescript
import { usePrivacy } from '@/contexts/PrivacyContext';

const MyComponent = () => {
  const { canUseCamera, privacy } = usePrivacy();
  
  if (!canUseCamera()) return <div>Camera not allowed</div>;
  // Use camera...
};
```

### Add Tailwind Styling
```typescript
<div className="bg-gradient-to-r from-purple-500 to-pink-500 
               rounded-lg p-6 text-white">
  Styled content
</div>
```

---

## Performance Tips

1. **Prevent re-renders:** Use refs for DOM access, not state
2. **Polling optimization:** Compare previous data before updating
3. **Animations:** Use GPU-accelerated properties (transform, opacity)
4. **Bundle size:** Check with `npm run build`
5. **Type safety:** Avoid `any`, use union types

---

## Debugging

### Enable Debug Logs
- PhoneMotionClient has `debugInfo` state
- Click toggle to see event logs
- Check browser console (F12)

### Check Network Requests
1. Open DevTools → Network tab
2. Trigger API call
3. Check request/response

### TypeScript Errors
```bash
npx tsc --noEmit
```

### ESLint Issues
```bash
npm run lint
```

---

## Environment Setup

```bash
# Install
npm install

# Create .env from example
cp .env.example .env

# Fill in your keys:
# - VITE_GOOGLE_CLIENT_ID
# - VITE_GOOGLE_MAPS_API_KEY
# - VITE_GEMINI_API_KEY

# Start dev server
npm run dev

# Open http://localhost:5174
```

---

## Build & Deploy

```bash
# Development
npm run dev              # HMR enabled, fast feedback loop

# Production
npm run build            # Creates /dist folder
npm run preview          # Test production build locally

# Quality
npm run lint             # Check code quality
```

---

## Type Definitions Quick Lookup

```typescript
// Health
HealthData { stress, focus, energy }
SleepData { bedtime, wakeTime, duration, quality }
WellbeingScore { overall, breakdown, trend }

// Productivity
Task { id, title, type, completed, priority }
FocusSession { id, duration, type, completed }

// Environmental
AqiData { location, aqi, status }
TrafficData { area, status, delay_minutes }

// AI
AuraResponse { recommendations, smart_schedule }
BurnoutRisk { level, score, factors, recommendations }
PerformanceForecast { date, predictedProductivity, confidence }

// Privacy
PrivacySettings { dataCollection, analytics, locationTracking, ... }
```

---

## Common Patterns

### Loading Pattern
```typescript
const [loading, setLoading] = useState(false);

if (loading) return <LoadingState />;
if (!data) return <EmptyState />;
return <Content data={data} />;
```

### API Error Handling
```typescript
try {
  const res = await axios.get(url);
  setData(res.data);
} catch (error) {
  if (axios.isAxiosError(error) && !error.response) {
    alert('Backend not running');
  } else {
    alert('API error');
  }
}
```

### Effect with Cleanup
```typescript
useEffect(() => {
  const timer = setInterval(() => { /* ... */ }, 1000);
  return () => clearInterval(timer);
}, [dependency]);
```

---

## Interview Talking Points

1. **Architecture:** Component-based SPA with hooks + Context API
2. **State:** Props drilling + PrivacyContext (not Redux)
3. **Styling:** Tailwind + Radix UI headless components
4. **API:** RESTful backend, OAuth integrations
5. **Features:** 40 components covering wellness, productivity, AI
6. **Types:** 50+ TypeScript types for type safety
7. **Performance:** Polling optimization, lazy rendering
8. **Privacy:** Consent-based permissions, local storage

---

## Resources in Repo

- `TECHNICAL_OVERVIEW.md` - Full technical deep dive
- `QUICK_START.md` - Getting started guide
- `NEW_FEATURES_GUIDE.md` - Feature documentation
- `INTEGRATION_SUMMARY.md` - API integration details
- `ARCHITECTURE_DIAGRAM.md` - System architecture

---

## Useful Commands

```bash
npm run dev              # Start dev server
npm run build            # Production build
npm run preview          # Preview build
npm run lint             # Lint code
npm install              # Install deps
npm update               # Update deps
```

---

## Notes

- No Redux/Zustand (props drilling acceptable for this scale)
- 2 routes: `/` (main app) and `/phone` (motion tracking)
- Backend on port 8000, frontend on 5174
- Strict TypeScript with no implicit any
- Tailwind for styling, Radix for components
- Environment variables use VITE_ prefix

