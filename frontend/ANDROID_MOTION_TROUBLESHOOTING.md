# 🐛 Android Motion Sensor Troubleshooting Guide

## Quick Setup Steps

### ⚠️ IMPORTANT: HTTPS is REQUIRED for Android Motion Sensors

Modern Android browsers (Chrome, Edge, etc.) **require HTTPS** to access motion sensors. You have two options:

#### **Option A: Use ngrok (Recommended - Easy HTTPS)**

```bash
# 1. Install ngrok (if not already installed)
brew install ngrok

# 2. Create HTTPS tunnel to your Vite frontend
ngrok http 5174

# You'll get output like:
# Forwarding https://abc123.ngrok.io -> http://localhost:5174

# 3. On your Android phone, visit:
# https://abc123.ngrok.io/phone
```

#### **Option B: Try HTTP with Chrome Flags (May Not Work)**

Some older Android versions or specific Chrome flags might allow HTTP:

```bash
# 1. Find your local IP address
ifconfig | grep "inet " | grep -v 127.0.0.1
# Example output: inet 192.168.1.100

# 2. Add to .env file:
echo "VITE_API_URL=http://192.168.1.100:8000" >> .env

# 3. Restart frontend
npm run dev -- --host --port 5174

# 4. On Android, enable motion sensors in Chrome:
# chrome://flags/#enable-generic-sensor-extra-classes → Enabled

# 5. Access: http://192.168.1.100:5174/phone
```

### 3. **Click "Start Tracking" and Check Debug Info**

After clicking "🚀 Start Tracking", the debug panel will show:
- **API Endpoint** - Should show your computer's IP, not 127.0.0.1
- **Motion Events Received** - Should increase when you move the phone
- **Recent Logs** - Shows data being sent

---

## Common Android Issues

### ❌ **Issue 1: Motion Events = 0**

**Problem:** Motion sensor not working
**Symptoms:** Debug panel shows "Events: 0" even after moving phone

**Fixes:**
1. **Check browser** - Use Chrome (Firefox/Samsung Internet may have issues)
2. **Enable motion sensors:**
   - Chrome: `chrome://flags/#enable-generic-sensor-extra-classes` → Enabled
   - Or try: Settings → Site settings → Motion sensors → Allow
3. **Check HTTPS** - Some browsers require HTTPS for motion sensors
   - If needed, use `ngrok` or similar to create HTTPS tunnel

### ❌ **Issue 2: "Failed to send motion data"**

**Problem:** Backend not reachable
**Symptoms:** Debug logs show "Failed to send motion data"

**Fixes:**
1. **Check backend is running:**
   ```bash
   curl http://YOUR_IP:8000/api/motion/current
   # Should return JSON data
   ```

2. **Check CORS settings** - Backend must allow requests from phone IP

3. **Check firewall** - Make sure port 8000 is open:
   ```bash
   # On Mac:
   sudo lsof -i :8000
   ```

4. **Both devices on same WiFi** - Phone and computer must be on same network

### ❌ **Issue 3: Permission Denied**

**Problem:** Browser blocked motion sensors

**Fixes:**
1. **Clear site data:**
   - Chrome → Settings → Site settings → Storage → Clear

2. **Enable motion:**
   - Chrome → Settings → Site settings → Motion sensors → Allow

3. **Use HTTPS** - Some Android versions require secure context

---

## Testing Checklist

- [ ] Backend running on port 8000
- [ ] Frontend running with `--host` flag
- [ ] Both devices on same WiFi network
- [ ] `.env` has correct `VITE_API_URL`
- [ ] Phone can ping computer IP
- [ ] Browser is Chrome (not Firefox/Samsung Internet)
- [ ] Motion sensors allowed in browser settings
- [ ] Debug panel shows Events > 0
- [ ] Debug logs show "Data sent" messages

---

## Debug Commands

### On your phone browser console:
```javascript
// Test if DeviceMotion is available
console.log('DeviceMotionEvent:', typeof DeviceMotionEvent);

// Test motion event
window.addEventListener('devicemotion', (e) => {
  console.log('Motion!', e.acceleration);
});

// Test backend connection
fetch('http://YOUR_IP:8000/api/motion/current')
  .then(r => r.json())
  .then(d => console.log('Backend OK:', d))
  .catch(e => console.error('Backend Error:', e));
```

### On your computer:
```bash
# Check if backend is accessible from network
curl http://$(ipconfig getifaddr en0):8000/api/motion/current

# Monitor backend logs
# (Watch for incoming POST requests from phone)
```

---

## Alternative: Use ngrok for HTTPS

If Android still doesn't work, create an HTTPS tunnel:

```bash
# Install ngrok
brew install ngrok

# Create tunnel to backend
ngrok http 8000

# You'll get: https://abc123.ngrok.io

# Update .env:
VITE_API_URL=https://abc123.ngrok.io

# Restart frontend
npm run dev -- --host --port 5174
```

Then access phone page via:
```
http://YOUR_IP:5174/phone
```

The phone will send data to the ngrok HTTPS URL.

---

## Still Not Working?

1. **Open debug panel** on `/phone` page
2. **Take a screenshot** showing:
   - API Endpoint value
   - Motion Events count (after moving phone)
   - Recent logs
3. **Check browser console** for errors (Chrome DevTools)
4. **Test with different browser** - try Firefox or Samsung Internet

---

## Success Indicators ✅

When it's working, you should see:

1. **On Phone:**
   - Debug panel shows Events increasing (10+/sec)
   - Recent logs show "Data sent" messages
   - Physical state changes when you move phone
   - Focus score updates

2. **On MacBook:**
   - PhoneMotion component shows "📡 Receiving live data"
   - Motion state matches phone
   - Focus score updates in real-time

3. **In Backend Logs:**
   - POST requests to `/api/motion/update` every 500ms
   - No CORS errors
   - No 404/500 errors
