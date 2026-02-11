# 📱 Phone Data - Quick Start Guide

## ⚡ 5-Minute Setup

### Prerequisites ✅
- ✅ Backend running at `http://10.30.70.64:8000`
- ✅ Frontend dev server running
- ✅ Phone and Mac on same WiFi network
- ✅ All endpoints verified (run `./test-phone-data-link.sh`)

---

## 🎯 Option 1: Motion Sensor (Fastest)

**Time**: 30 seconds

1. **On your phone, open**:
   ```
   http://10.30.70.64:5173/phone-motion
   ```

2. **Click**: "🚀 Start Tracking"

3. **Grant permission**:
   - **iOS**: Allow motion access (or Settings → Safari → Motion & Orientation → ON)
   - **Android**: Usually auto-granted

4. **Test it**:
   - Place phone on desk → See "At Rest" + high focus score (8-10)
   - Pick up and move 3-4 times → See "Fidgeting" + lower focus (5-7)
   - Walk around → See "Walking" state
   - Place down for 30s → See focus recover

5. **Verify**:
   - Green "Syncing..." indicator appears
   - Focus score updates in real-time
   - Debug panel shows increasing event count

✅ **Done!** Your phone is now tracking motion and sending focus data to the backend.

---

## 🎯 Option 2: Focus Sessions

**Time**: 1 minute

1. **On your phone, open**:
   ```
   http://10.30.70.64:5173/wellness
   ```

2. **Find "Focus Sessions" card**

3. **Click Settings** (gear icon) to customize:
   - Work duration: 25 min (default)
   - Short break: 5 min
   - Long break: 15 min

4. **Click "Start"** to begin Pomodoro timer

5. **Watch magic happen**:
   - Timer counts down
   - Progress circle animates
   - Motion sensor data updates focus score automatically
   - Notification plays when session ends

✅ **Done!** You're running a focus session with real-time motion tracking.

---

## 🎯 Option 3: Health Sync (iOS only)

**Time**: 3 minutes (one-time setup)

### Quick Setup

1. **Open Shortcuts app** on iPhone

2. **Create new shortcut** named "Sync to Aura"

3. **Add these actions**:

   a. **Find Health Samples**
      - Type: Heart Rate
      - Sort: Latest First
      - Limit: 1

   b. **Get Details of Health Sample**
      - Get: **Value** ← Important!

   c. **Set Variable** "HeartRate"

   d. **Repeat for**:
      - HRV (Heart Rate Variability)
      - Steps (Step Count)
      - Blood Oxygen
      - Sleep (Sleep Analysis)

   e. **Dictionary**:
      ```
      heart_rate_bpm: [HeartRate]
      hrv_ms: [HRV]
      steps: [Steps]
      blood_oxygen: [BloodOxygen]
      sleep_hours: [SleepHours]
      respiratory_rate: 0
      active_energy: 0
      timestamp: 0
      ```

   f. **Get Contents of URL**:
      - URL: `http://10.30.70.64:8000/api/health/sync`
      - Method: POST
      - Request Body: JSON
      - JSON: [Dictionary]

   g. **Show Notification**:
      - Title: "✅ Health Synced"
      - Body: "Heart Rate: [HeartRate] BPM"

4. **Run the shortcut**

5. **Check Aura app** → Wellness → See your real health data

✅ **Done!** Health data syncing on-demand.

**Detailed guide**: [SHORTCUT_FIX_GUIDE.md](SHORTCUT_FIX_GUIDE.md)

---

## 🔍 Verify Everything is Working

Run the automated test:
```bash
./test-phone-data-link.sh
```

Expected output:
```
✅ Backend is running and accessible
✅ At rest state sent successfully
✅ Fidgeting state sent successfully
✅ Walking state sent successfully
✅ Health data synced successfully
🎉 Data link is fully operational!
```

---

## 📱 Access URLs

Make sure your Mac's IP is `10.30.70.64` (check with `ifconfig`):

- **Backend API**: http://10.30.70.64:8000
- **Motion Tracker**: http://10.30.70.64:5173/phone-motion
- **Wellness Page**: http://10.30.70.64:5173/wellness
- **Dashboard**: http://10.30.70.64:5173

---

## ❓ Quick Troubleshooting

### "Can't connect to server"
```bash
# Check Mac IP
ifconfig | grep "inet "

# Update .env if needed
echo "VITE_API_URL=http://YOUR_MAC_IP:8000" >> .env

# Restart dev server
npm run dev
```

### "Motion permission denied" (iOS)
```
Settings → Safari → Motion & Orientation Access → ON
Then refresh page and try again
```

### "Health data showing zeros"
You're sending the Health Sample object instead of the Value.
Fix: Add "Get Details of Health Sample" → Value
Full guide: [SHORTCUT_FIX_GUIDE.md](SHORTCUT_FIX_GUIDE.md)

---

## 🎯 What You Should See

### Motion Sensor Active
```
📱 Phone Motion Tracker
════════════════════════

🧘 At Rest                           [Active]
━━━━━━━━━━━━━━━━━━━━━━

🧠 Focus Score
9.5/10
████████████████████░░ 95%

Fidget Count: 0          Movement: 0.3
Last 60s                 Intensity

💡 Your MacBook is receiving this data!
```

### Focus Session Running
```
Focus Sessions
════════════════════════
           24:32
      Focus Time 🚶

       [Pause]  [Skip]

● ● ○ ○
(2/4 sessions complete)
```

### Health Sync Success
```
iOS Notification:
✅ Health Synced
Heart Rate: 72 BPM
```

---

## 🚀 Next Steps

1. **Test all three features** (5 min)
2. **Request AI insights** with real data
3. **Show a friend** - best demo ever!
4. **Read full guides** for advanced features

---

## 📚 Full Documentation

- **Verification**: [PHONE_DATA_LINK_VERIFICATION.md](PHONE_DATA_LINK_VERIFICATION.md)
- **Summary**: [PHONE_LINK_SUMMARY.md](PHONE_LINK_SUMMARY.md)
- **Motion Guide**: [PHONE_MOTION_GUIDE.md](PHONE_MOTION_GUIDE.md)
- **Shortcut Fix**: [SHORTCUT_FIX_GUIDE.md](SHORTCUT_FIX_GUIDE.md)

---

## ✅ Checklist

Before demo, verify:
- [ ] Backend running (`http://10.30.70.64:8000/`)
- [ ] Frontend dev server running (`npm run dev`)
- [ ] Phone can access motion tracker page
- [ ] Motion permission granted
- [ ] Motion data sending (check "Syncing..." indicator)
- [ ] Focus sessions loading correctly
- [ ] iOS Shortcut configured (if using health sync)
- [ ] Test script passes (`./test-phone-data-link.sh`)

---

**🎉 You're ready!** Your phone is now a real-time wearable fitness + focus tracker.

**No Apple Watch needed. No Fitbit required. Just your phone.** 📱
