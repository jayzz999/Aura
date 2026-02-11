# 📱 Remote Motion Tracking Setup Guide

## Overview
I've implemented a **server-based solution** that allows you to click a button on your MacBook and receive motion data from your phone in real-time. Your phone acts as the sensor, and your MacBook displays the results.

---

## ✅ What I Built

### 1. **Backend API Endpoints** (`/Users/jayanthmuthina/Desktop/aura-hackathon/main.py`)
- `POST /api/motion/update` - Phone sends motion data here
- `GET /api/motion/current` - MacBook polls this to get latest data

### 2. **Phone Client Page** (`/Users/jayanthmuthina/Desktop/aura-frontend/src/components/PhoneMotionClient.tsx`)
- Full-screen motion tracker for your phone
- Reads accelerometer data locally
- Sends updates to backend every 500ms
- Beautiful UI showing real-time motion state

### 3. **MacBook Display Component** (`/Users/jayanthmuthina/Desktop/aura-frontend/src/components/PhoneMotion.tsx`)
- Polls backend every 500ms for new motion data
- Displays motion state, focus score, fidget count
- Shows QR code for easy phone connection
- Real-time connection status indicator

### 4. **Routing** (`/Users/jayanthmuthina/Desktop/aura-frontend/src/main.tsx`)
- `/` - Main Aura dashboard (MacBook view)
- `/phone` - Motion tracker page (Phone view)

---

## 🚀 How to Use

### Step 1: Start Both Servers (Already Running)
```bash
# Backend (Port 8000)
cd ~/Desktop/aura-hackathon
python3 main.py

# Frontend (Port 5174)
cd ~/Desktop/aura-frontend
npm run dev -- --host --port 5174
```

✅ **Backend**: http://127.0.0.1:8000
✅ **Frontend**: http://10.30.70.64:5174

---

### Step 2: Open MacBook Dashboard
1. Open your browser on MacBook
2. Go to: **http://localhost:5174**
3. Navigate to **Dashboard** or **Wellness** section
4. Find the **"Phone as Wearable"** card

---

### Step 3: Connect Your Phone

**Option A: Scan QR Code (Easiest)**
1. Look at the QR code displayed in the "Phone as Wearable" card
2. Open your phone's camera app
3. Scan the QR code
4. It will open: `http://10.30.70.64:5174/phone`

**Option B: Type URL Manually**
1. On your phone, open Safari (iOS) or Chrome (Android)
2. Type: **http://10.30.70.64:5174/phone**
3. Press Go

---

### Step 4: Start Tracking on Phone
1. You'll see a purple page with **"📱 Phone Motion Tracker"**
2. Click the **"🚀 Start Tracking"** button
3. **Grant motion permission** when prompted:
   - **iOS**: "Allow" on permission dialog
   - **Android**: Usually auto-grants

4. You should see:
   - Physical state (At Rest, Fidgeting, Walking, Active)
   - Focus score (0-10)
   - Fidget count
   - Movement intensity
   - Green pulsing dot saying "Syncing..."

---

### Step 5: Start Receiving on MacBook
1. Go back to your MacBook browser
2. In the "Phone as Wearable" card, click **"🔗 Start Receiving Data"**
3. You should see:
   - Motion data updating in real-time
   - Green connection indicator: "📡 Receiving live data from phone"
   - Same metrics as your phone

---

### Step 6: Test It!
1. **Baseline**: Place phone on table → Should show "At Rest", Focus 8-10
2. **Fidgeting**: Pick up phone 5 times → Watch fidget count increase, focus drop
3. **Walking**: Walk around with phone → Should detect "Walking" state
4. **Recovery**: Place phone down for 20s → Focus score recovers

---

## 🎯 Architecture

```
┌─────────────┐                    ┌─────────────┐
│   Phone     │                    │   MacBook   │
│             │                    │             │
│ Accelero-   │                    │  Display    │
│ meter       │                    │  Component  │
│     ↓       │                    │     ↑       │
│ Calculate   │                    │  Poll every │
│ Focus Score │                    │    500ms    │
│     ↓       │                    │     ↓       │
│   POST      │  ──────────────→   │    GET      │
│ /api/motion │                    │ /api/motion │
│  /update    │                    │  /current   │
└─────────────┘                    └─────────────┘
       ↓                                  ↑
       └──────────────────────────────────┘
                  Backend Storage
               (latest_motion_data)
```

---

## 📊 Data Flow

1. **Phone** reads accelerometer data (X, Y, Z)
2. **Phone** calculates:
   - Movement magnitude: `√(x² + y² + z²)`
   - Fidget detection: magnitude 1.5-5
   - Focus score: `10 - (fidgetCount × 0.5) - penalties`
3. **Phone** sends to backend every 500ms:
   ```json
   {
     "state": "fidgeting",
     "focusScore": 6.5,
     "movementIntensity": 3.2,
     "fidgetCount": 7,
     "isActive": true
   }
   ```
4. **MacBook** polls backend every 500ms
5. **MacBook** displays latest data
6. **MacBook** calls `onMotionChange()` to update health data

---

## 🔍 Troubleshooting

### Phone page doesn't load
**Check:**
- Both devices on same WiFi
- Frontend running with `--host` flag
- Phone can reach `http://10.30.70.64:5174`

**Fix:**
```bash
# Kill old frontend
pkill -f "vite"

# Restart with host flag
cd ~/Desktop/aura-frontend
npm run dev -- --host --port 5174
```

---

### Motion permission denied (iOS)
**Fix:**
1. Settings → Safari → Motion & Orientation Access
2. Turn ON for all websites
3. Refresh page and try again

---

### "Syncing..." shows but MacBook doesn't update
**Check backend:**
```bash
# Test backend endpoint
curl http://127.0.0.1:8000/api/motion/current
```

**Expected response:**
```json
{
  "state": "at_rest",
  "focusScore": 8.0,
  "movementIntensity": 0.0,
  "fidgetCount": 0,
  "isActive": false,
  "last_updated": 1234567890.123
}
```

**Fix:**
```bash
# Restart backend
cd ~/Desktop/aura-hackathon
python3 main.py
```

---

### MacBook shows old data / not updating
**Fix:**
1. Click "Disconnect" in MacBook
2. Click "🔗 Start Receiving Data" again
3. Check browser console for errors (F12)

---

## 🎤 Demo Script

**For Judges/Presentation:**

1. **Show MacBook screen**: "Here's my Aura dashboard on my laptop"

2. **Point to QR code**: "I can scan this QR code with my phone"

3. **Scan with phone**: Show phone scanning QR code

4. **Phone opens tracker**: "My phone becomes a motion sensor"

5. **Click Start Tracking on phone**: "Grant permission... done"

6. **Click Start Receiving on MacBook**: "Now I'm connected"

7. **Place phone on table**: "At rest - focus score is 8/10"

8. **Pick up phone 5 times**: "Watch the fidget count... 1... 2... 3... 4... 5"

9. **Point to MacBook**: "See? Focus dropped to 5/10. The AI knows I'm distracted!"

10. **Place phone down**: "Wait 20 seconds... focus recovering... back to 8"

11. **Explain**: "Zero hardware required. Your phone becomes a wearable. The MacBook receives this data wirelessly. The AI uses it to personalize recommendations. Pure software innovation."

---

## 🎯 Key Features

✅ **Real-time sync** - 500ms latency
✅ **No hardware needed** - Just your phone
✅ **Remote display** - MacBook shows phone's motion data
✅ **QR code setup** - Instant connection
✅ **Visual feedback** - Connection status, syncing indicator
✅ **AI integration** - Focus score auto-updates health data
✅ **Privacy-first** - Data flows through your local network

---

## 🔗 URLs

**Main Dashboard (MacBook):**
http://localhost:5174
http://10.30.70.64:5174

**Phone Tracker (Phone):**
http://10.30.70.64:5174/phone

**Backend API:**
http://127.0.0.1:8000
http://127.0.0.1:8000/docs (API docs)

---

## 📝 Files Changed

1. **Backend**:
   - `main.py` - Added motion endpoints, global storage

2. **Frontend**:
   - `src/components/PhoneMotionClient.tsx` - NEW phone client page
   - `src/components/PhoneMotion.tsx` - Updated to poll backend
   - `src/main.tsx` - Added React Router routing
   - `package.json` - Added dependencies (react-router-dom, qrcode.react)

---

## 🚀 Ready to Demo!

Everything is set up and running. Just follow the steps above:
1. Open MacBook dashboard
2. Scan QR code with phone
3. Click "Start Tracking" on phone
4. Click "Start Receiving Data" on MacBook
5. Move your phone and watch the magic happen!

**This is exactly what you wanted** - click button on MacBook, get motion data from phone, display results on MacBook! 🎉
