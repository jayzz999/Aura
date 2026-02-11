# 🚗 Live Traffic Alert Testing Guide

## Overview
The Live Traffic Alert is Aura's "wow" feature that uses AI to analyze your calendar events with real-time traffic data from Google Maps API and proactively alerts you when to leave.

---

## How It Works

1. **Calendar Integration**: Connect your Google Calendar
2. **AI Analysis**: AI calculates travel time using live Google Maps traffic data
3. **Smart Alerts**: When meeting time - travel time < safety buffer, AI triggers alert
4. **Visual Map**: Red-bordered map with route visualization appears
5. **Actionable Insights**: "Leave soon!" or "Leave NOW!" recommendations

---

## Testing Steps

### Step 1: Add a Calendar Event
1. Go to the "Schedule" or "Dashboard" section
2. Click "Connect Google Calendar"
3. Authorize the app
4. Add a calendar event with:
   - **Location**: Any Dubai location (e.g., "Dubai Media City, Dubai")
   - **Time**: 30-60 minutes from now
   - Make sure it's NOT a virtual meeting (no Zoom/Teams links)

### Step 2: Add Tasks
1. Add at least one task (required for AI insights)
2. Example: "Prepare presentation"

### Step 3: Get AI Insights
1. Click "Get AI Insights" button
2. Wait for the AI to analyze

### Step 4: Verify Traffic Alert
Look for these indicators:

✅ **In the Recommendations section:**
- Red "TRAFFIC" badge
- Message containing "Leave soon!" or "traffic"
- High priority indicator

✅ **In the Live Map:**
- Red border around the map card
- Title changes to "High Priority: Traffic Alert"
- Red route line on the map
- Traffic alert indicator below map

---

## Manual Test via API

Run the test script:
```bash
./test-traffic-alert.sh
```

Or test manually:
```bash
curl -X POST http://127.0.0.1:8000/api/aura/recommend \
  -H "Content-Type: application/json" \
  -d '{
    "health_data": {"stress": 6, "focus": 7, "energy": "medium"},
    "tasks": [{"id": 1, "title": "Test task", "type": "admin"}],
    "calendar_events": [{
      "summary": "Important Meeting",
      "location": "Dubai Media City, Dubai",
      "start": {"dateTime": "2025-11-15T10:00:00Z"},
      "travel_time_min": 40
    }],
    "weather_data": {"temperature": 28}
  }'
```

Expected response should include:
```json
{
  "recommendations": [
    {
      "type": "traffic",
      "message": "Leave soon! Heavy traffic - allow 40 minutes",
      "priority": "high"
    }
  ]
}
```

---

## Troubleshooting

### Alert Not Triggering

1. **Check AI Response**: Open browser console, look for the AI response
2. **Verify Keywords**: Response must contain "traffic" or "leave"
3. **Check Calendar Event**:
   - Has a physical location (not virtual)
   - Starts within next 2 hours
   - `travel_time_min` > 0

### Map Not Showing Route

1. **Check Console**: Look for Google Maps API errors
2. **Verify API Key**: Check `.env` has `VITE_GOOGLE_MAPS_API_KEY`
3. **Check Logs**: Look for "🗺️ Directions Service" logs in console

### Map Shows Wrong Route

- Default origin: "Jumeirah Lake Towers, Dubai"
- Destination: Taken from first calendar event's location field
- If no location specified: Falls back to "Business Bay, Dubai"

---

## Demo Script for Judges

**Setup (before demo):**
1. Add calendar event 45 minutes in future
2. Set location to "Dubai Marina, Dubai"
3. Add 2-3 tasks

**During demo:**
1. Show the dashboard
2. Point out the normal blue map
3. Click "Get AI Insights"
4. **Watch the magic happen:**
   - AI recommendation appears with traffic badge
   - Map border turns red
   - Route changes to red
   - Alert message appears
5. Explain: "The AI analyzed the meeting location, fetched real-time traffic from Google Maps, calculated I need 40 minutes, saw the meeting is in 45 minutes, and proactively told me to leave now!"

**Key talking points:**
- Real Google Maps API integration
- Live traffic data
- AI fuses multiple data sources
- Proactive, not reactive
- Could prevent being late to important meetings

---

## Success Criteria

✅ AI generates traffic recommendation when appropriate
✅ Map border turns red when alert is active
✅ Route is drawn on the map
✅ Route changes color (blue → red)
✅ Alert message appears below map
✅ Destination matches calendar event location
