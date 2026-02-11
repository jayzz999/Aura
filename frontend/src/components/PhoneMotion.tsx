import { useEffect, useState, useRef } from 'react';
import { Activity, Smartphone, Brain, TrendingDown, TrendingUp, QrCode } from 'lucide-react';
import axios from 'axios';
import { QRCodeSVG } from 'qrcode.react';

const API_BASE = 'http://127.0.0.1:8000';
// Use ngrok HTTPS URL for Android motion sensor support
const PHONE_URL = 'https://todd-inflective-melony.ngrok-free.dev/phone';

type MotionState = 'at_rest' | 'fidgeting' | 'walking' | 'active';

type MotionData = {
  state: MotionState;
  focusScore: number; // 0-10, higher = better focus
  movementIntensity: number;
  fidgetCount: number;
  isActive: boolean;
};

export function PhoneMotion({ onMotionChange }: { onMotionChange?: (data: MotionData) => void }) {
  const [motionData, setMotionData] = useState<MotionData>({
    state: 'at_rest',
    focusScore: 8,
    movementIntensity: 0,
    fidgetCount: 0,
    isActive: false
  });

  const [isReceivingData, setIsReceivingData] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<number | null>(null);
  const pollingInterval = useRef<NodeJS.Timeout | null>(null);

  const startReceivingData = () => {
    console.log('🎯 Starting to receive motion data from phone');
    setIsReceivingData(true);
    setError(null);

    // Poll backend every 500ms for motion data
    pollingInterval.current = setInterval(async () => {
      try {
        const response = await axios.get(`${API_BASE}/api/motion/current`);
        const data = response.data;

        // Check if we got new data
        if (data.last_updated && data.last_updated !== lastUpdate) {
          setLastUpdate(data.last_updated);

          const newMotionData: MotionData = {
            state: data.state,
            focusScore: data.focusScore,
            movementIntensity: data.movementIntensity,
            fidgetCount: data.fidgetCount,
            isActive: data.isActive
          };

          setMotionData(newMotionData);

          // Call callback if provided
          if (onMotionChange) {
            onMotionChange(newMotionData);
          }

          console.log(`📱 Received from phone: ${data.state}, Focus: ${data.focusScore}`);
        }
      } catch (err) {
        console.error('❌ Failed to fetch motion data:', err);
      }
    }, 500);
  };

  const stopReceivingData = () => {
    console.log('🛑 Stopped receiving motion data');
    setIsReceivingData(false);
    if (pollingInterval.current) {
      clearInterval(pollingInterval.current);
      pollingInterval.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (pollingInterval.current) {
        clearInterval(pollingInterval.current);
      }
    };
  }, []);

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
    <div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-blue-400" />
          Phone as Wearable
        </h3>
        <p className="text-sm text-gray-400">Receiving live data from your phone</p>
      </div>

      {!isReceivingData && (
        <div className="text-center py-8">
          <Smartphone className="w-16 h-16 mx-auto mb-4 text-blue-400" />
          <p className="text-sm text-gray-300 mb-4">
            Connect your phone to track motion and focus in real-time
          </p>
          <button
            onClick={startReceivingData}
            type="button"
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer active:scale-95"
          >
            🔗 Start Receiving Data
          </button>

          {/* QR Code Section */}
          <div className="mt-6 p-6 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <QrCode className="w-5 h-5 text-purple-400" />
              <p className="text-sm text-white font-semibold">Scan with your phone</p>
            </div>
            <div className="bg-white p-4 rounded-lg inline-block">
              <QRCodeSVG value={PHONE_URL} size={180} />
            </div>
            <p className="text-xs text-gray-400 mt-3">
              or visit: <span className="text-purple-400 font-mono">{PHONE_URL}</span>
            </p>
          </div>

          <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg text-left">
            <p className="text-sm text-blue-300 font-semibold mb-2">📱 Setup Instructions:</p>
            <ol className="text-xs text-blue-200 space-y-2 list-decimal list-inside">
              <li>Scan the QR code above with your phone camera</li>
              <li>Click "Start Tracking" on your phone</li>
              <li>Grant motion permission when prompted</li>
              <li>Click "Start Receiving Data" above</li>
              <li>Move your phone to see live updates here!</li>
            </ol>
          </div>
        </div>
      )}

      {isReceivingData && (
        <div className="space-y-4">
          {/* Current State */}
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{getStateIcon()}</span>
                <div>
                  <p className="text-sm text-gray-400">Physical State</p>
                  <p className={`text-xl font-bold ${getStateColor()}`}>
                    {getStateLabel()}
                  </p>
                </div>
              </div>
              <Activity className={`w-8 h-8 ${motionData.isActive ? 'text-green-400 animate-pulse' : 'text-gray-400'}`} />
            </div>
          </div>

          {/* Focus Score */}
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Brain className="w-6 h-6 text-purple-400" />
                <div>
                  <p className="text-sm text-gray-400">Focus Score</p>
                  <p className={`text-3xl font-black ${getFocusColor(motionData.focusScore)}`}>
                    {motionData.focusScore.toFixed(1)}/10
                  </p>
                </div>
              </div>
              {motionData.focusScore >= 7 ? (
                <TrendingUp className="w-6 h-6 text-green-400" />
              ) : (
                <TrendingDown className="w-6 h-6 text-yellow-400" />
              )}
            </div>
            <div className="mt-2 h-2 bg-gray-700 rounded-full overflow-hidden">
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
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <p className="text-xs text-gray-400 mb-1">Fidget Count</p>
              <p className="text-xl font-bold text-white">{motionData.fidgetCount}</p>
              <p className="text-xs text-gray-500">Last 60s</p>
            </div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <p className="text-xs text-gray-400 mb-1">Movement</p>
              <p className="text-xl font-bold text-white">{motionData.movementIntensity}</p>
              <p className="text-xs text-gray-500">Intensity</p>
            </div>
          </div>

          {/* Connection Status */}
          <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <p className="text-xs text-green-300 font-semibold">
                  📡 Receiving live data from phone
                </p>
              </div>
              <button
                onClick={stopReceivingData}
                className="text-xs text-red-300 hover:text-red-200 underline"
              >
                Disconnect
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <p className="text-xs text-blue-300">
              💡 <strong>How it works:</strong> Your phone's accelerometer sends data to this MacBook in real-time.
              Less fidgeting = higher focus score. This data feeds into Aura's AI for personalized insights.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
