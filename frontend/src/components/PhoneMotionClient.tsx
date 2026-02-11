import { useEffect, useState, useRef } from 'react';
import { Activity, Smartphone, Brain } from 'lucide-react';
import axios from 'axios';

// Use the network IP for cross-device communication
const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

type MotionState = 'at_rest' | 'fidgeting' | 'walking' | 'active';

type MotionData = {
  state: MotionState;
  focusScore: number;
  movementIntensity: number;
  fidgetCount: number;
  isActive: boolean;
};

export function PhoneMotionClient() {
  const [motionData, setMotionData] = useState<MotionData>({
    state: 'at_rest',
    focusScore: 8,
    movementIntensity: 0,
    fidgetCount: 0,
    isActive: false
  });

  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sendingData, setSendingData] = useState(false);
  const [debugInfo, setDebugInfo] = useState<string[]>([]);
  const [showDebug, setShowDebug] = useState(false);
  const [motionEventCount, setMotionEventCount] = useState(0);
  const [isTestingMotion, setIsTestingMotion] = useState(false);

  // Motion tracking refs
  const accelerationHistory = useRef<number[]>([]);
  const fidgetTimestamps = useRef<number[]>([]);
  const lastSendTime = useRef<number>(Date.now());

  const addDebugLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] ${message}`;

    // Update state
    setDebugInfo(prev => {
      const newLogs = [logEntry, ...prev].slice(0, 20);
      console.log(`📝 State update:`, newLogs);
      return newLogs;
    });

    // Force console log
    console.log(`📝 ${message}`);

    // Also update DOM directly as fallback
    try {
      const debugContainer = document.querySelector('[data-debug-logs]');
      if (debugContainer) {
        const logElement = document.createElement('p');
        logElement.className = 'text-[10px] text-gray-300 font-mono';
        logElement.textContent = logEntry;
        debugContainer.insertBefore(logElement, debugContainer.firstChild);

        // Keep only latest 5
        while (debugContainer.children.length > 5) {
          debugContainer.removeChild(debugContainer.lastChild!);
        }
      }
    } catch (e) {
      console.error('Failed to update DOM directly:', e);
    }
  };

  const requestPermission = async () => {
    try {
      addDebugLog('🎯 Button clicked - Starting permission request');

      const userAgent = navigator.userAgent.toLowerCase();
      const isAndroid = /android/.test(userAgent);
      const isIOS = /iphone|ipad|ipod/.test(userAgent);

      console.log('🎯 Motion permission requested');
      console.log('📱 Device Info:', { isAndroid, isIOS, userAgent });
      addDebugLog(`📱 Device: ${isAndroid ? 'Android' : isIOS ? 'iOS' : 'Unknown'}`);

      // Check if DeviceMotionEvent exists using window object to avoid ReferenceError
      const hasDeviceMotion = 'DeviceMotionEvent' in window;
      const isSecureContext = window.isSecureContext;
      const protocol = window.location.protocol;

      console.log('🔍 DeviceMotionEvent available?', hasDeviceMotion);
      console.log('🔍 requestPermission function available?', hasDeviceMotion && typeof (window.DeviceMotionEvent as any)?.requestPermission === 'function');
      console.log('🔒 Secure context (HTTPS)?', isSecureContext);
      console.log('🌐 Protocol:', protocol);
      console.log('🌐 Current API endpoint:', API_BASE);

      addDebugLog(`API: ${API_BASE}`);
      addDebugLog(`Protocol: ${protocol}`);
      addDebugLog(`Secure: ${isSecureContext ? 'Yes' : 'No'}`);

      if (!hasDeviceMotion) {
        console.error('❌ DeviceMotionEvent not available');
        addDebugLog('❌ DeviceMotionEvent not available');
        setPermissionGranted(false);

        // Provide more helpful error message
        if (!isSecureContext && protocol === 'http:') {
          setError('⚠️ HTTPS Required: Modern browsers require HTTPS for motion sensors. Please use ngrok or access via https://');
        } else {
          setError('Motion sensors not available. Try: 1) Use Chrome browser 2) Enable motion sensors in chrome://flags 3) Check Settings → Site Settings → Motion');
        }
        return;
      }

      addDebugLog('✅ DeviceMotionEvent available');

      // iOS 13+ requires explicit permission
      if (typeof (window.DeviceMotionEvent as any).requestPermission === 'function') {
        addDebugLog('📱 iOS detected - requesting permission');
        console.log('📱 iOS 13+ detected - requesting permission...');

        try {
          const response = await (window.DeviceMotionEvent as any).requestPermission();
          console.log('📱 Permission response:', response);

          if (response === 'granted') {
            console.log('✅ Permission granted!');
            setPermissionGranted(true);
            setError(null);
            startMotionTracking();
          } else {
            console.log('❌ Permission denied by user');
            setPermissionGranted(false);
            setError(`Permission ${response}. To enable: Settings → Safari → Motion & Orientation Access → ON`);
          }
        } catch (permErr) {
          console.error('❌ Permission request failed:', permErr);
          setPermissionGranted(false);
          setError(`Permission request failed: ${permErr instanceof Error ? permErr.message : 'Unknown error'}. Try: Settings → Safari → Motion & Orientation Access → ON`);
        }
      } else {
        // Android or older iOS - permission not required, but we need to test if motion events work
        console.log('📱 Android/older browser detected - testing motion sensors...');
        addDebugLog('📱 Android detected - testing sensors');
        setIsTestingMotion(true);
        addDebugLog('⏳ Starting 2-second motion test...');

        // Test if motion events actually fire
        let motionDetected = false;
        let eventCount = 0;

        const testListener = (e: DeviceMotionEvent) => {
          eventCount++;
          console.log('✅ Motion event fired!', e.acceleration);
          addDebugLog(`✅ Motion event #${eventCount} detected!`);
          motionDetected = true;
        };

        window.addEventListener('devicemotion', testListener);
        addDebugLog('👂 Listening for motion events...');

        // Wait 2 seconds to see if motion events fire
        setTimeout(() => {
          window.removeEventListener('devicemotion', testListener);
          setIsTestingMotion(false);
          addDebugLog(`⏱️ Test complete. Events detected: ${eventCount}`);

          if (motionDetected) {
            console.log('✅ Motion sensors working!');
            addDebugLog(`✅ Motion sensors confirmed! (${eventCount} events)`);
            setPermissionGranted(true);
            setError(null);
            startMotionTracking();
          } else {
            console.warn('⚠️ No motion events detected. Trying anyway...');
            addDebugLog('⚠️ No events detected, starting anyway...');
            // Still grant permission and try - some devices are slow to start
            setPermissionGranted(true);
            setError(null);
            startMotionTracking();
          }
        }, 2000);
      }
    } catch (err) {
      console.error('❌ Error in permission flow:', err);
      setError(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
      setPermissionGranted(false);
    }
  };

  const calculateMovementMagnitude = (event: DeviceMotionEvent): number => {
    const accel = event.accelerationIncludingGravity;
    if (!accel || accel.x === null || accel.y === null || accel.z === null) return 0;
    return Math.sqrt(accel.x ** 2 + accel.y ** 2 + accel.z ** 2);
  };

  const detectFidget = (magnitude: number): boolean => {
    const FIDGET_THRESHOLD = 1.5;
    return magnitude > FIDGET_THRESHOLD && magnitude < 5;
  };

  const detectWalking = (history: number[]): boolean => {
    if (history.length < 10) return false;
    const recentHistory = history.slice(-20);
    const avgMagnitude = recentHistory.reduce((a, b) => a + b, 0) / recentHistory.length;
    const variance = recentHistory.reduce((sum, val) => sum + Math.pow(val - avgMagnitude, 2), 0) / recentHistory.length;
    return avgMagnitude > 3 && avgMagnitude < 15 && variance > 2;
  };

  const calculateFocusScore = (fidgetCount: number, movementIntensity: number): number => {
    const fidgetPenalty = Math.min(fidgetCount * 0.5, 5);
    const movementPenalty = movementIntensity > 10 ? 2 : 0;
    const baseScore = 10;
    const finalScore = Math.max(0, Math.min(10, baseScore - fidgetPenalty - movementPenalty));
    return Math.round(finalScore * 10) / 10;
  };

  const determineMotionState = (magnitude: number, isWalking: boolean, recentFidgets: number): MotionState => {
    if (magnitude < 0.5) return 'at_rest';
    if (isWalking) return 'walking';
    if (recentFidgets > 3) return 'fidgeting';
    if (magnitude > 5) return 'active';
    return 'at_rest';
  };

  const sendDataToBackend = async (data: MotionData) => {
    try {
      setSendingData(true);
      await axios.post(`${API_BASE}/api/motion/update`, data);
      console.log('✅ Motion data sent to backend');
    } catch (err) {
      console.error('❌ Failed to send motion data:', err);
    } finally {
      setSendingData(false);
    }
  };

  const startMotionTracking = () => {
    console.log('🚀 Starting motion tracking...');
    addDebugLog('Motion tracking started');

    const handleMotion = (event: DeviceMotionEvent) => {
      setMotionEventCount(prev => prev + 1);
      const magnitude = calculateMovementMagnitude(event);
      const now = Date.now();

      accelerationHistory.current.push(magnitude);
      if (accelerationHistory.current.length > 20) {
        accelerationHistory.current.shift();
      }

      if (detectFidget(magnitude)) {
        fidgetTimestamps.current.push(now);
      }

      fidgetTimestamps.current = fidgetTimestamps.current.filter(ts => now - ts < 60000);

      const isWalking = detectWalking(accelerationHistory.current);
      const recentFidgets = fidgetTimestamps.current.filter(ts => now - ts < 10000).length;
      const avgMagnitude = accelerationHistory.current.slice(-10).reduce((a, b) => a + b, 0) / Math.min(10, accelerationHistory.current.length);
      const focusScore = calculateFocusScore(recentFidgets, avgMagnitude);
      const state = determineMotionState(magnitude, isWalking, recentFidgets);

      const newMotionData: MotionData = {
        state,
        focusScore,
        movementIntensity: Math.round(avgMagnitude * 10) / 10,
        fidgetCount: fidgetTimestamps.current.length,
        isActive: true
      };

      setMotionData(newMotionData);

      // Send to backend every 500ms
      if (now - lastSendTime.current > 500) {
        sendDataToBackend(newMotionData);
        addDebugLog(`Data sent: ${state}, focus: ${focusScore}`);
        lastSendTime.current = now;
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    console.log('✅ Motion event listener attached');

    return () => {
      window.removeEventListener('devicemotion', handleMotion);
      console.log('🛑 Motion tracking stopped');
    };
  };

  useEffect(() => {
    if (permissionGranted === true) {
      const cleanup = startMotionTracking();
      return cleanup;
    }
  }, [permissionGranted]);

  const getStateIcon = () => {
    switch (motionData.state) {
      case 'at_rest': return '🧘';
      case 'fidgeting': return '🤔';
      case 'walking': return '🚶';
      case 'active': return '🏃';
      default: return '📱';
    }
  };

  const getStateLabel = () => {
    switch (motionData.state) {
      case 'at_rest': return 'At Rest';
      case 'fidgeting': return 'Fidgeting';
      case 'walking': return 'Walking';
      case 'active': return 'Active';
      default: return 'Unknown';
    }
  };

  const getStateColor = () => {
    switch (motionData.state) {
      case 'at_rest': return 'text-green-600';
      case 'fidgeting': return 'text-yellow-600';
      case 'walking': return 'text-blue-600';
      case 'active': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  const getFocusColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-md mx-auto">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-black text-white mb-2">📱 Phone Motion Tracker</h1>
          <p className="text-sm text-gray-300">Sending data to your MacBook in real-time</p>
          {sendingData && (
            <div className="mt-2 flex items-center justify-center gap-2 text-green-400 text-xs">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Syncing...
            </div>
          )}
        </div>

        {permissionGranted === null && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20">
            <Smartphone className="w-20 h-20 mx-auto mb-4 text-blue-400" />
            <p className="text-sm text-gray-300 mb-6">
              Enable motion tracking to detect your physical state and calculate focus levels
            </p>

            {isTestingMotion ? (
              <div className="space-y-4">
                <div className="w-full px-8 py-4 bg-yellow-500/20 border border-yellow-500/40 text-yellow-300 font-bold rounded-xl">
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
                    Testing Motion Sensors...
                  </div>
                </div>
                <p className="text-xs text-yellow-200">
                  Move your phone to help detect motion sensors
                </p>
              </div>
            ) : (
              <button
                onClick={() => {
                  try {
                    console.log('Button clicked!');
                    requestPermission();
                  } catch (e) {
                    console.error('Button click error:', e);
                    addDebugLog(`❌ Error: ${e}`);
                  }
                }}
                type="button"
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
              >
                🚀 Start Tracking
              </button>
            )}

            <div className="mt-4 text-xs text-gray-400">
              <p>Testing on Android? Motion events will start after 2 seconds.</p>
              <p className="mt-1">Current API: {API_BASE}</p>
            </div>

            {/* Always show debug panel on initial screen */}
            <div className="mt-6 bg-black/30 rounded-xl p-4 text-left">
              <p className="text-xs text-gray-400 mb-2">Debug Logs:</p>
              <div className="space-y-1 max-h-32 overflow-y-auto" data-debug-logs>
                {debugInfo.length === 0 ? (
                  <p className="text-xs text-gray-500">Click "Start Tracking" to begin...</p>
                ) : (
                  debugInfo.slice(0, 5).map((log, i) => (
                    <p key={i} className="text-[10px] text-gray-300 font-mono">{log}</p>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {permissionGranted === false && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-red-500/30">
            <div className="text-center mb-4">
              <p className="text-lg text-red-400 mb-2 font-bold">
                ❌ {error?.includes('not available') ? 'Desktop Browser Detected' : 'Motion Permission Denied'}
              </p>
              {error && (
                <div className="bg-red-500/20 border border-red-500/40 rounded-lg p-3 mt-3">
                  <p className="text-sm text-red-200">{error}</p>
                </div>
              )}
            </div>

            <div className="bg-blue-500/20 border border-blue-500/40 rounded-lg p-4 text-left">
              <p className="text-sm text-blue-200 font-bold mb-3">🔧 Quick Fix for iOS:</p>
              <ol className="text-xs text-blue-100 space-y-2 list-decimal list-inside">
                <li className="font-semibold">Open iPhone <strong>Settings</strong></li>
                <li>Scroll down to <strong>Safari</strong></li>
                <li>Tap <strong>Motion & Orientation Access</strong></li>
                <li>Toggle it <strong className="text-green-300">ON</strong> (make sure it's green)</li>
                <li>Come back here and refresh the page</li>
                <li>Click "🚀 Start Tracking" again</li>
              </ol>
            </div>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all"
            >
              🔄 Refresh Page
            </button>
          </div>
        )}

        {permissionGranted === true && (
          <div className="space-y-4">
            {/* Current State */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-5xl">{getStateIcon()}</span>
                  <div>
                    <p className="text-xs text-gray-400">Physical State</p>
                    <p className={`text-2xl font-bold ${getStateColor()}`}>
                      {getStateLabel()}
                    </p>
                  </div>
                </div>
                <Activity className={`w-10 h-10 ${motionData.isActive ? 'text-green-400 animate-pulse' : 'text-gray-400'}`} />
              </div>
            </div>

            {/* Focus Score */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <Brain className="w-8 h-8 text-purple-400" />
                <div>
                  <p className="text-xs text-gray-400">Focus Score</p>
                  <p className={`text-4xl font-black ${getFocusColor(motionData.focusScore)}`}>
                    {motionData.focusScore.toFixed(1)}/10
                  </p>
                </div>
              </div>
              <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    motionData.focusScore >= 8 ? 'bg-green-500' :
                    motionData.focusScore >= 5 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${(motionData.focusScore / 10) * 100}%` }}
                />
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                <p className="text-xs text-gray-400 mb-1">Fidget Count</p>
                <p className="text-3xl font-bold text-white">{motionData.fidgetCount}</p>
                <p className="text-xs text-gray-500">Last 60s</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                <p className="text-xs text-gray-400 mb-1">Movement</p>
                <p className="text-3xl font-bold text-white">{motionData.movementIntensity}</p>
                <p className="text-xs text-gray-500">Intensity</p>
              </div>
            </div>

            {/* Info */}
            <div className="bg-blue-500/20 backdrop-blur-lg rounded-xl p-4 border border-blue-500/30">
              <p className="text-xs text-blue-200">
                💡 <strong>Your MacBook is receiving this data!</strong> All motion updates are being sent to your desktop in real-time.
              </p>
            </div>

            {/* Debug Panel */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20">
              <button
                onClick={() => setShowDebug(!showDebug)}
                className="w-full p-4 text-left flex items-center justify-between"
              >
                <span className="text-sm font-semibold text-white">🐛 Debug Info</span>
                <span className="text-xs text-gray-400">
                  Events: {motionEventCount} | {showDebug ? '▼' : '▶'}
                </span>
              </button>
              {showDebug && (
                <div className="border-t border-white/20 p-4">
                  <div className="space-y-2 text-xs">
                    <div className="bg-black/30 rounded p-2">
                      <p className="text-gray-400">API Endpoint:</p>
                      <p className="text-white font-mono">{API_BASE}</p>
                    </div>
                    <div className="bg-black/30 rounded p-2">
                      <p className="text-gray-400">Motion Events Received:</p>
                      <p className="text-white font-mono">{motionEventCount}</p>
                    </div>
                    <div className="bg-black/30 rounded p-2 max-h-40 overflow-y-auto">
                      <p className="text-gray-400 mb-2">Recent Logs:</p>
                      {debugInfo.length === 0 ? (
                        <p className="text-gray-500">No logs yet</p>
                      ) : (
                        <div className="space-y-1">
                          {debugInfo.map((log, i) => (
                            <p key={i} className="text-gray-300 font-mono text-[10px]">{log}</p>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        console.log('Current State:', { motionData, API_BASE, motionEventCount });
                        addDebugLog('State logged to console');
                      }}
                      className="w-full bg-gray-700 hover:bg-gray-600 text-white rounded p-2"
                    >
                      Log State to Console
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
