# 🍎 Apple Watch & iPhone Health Integration Guide

## Overview
Connect your Apple Watch and iPhone Health data to Aura for real-time biometric insights and AI-powered wellness recommendations.

---

## 📱 What Data Can You Sync?

### Available Health Metrics:
- ❤️ **Heart Rate** - Real-time BPM from Apple Watch
- 📊 **Heart Rate Variability (HRV)** - Recovery and stress indicator
- 👟 **Steps** - Daily step count
- 🔥 **Active Energy** - Calories burned during activity
- 😴 **Sleep** - Hours of sleep tracked
- 🫁 **Respiratory Rate** - Breaths per minute
- 💧 **Blood Oxygen (SpO2)** - Oxygen saturation percentage

---

## 🚀 Quick Setup (iOS Shortcut Method)

### Prerequisites:
- iPhone with iOS 14 or later
- Apple Watch (optional, but recommended for real-time data)
- Aura FastAPI backend running on `http://localhost:8000`

### Step 1: Create the iOS Shortcut

1. Open the **Shortcuts** app on your iPhone
2. Tap the **+** button to create a new shortcut
3. Name it **"Sync to Aura"**
4. Add the following actions:

#### Action 1: Get Heart Rate
- Search for "Find Health Samples"
- Select **Heart Rate**
- Set **Sort Order** to "Latest First"
- Set **Limit** to 1

#### Action 2: Get Heart Rate Value
- Add **"Get Details of Health Sample"**
- Select **Value** from the dropdown
- This extracts the BPM number

#### Action 3: Get HRV
- Add another **"Find Health Samples"**
- Select **Heart Rate Variability**
- Set **Sort Order** to "Latest First"
- Set **Limit** to 1

#### Action 4: Get HRV Value
- Add **"Get Details of Health Sample"**
- Select **Value**

#### Action 5: Get Steps (Today)
- Add **"Find Health Samples"**
- Select **Steps**
- Set **Sort Order** to "Latest First"
- Add filter: **Date is Today**
- Get **Value**

#### Action 6: Get Sleep (Last Night)
- Add **"Find Health Samples"**
- Select **Sleep Analysis**
- Set **Sort Order** to "Latest First"
- Set **Limit** to 1
- Calculate **Duration in Hours**

#### Action 7: Get Blood Oxygen
- Add **"Find Health Samples"**
- Select **Blood Oxygen**
- Set **Sort Order** to "Latest First"
- Set **Limit** to 1
- Get **Value**

#### Action 8: Send to Aura API
- Add **"Get Contents of URL"**
- Set URL to: `http://YOUR_COMPUTER_IP:8000/api/health/sync`
  - Replace `YOUR_COMPUTER_IP` with your Mac's local IP address
  - To find your IP: System Settings → Network → Wi-Fi → Details → IP Address
- Set **Method** to **POST**
- Set **Request Body** to **JSON**
- Add JSON Body:
```json
{
  "heart_rate_bpm": [Heart Rate Value],
  "hrv_ms": [HRV Value],
  "steps": [Steps Value],
  "active_energy": 0,
  "sleep_hours": [Sleep Duration],
  "respiratory_rate": 0,
  "blood_oxygen": [Blood Oxygen Value],
  "timestamp": "[Current Date]"
}
```

#### Action 9: Show Notification
- Add **"Show Notification"**
- Set title to: "✅ Health Data Synced"
- Set body to: "Your Apple Watch data is now in Aura"

### Step 2: Grant Health Permissions

1. When you run the shortcut for the first time, iOS will ask for Health permissions
2. Tap **"Allow"** for each health category (Heart Rate, HRV, Steps, Sleep, Blood Oxygen)
3. You only need **Read** access, not Write

### Step 3: Run the Shortcut

#### Manual Sync:
1. Open **Shortcuts** app
2. Tap **"Sync to Aura"**
3. Wait for the success notification

#### Automatic Sync Options:
1. **Siri Voice Command:**
   - Edit shortcut → Add to Siri
   - Say "Hey Siri, sync to Aura"

2. **Home Screen Widget:**
   - Long press home screen → Add Widget → Shortcuts
   - Select "Sync to Aura"

3. **Automation (Advanced):**
   - Open Shortcuts → Automation tab
   - Create Personal Automation
   - Trigger: "Time of Day" (e.g., every hour)
   - Action: Run "Sync to Aura" shortcut
   - **Note:** May require confirmation each time on iOS

---

## 🖥️ Backend Setup

The FastAPI endpoint is already configured! Just make sure your backend is running:

```bash
cd ~/Desktop/aura-hackathon
python main.py
```

### API Endpoint Details:

**Endpoint:** `POST /api/health/sync`

**Request Body:**
```json
{
  "heart_rate_bpm": 75,
  "hrv_ms": 50,
  "steps": 8500,
  "active_energy": 450,
  "sleep_hours": 7.5,
  "respiratory_rate": 16,
  "blood_oxygen": 98,
  "timestamp": "1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Health data synced successfully",
  "data": {
    "heart_rate_bpm": 75,
    "hrv_ms": 50,
    "status": "normal",
    "steps": 8500,
    "active_energy": 450,
    "sleep_hours": 7.5,
    "respiratory_rate": 16,
    "blood_oxygen": 98,
    "last_updated": "1234567890"
  }
}
```

---

## 🎯 Testing Your Setup

### 1. Test the Backend API
Open Terminal and run:
```bash
curl -X POST http://localhost:8000/api/health/sync \
  -H "Content-Type: application/json" \
  -d '{
    "heart_rate_bpm": 72,
    "hrv_ms": 45,
    "steps": 5000,
    "active_energy": 300,
    "sleep_hours": 7.0,
    "respiratory_rate": 15,
    "blood_oxygen": 98
  }'
```

Expected response:
```json
{"success": true, "message": "Health data synced successfully", ...}
```

### 2. Check Wellness Dashboard
1. Open Aura app in browser (http://localhost:5174)
2. Navigate to **Wellness** section in sidebar
3. You should see:
   - Heart Rate: 72 BPM
   - HRV: 45 ms
   - Steps: 5,000
   - Sleep: 7.0h
   - Blood O2: 98%

### 3. Run iOS Shortcut
1. Run "Sync to Aura" shortcut on iPhone
2. Refresh Wellness page
3. Data should update with your real Apple Watch metrics

---

## 🔧 Troubleshooting

### "Could not connect to server"
**Solution:** Make sure your iPhone and Mac are on the same Wi-Fi network
- Find your Mac's IP address: System Settings → Network
- Update shortcut URL to use your Mac's local IP (e.g., `http://192.168.1.10:8000/api/health/sync`)

### "Health permission denied"
**Solution:**
1. Settings → Privacy & Security → Health
2. Find **Shortcuts** in the list
3. Enable all categories you want to sync

### "No data showing in Aura"
**Solution:**
1. Check FastAPI backend is running (should show in terminal)
2. Test API with curl command above
3. Check browser console for errors (F12 → Console)

### "Shortcut asking for permission every time"
**Solution:**
- iOS requires confirmation for automated health data access
- This is a privacy feature and cannot be disabled
- Consider using Siri voice command instead for quick access

---

## 🔮 Future Enhancements (Phase 3)

For production deployment, consider:

### Option 1: Terra API Integration
- Continuous background sync
- No manual shortcut needed
- Cloud-based, works from anywhere
- Cost: ~$0.10 per user/month

### Option 2: Native iOS App
- Full HealthKit integration
- Background sync
- Push notifications for health alerts
- Apple Watch complications

---

## 📊 How Aura Uses Your Health Data

Once synced, Aura's AI will:

1. **Analyze Your Vitals** - Detect stress, fatigue, or elevated heart rate
2. **Adjust Recommendations** - Suggest breaks if heart rate is high
3. **Optimize Schedule** - Defer intense tasks if HRV is low
4. **Wellness Alerts** - Notify you about concerning patterns
5. **Context-Aware AI** - Copilot understands your physical state

Example AI Recommendation:
> "Your HRV is low (30 ms) and heart rate is elevated (95 BPM). Consider taking a 10-minute break before your next meeting. I've moved the presentation task to tomorrow when you'll be more recovered."

---

## 🔐 Privacy & Security

- **Local First:** Health data stays on your local network
- **No Cloud Storage:** Data is not stored permanently (in-memory only)
- **Direct Sync:** iPhone → Your Mac only (no third parties)
- **Read Only:** Shortcut only reads Health data, never writes

For production, implement:
- Database storage with encryption
- User authentication
- HTTPS/SSL certificates
- Data retention policies

---

## ✅ Success Checklist

- [ ] Backend running on port 8000
- [ ] Frontend running on port 5174
- [ ] iOS Shortcut created and configured
- [ ] Health permissions granted
- [ ] Successfully synced test data via curl
- [ ] Shortcut successfully synced real health data
- [ ] Wellness dashboard showing live metrics
- [ ] Aura AI providing health-aware recommendations

---

## 🎉 You're All Set!

Your Apple Watch is now connected to Aura! Run the shortcut whenever you want to update your health data in the app.

**Pro Tip:** Set up a Siri voice command for hands-free syncing while working!

---

## 📞 Need Help?

- Check the backend logs: Look at the terminal where `python main.py` is running
- Test API: Use the curl commands above
- Browser console: F12 → Console tab for frontend errors
- iOS Shortcuts: Enable "Show When Run" to debug shortcut execution

Happy tracking! 🚀💪
