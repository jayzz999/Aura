# 🎯 Pre-Demo Checklist

## ⚡ Quick Start (2 minutes before demo)

```bash
# Terminal 1: Start Backend
cd ~/Desktop/aura-hackathon
python3 main.py

# Terminal 2: Start Frontend
cd ~/Desktop/aura-frontend
npm run dev

# Open in browser
open http://localhost:5173
```

---

## ✅ Pre-Demo Setup Checklist

### Environment
- [ ] Backend running on http://127.0.0.1:8000
- [ ] Frontend running on http://localhost:5173
- [ ] Phone/tablet ready for motion demo (if demoing on mobile)
- [ ] Internet connection stable (for API calls)

### API Keys Verified
- [ ] Google Maps API key valid
- [ ] Google Calendar OAuth configured
- [ ] OpenAI API key has credits
- [ ] Gemini API key valid (for copilot)

### Calendar Setup
- [ ] Google Calendar connected
- [ ] At least 1 calendar event added:
  - **Time**: 30-60 minutes from demo time
  - **Location**: Physical Dubai location (e.g., "Dubai Marina, Dubai")
  - **NOT virtual** (no Zoom/Teams links)

### Tasks Setup
- [ ] At least 2 tasks added
  - Example: "Prepare presentation slides"
  - Example: "Review quarterly reports"

### Phone Motion Setup (if demoing on mobile)
- [ ] Motion permission NOT yet granted (save for live demo)
- [ ] Browser supports DeviceMotion (Safari on iOS, Chrome on Android)

---

## 🎬 Demo Flow Checklist

### Part 1: Introduction (30 seconds)
- [ ] Show dashboard overview
- [ ] Explain: "AI productivity assistant using real-time data"
- [ ] Point out: Calendar, tasks, live environment widgets

### Part 2: Traffic Alert Demo (2 minutes)
- [ ] Show calendar event (time + location)
- [ ] Show tasks are added
- [ ] Click "Get AI Insights" button
- [ ] **Wait for AI response** (5-10 seconds)
- [ ] **Point out traffic alert:**
  - [ ] Red "TRAFFIC" badge in recommendations
  - [ ] Message: "Leave soon! Heavy traffic..."
  - [ ] Map border turns RED
  - [ ] Red route drawn on map
  - [ ] Destination matches calendar location
- [ ] **Explain**: "AI fetched real traffic from Google Maps, saw I need 40 min but meeting is in 45 min, proactively alerted me!"

### Part 3: Phone Motion Demo (2 minutes)
- [ ] Navigate to Wellness page
- [ ] Show "Phone as Wearable" card
- [ ] Click "Enable Motion Tracking"
- [ ] **Grant permission** (live)
- [ ] **Show baseline:**
  - [ ] State: "At Rest"
  - [ ] Focus: 8-10
  - [ ] Fidget count: 0-1
- [ ] **Simulate fidgeting:**
  - [ ] Pick up phone 5 times
  - [ ] **Watch live updates:**
    - [ ] Fidget count increases (1→2→3→4→5)
    - [ ] Focus score drops (8→7→6→5)
    - [ ] State changes to "Fidgeting"
- [ ] **Show recovery:**
  - [ ] Place phone down
  - [ ] Wait 15-20 seconds
  - [ ] Fidget count decreases
  - [ ] Focus recovers (5→6→7→8)
- [ ] **Explain**: "Zero hardware needed. Your phone becomes a wearable. The AI now knows I was distracted!"

### Part 4: Integration Demo (1 minute)
- [ ] Click "Get AI Insights" again
- [ ] Show AI received focus score from phone motion
- [ ] Potential AI response: "You've been fidgeting - consider taking a break"
- [ ] **Explain**: "All these data sources - calendar, traffic, motion, vision, weather - fuse into one AI brain that makes decisions FOR you."

---

## 🚨 Troubleshooting (if something breaks)

### Traffic Alert Not Appearing
**Quick Fix:**
1. Check console for AI response
2. Verify calendar event has physical location (not virtual)
3. Ensure travel_time_min > 0 in backend logs
4. Worst case: Run `./test-traffic-alert.sh` to show backend works

### Map Not Showing Route
**Quick Fix:**
1. Check Google Maps API key in `.env`
2. Look for "Google Directions Response" logs in console
3. Verify internet connection
4. Worst case: Explain route drawing and show static screenshot

### Phone Motion Permission Denied
**Quick Fix:**
1. iOS: Settings → Safari → Motion & Orientation Access → Enable
2. Android: Should auto-grant, try different browser
3. Worst case: Show video/screenshot of working demo

### AI Taking Too Long
**Quick Fix:**
1. Wait 15 seconds (OpenAI can be slow)
2. Check OpenAI API status
3. Worst case: Show cached response example

---

## 📱 Mobile Demo Tips

### If Demoing on Phone/Tablet
- **Use Safari** on iOS (best DeviceMotion support)
- **Use Chrome** on Android
- **Connect to same WiFi** as backend (or use ngrok for public URL)
- **Have charger handy** (demos drain battery)
- **Test motion permission** beforehand (but grant during demo for effect)

### If Demoing on Desktop
- **Traffic Alert**: Works perfectly (no motion needed)
- **Phone Motion**: Explain concept, show code, admit desktop has no accelerometer
- **Alternative**: Show video of working mobile demo

---

## 🎯 Key Talking Points

### Traffic Alert
- ✅ "Real Google Maps API - live traffic data"
- ✅ "AI calculates timing automatically"
- ✅ "Proactive alerts - you never miss a meeting"
- ✅ "Could save your career - being late to investor pitch = disaster"

### Phone Motion
- ✅ "Zero hardware required - uses phone you already have"
- ✅ "Fidgeting is scientifically validated proxy for attention"
- ✅ "Saves users $300+ on Apple Watch/Oura Ring"
- ✅ "Novel innovation - nobody else does this"

### Overall Platform
- ✅ "Multi-modal AI fusion - 6+ data sources"
- ✅ "Not another task manager - AI that makes decisions FOR you"
- ✅ "Built for demo, designed for production"

---

## 🏁 Final Check (1 minute before demo)

```bash
# Verify backend
curl http://127.0.0.1:8000/

# Verify frontend
curl http://localhost:5173/ | head -1

# Verify wearable data
curl http://127.0.0.1:8000/api/wearable/vitals

# All should return success responses
```

### Visual Checks
- [ ] Browser window clean (no dev tools open initially)
- [ ] Good lighting (for Aura Vision if using)
- [ ] Volume on (for effect)
- [ ] Full screen mode ready

---

## 🎤 Opening Line Options

**Option 1 (Problem-focused):**
"Raise your hand if you've ever been late to an important meeting because you lost track of time. [pause] We've all been there. Aura makes sure it never happens again."

**Option 2 (Tech-focused):**
"Most productivity apps give you a to-do list. Aura gives you an AI that monitors your calendar, traffic, stress levels, and even your fidgeting - and tells you exactly what to do, when to do it."

**Option 3 (Demo-focused):**
"Let me show you something. I have a meeting in 45 minutes. Watch what happens when I ask Aura for insights..." [click button, traffic alert appears] "BOOM. AI just checked real traffic and told me to leave now. That's the power of multi-modal AI."

---

## 📊 Success Metrics

After demo, judges should:
- ✅ Understand the traffic alert value proposition
- ✅ Be impressed by phone-as-wearable innovation
- ✅ See the AI fusion (multiple data sources)
- ✅ Remember Aura (fidget demo is memorable)
- ✅ Want to try it themselves

---

**GO TIME! 🚀**
