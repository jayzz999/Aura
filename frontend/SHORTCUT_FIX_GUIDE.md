# 🔧 iOS Shortcut Fix Guide

## Problem Identified

Your iOS Shortcut is sending data, but there are two issues:

1. **Heart Rate is 0** - The shortcut isn't extracting the actual heart rate value
2. **Timestamp format** - Fixed in backend (now accepts both string and integer)

## What Your Shortcut is Currently Sending

```json
{
  "heart_rate_bpm": 0,  // ❌ Should be your actual heart rate (e.g., 72)
  "hrv_ms": 0,          // ❌ Should be your actual HRV (e.g., 45)
  "steps": 16,          // ✅ This is working!
  "blood_oxygen": 0,
  "sleep_hours": 0,
  "timestamp": 0,       // ✅ Now fixed in backend
  "active_energy": 0,
  "respiratory_rate": 0
}
```

## How to Fix Your iOS Shortcut

### Issue: Health Data Not Extracting Properly

The problem is that you're probably adding the **Health Sample** object directly instead of extracting the **Value**.

### Step-by-Step Fix

#### 1. Open Your "Sync to Aura" Shortcut
- Open Shortcuts app
- Find "Sync to Aura" shortcut
- Tap to edit

#### 2. Fix Heart Rate (First Action)

**Current (WRONG):**
```
Find Health Samples where Type = Heart Rate
```
↓ Goes directly to JSON body

**Correct:**
```
Find Health Samples where Type = Heart Rate
    ↓
Get Details of Health Samples
    - Get: Value
    - From: Find Health Samples
    ↓
Set Variable "HeartRate" to Details
```

**How to Fix:**
1. After "Find Health Samples (Heart Rate)", add a new action
2. Search for "Get Details of Health Sample"
3. Tap the action and select "Value" from the dropdown
4. Add "Set Variable" action
5. Name it "HeartRate"
6. Set to the Details value

#### 3. Fix HRV (Second Action)

Same process:
```
Find Health Samples where Type = Heart Rate Variability
    ↓
Get Details of Health Samples
    - Get: Value
    ↓
Set Variable "HRV" to Details
```

#### 4. Fix All Other Metrics

Repeat for each health metric:
- Steps
- Sleep
- Blood Oxygen
- Respiratory Rate
- Active Energy

**Template:**
```
Find Health Samples where Type = [METRIC]
    ↓
Get Details of Health Samples
    - Get: Value
    ↓
Set Variable "[MetricName]" to Details
```

#### 5. Update the JSON Body in "Get Contents of URL"

**OLD JSON (using placeholders):**
```json
{
  "heart_rate_bpm": [Heart Rate Value],
  "hrv_ms": [HRV Value],
  ...
}
```

**NEW JSON (using variables):**
```json
{
  "heart_rate_bpm": [HeartRate],
  "hrv_ms": [HRV],
  "steps": [Steps],
  "active_energy": [ActiveEnergy],
  "sleep_hours": [SleepHours],
  "respiratory_rate": [RespiratoryRate],
  "blood_oxygen": [BloodOxygen],
  "timestamp": 0
}
```

**To add variables in JSON:**
1. Tap in the value field (e.g., after `"heart_rate_bpm": `)
2. Tap the variable button (looks like a chip/tag icon)
3. Select the variable you created (e.g., "HeartRate")

#### 6. Alternative: Use Dictionary Action (Easier Method)

Instead of typing JSON manually, use the Dictionary action:

1. Delete the "Get Contents of URL" action
2. Add "Dictionary" action
3. Configure it like this:

**Dictionary:**
- Key: `heart_rate_bpm` → Value: [HeartRate variable]
- Key: `hrv_ms` → Value: [HRV variable]
- Key: `steps` → Value: [Steps variable]
- Key: `blood_oxygen` → Value: [BloodOxygen variable]
- Key: `sleep_hours` → Value: [SleepHours variable]
- Key: `respiratory_rate` → Value: [RespiratoryRate variable]
- Key: `active_energy` → Value: [ActiveEnergy variable]
- Key: `timestamp` → Value: 0

4. Add "Get Contents of URL" action
5. Set URL to: `http://YOUR_MAC_IP:8000/api/health/sync`
6. Set Method to: POST
7. Set Request Body to: JSON
8. In the JSON field, select the Dictionary you just created

## Example: Complete Fixed Shortcut Flow

```
1. Find Health Samples
   - Type: Heart Rate
   - Sort Order: Latest First
   - Limit: 1

2. Get Details of Health Sample
   - Get: Value

3. Set Variable "HeartRate"
   - Value: Details

4. Find Health Samples
   - Type: Heart Rate Variability
   - Sort Order: Latest First
   - Limit: 1

5. Get Details of Health Sample
   - Get: Value

6. Set Variable "HRV"
   - Value: Details

7. Find Health Samples
   - Type: Step Count
   - Sort Order: Latest First
   - Date: Today
   - Limit: 1

8. Get Details of Health Sample
   - Get: Value

9. Set Variable "Steps"
   - Value: Details

10. Dictionary
    - heart_rate_bpm: [HeartRate]
    - hrv_ms: [HRV]
    - steps: [Steps]
    - blood_oxygen: 0
    - sleep_hours: 0
    - respiratory_rate: 0
    - active_energy: 0
    - timestamp: 0

11. Get Contents of URL
    - URL: http://YOUR_MAC_IP:8000/api/health/sync
    - Method: POST
    - Request Body: JSON
    - JSON: [Dictionary]

12. Show Notification
    - Title: "✅ Health Data Synced"
    - Body: "Heart Rate: [HeartRate] BPM"
```

## Testing Your Fixed Shortcut

1. Save the shortcut
2. Run it manually
3. Check the notification - it should show your actual heart rate
4. Open Aura app → Wellness section
5. Your real health data should appear!

## Common Mistakes to Avoid

❌ **Don't use:** "Health Sample" object directly
✅ **Do use:** "Get Details → Value" to extract the number

❌ **Don't use:** Text placeholders like `[Heart Rate Value]`
✅ **Do use:** Variables created with "Set Variable"

❌ **Don't forget:** To grant Health permissions for each metric

## Need Help?

If you're still stuck, take a screenshot of your shortcut actions and share it. The shortcut flow should clearly show:
1. Find Health Samples
2. Get Details of Health Sample (Value)
3. Set Variable
4. Dictionary with those variables
5. Get Contents of URL (POST request)

## Verification

After fixing, you should see in the backend logs:
```
DEBUG: Parsed JSON: {
  "heart_rate_bpm": 72,  // ✅ Your actual heart rate
  "hrv_ms": 45,          // ✅ Your actual HRV
  "steps": 5000,
  ...
}
```

Not this:
```
DEBUG: Parsed JSON: {
  "heart_rate_bpm": 0,  // ❌ Still wrong
  ...
}
```
