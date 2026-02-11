# 📱 Phone as Wearable - Motion Tracking Guide

## Overview
Transform your smartphone into a wearable fitness tracker! Aura uses your phone's built-in accelerometer to detect physical activity, fidgeting, and calculate your real-time focus score.

**This is 100% REAL DATA - no mocks!**

---

## How It Works

### The Technology
- Uses the **DeviceMotion API** (built into all modern smartphones)
- Reads accelerometer data in real-time
- Applies ML-style algorithms to detect patterns
- No external hardware required!

### What It Detects

1. **Physical States:**
   - 🧘 **At Rest**: Minimal movement (phone on desk)
   - 🤔 **Fidgeting**: Frequent small movements (picking up phone, adjusting)
   - 🚶 **Walking**: Rhythmic movement patterns
   - 🏃 **Active**: High intensity movement

2. **Focus Score (0-10):**
   - **Algorithm**: `Focus = 10 - (fidgetCount × 0.5) - movementPenalty`
   - **More fidgeting** = Lower focus
   - **Steady/calm** = Higher focus
   - Updates in real-time based on last 60 seconds of motion data

3. **Metrics Tracked:**
   - Fidget count (last 60 seconds)
   - Movement intensity (0-20 scale)
   - Current physical state
   - Real-time focus score

---

## Setup Instructions

### Step 1: Enable Motion Tracking

**On the Dashboard or Wellness page:**
1. Scroll to the "Phone as Wearable" card
2. Click **"Enable Motion Tracking"**
3. Grant permission when prompted

**iOS Users (Safari/Chrome):**
- You'll see a permission dialog
- Tap "Allow" to grant motion & orientation access

**Android Users (Chrome/Firefox):**
- Permission is usually granted automatically
- No dialog required

### Step 2: Test It Out

**Try these actions:**

✅ **Test 1: At Rest**
- Place phone on desk
- Don't touch it for 10 seconds
- **Expected**: State = "At Rest", Focus = 8-10

✅ **Test 2: Fidgeting**
- Pick up phone 3-4 times
- Tap, adjust, move it around
- **Expected**: State = "Fidgeting", Focus = 5-7, Fidget count increases

✅ **Test 3: Walking**
- Hold phone and walk around
- Natural walking motion
- **Expected**: State = "Walking", Focus = 5-7

✅ **Test 4: Focus Recovery**
- After fidgeting, place phone down
- Wait 30 seconds
- **Expected**: Fidget count decreases, Focus increases back to 8-10

---

## How Aura Uses This Data

### Real-Time Focus Integration
- The focus score **automatically updates** the "Focus" slider in HealthInput
- AI receives this data when you click "Get AI Insights"
- AI can recommend:
  - "You've been fidgeting - take a 5 minute break"
  - "Great focus! This is optimal time for deep work"
  - "Movement detected - maybe schedule active tasks now"

### Data Flow
```
Phone Accelerometer
    ↓
Motion Detection Algorithm
    ↓
Focus Score Calculation
    ↓
HealthData State Update
    ↓
AI Analysis
    ↓
Personalized Recommendations
```

---

## Algorithm Details

### Fidget Detection
```typescript
// Detects sudden, small movements
function detectFidget(magnitude: number): boolean {
  const FIDGET_THRESHOLD = 1.5;
  return magnitude > FIDGET_THRESHOLD && magnitude < 5;
}
```

### Walking Detection
```typescript
// Detects rhythmic patterns
function detectWalking(history: number[]): boolean {
  // Check for moderate magnitude with variance (rhythmic pattern)
  const avgMagnitude = average(recentHistory);
  const variance = calculateVariance(recentHistory);

  return avgMagnitude > 3 && avgMagnitude < 15 && variance > 2;
}
```

### Focus Score
```typescript
function calculateFocusScore(fidgetCount: number, movementIntensity: number): number {
  const fidgetPenalty = min(fidgetCount * 0.5, 5); // Cap at -5
  const movementPenalty = movementIntensity > 10 ? 2 : 0;

  return max(0, min(10, 10 - fidgetPenalty - movementPenalty));
}
```

---

## Demo Script for Judges

**Setup:**
1. Open Wellness page on mobile device
2. Click "Enable Motion Tracking"
3. Grant permission

**Demo Flow:**

**Part 1: Baseline (At Rest)**
- Show phone on table
- Point out: "Focus score is 8/10 - I'm calm and focused"
- Show state indicator: "At Rest"

**Part 2: Simulate Distraction (Fidgeting)**
- Pick up phone 4-5 times
- Adjust, tap, move it around
- Point out:
  - "Fidget count increasing: 1... 2... 3..."
  - "Focus score dropping: 8 → 6 → 5"
  - "State changed to: Fidgeting"
  - "The AI now knows I'm distracted!"

**Part 3: Recovery**
- Place phone down
- Wait 20 seconds
- Point out:
  - "Fidget count decreasing as old movements expire"
  - "Focus score recovering: 5 → 7 → 8"
  - "Back to At Rest state"

**Part 4: AI Integration**
- Show how focus score feeds into AI insights
- Click "Get AI Insights"
- AI might say: "You've been fidgeting - consider a short break"

**Key Talking Points:**
- ✅ **Zero hardware required** - just your phone
- ✅ **100% real data** - no mocks or simulations
- ✅ **Privacy-friendly** - all processing happens locally
- ✅ **Actionable insights** - AI uses this to personalize recommendations
- ✅ **Novel approach** - nobody else is using phone accelerometer for focus tracking

---

## Troubleshooting

### Permission Denied
**iOS:**
- Go to Settings → Safari → Motion & Orientation Access
- Enable for your site

**Android:**
- Should work automatically
- If not, enable "Motion Sensors" in Chrome flags

### Not Detecting Movement
1. Check console for "🗺️ Directions Service" logs
2. Verify DeviceMotion events are firing
3. Try refreshing the page
4. Try different browser (Chrome/Safari work best)

### Focus Score Not Updating
- Make sure you granted permission
- Check that the card shows "Active" indicator
- Try moving the phone more significantly

---

## Technical Specs

**Supported Devices:**
- ✅ iPhone 6S and newer (iOS 13+)
- ✅ Most Android phones (Android 7+)
- ✅ Tablets with accelerometer

**Browsers:**
- ✅ Safari (iOS)
- ✅ Chrome (iOS/Android)
- ✅ Firefox (Android)
- ⚠️ Desktop browsers (limited - no motion sensor)

**Sampling Rate:**
- ~60 Hz on most devices
- Data processed in real-time
- History window: 60 seconds

---

## Why This Is Awesome

1. **Unique Innovation**: Most health apps need Apple Watch or Fitbit. We use what's already in your pocket.

2. **Real Science**: Movement/fidgeting is a validated proxy for attention and focus levels.

3. **Zero Cost**: No expensive hardware required.

4. **Privacy First**: All data stays on device until you choose to send to AI.

5. **Instant Feedback**: See your focus score update in real-time as you move.

6. **AI Ready**: Feeds into Aura's multi-modal AI for truly personalized insights.

---

## Success Criteria

✅ Permission granted successfully
✅ Motion state detected correctly
✅ Fidget count increases when phone moves
✅ Focus score decreases with fidgeting
✅ Focus score recovers when at rest
✅ Data automatically updates HealthInput
✅ AI receives motion data in recommendations request
