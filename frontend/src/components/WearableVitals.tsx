import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Heart, Activity, Moon, Footprints, Wind, Droplets, RefreshCw } from 'lucide-react';

type WearableData = {
  heart_rate_bpm: number;
  hrv_ms: number;
  status: string;
  steps: number;
  active_energy: number;
  sleep_hours: number;
  respiratory_rate: number;
  blood_oxygen: number;
  last_updated: string | null;
  is_mock?: boolean;
};

export function WearableVitals() {
  const [data, setData] = useState<WearableData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdateTime, setLastUpdateTime] = useState<string>('');
  const pollingInterval = useRef<NodeJS.Timeout | null>(null);
  const previousData = useRef<WearableData | null>(null);

  const fetchVitals = async (isManualRefresh = false) => {
    if (isManualRefresh) {
      setIsRefreshing(true);
    } else if (loading === false) {
      // Silent background refresh, don't show loading state
    }

    try {
      const response = await axios.get('http://127.0.0.1:8000/api/wearable/vitals');
      const newData = response.data;

      // Check if data actually changed
      const dataChanged = !previousData.current ||
        previousData.current.heart_rate_bpm !== newData.heart_rate_bpm ||
        previousData.current.hrv_ms !== newData.hrv_ms ||
        previousData.current.steps !== newData.steps;

      if (dataChanged && !newData.is_mock) {
        console.log('📊 New health data received from Apple Watch!');
        setLastUpdateTime(new Date().toLocaleTimeString());
      }

      previousData.current = newData;
      setData(newData);
      setError(null);
    } catch (err) {
      console.error('Error fetching wearable vitals:', err);
      setError('Failed to fetch wearable data. Make sure backend is running on port 8000.');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchVitals();

    // Poll for updates every 3 seconds
    pollingInterval.current = setInterval(() => {
      fetchVitals();
    }, 3000);

    // Cleanup on unmount
    return () => {
      if (pollingInterval.current) {
        clearInterval(pollingInterval.current);
      }
    };
  }, []);

  const getHeartRateColor = (bpm: number) => {
    if (bpm < 60) return 'text-blue-600';
    if (bpm <= 100) return 'text-green-600';
    return 'text-red-600';
  };

  const getHrvColor = (hrv: number) => {
    if (hrv >= 50) return 'text-green-600';
    if (hrv >= 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) {
    return (
      <div>
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">Wearable Vitals</h3>
          <p className="text-sm text-gray-400">Loading biometric data...</p>
        </div>
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div>
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">Wearable Vitals</h3>
          <p className="text-sm text-gray-400">Biometric monitoring</p>
        </div>
        <p className="text-sm text-red-600 text-center py-4">
          {error || 'No data available'}
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
              <span className="bg-gradient-to-r from-red-400 to-pink-400 w-2 h-8 rounded-full"></span>
              Apple Health Data
            </h3>
            <p className="text-sm text-gray-400 font-light">
              Real-time biometric monitoring from Apple Watch
              {data.last_updated && !data.is_mock && <span className="ml-2 text-green-400">• Live Synced</span>}
              {data.is_mock && <span className="ml-2 text-yellow-400">• Demo Data</span>}
            </p>
          </div>
          <button
            onClick={() => fetchVitals(true)}
            disabled={isRefreshing}
            className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all duration-300 disabled:opacity-50"
            title="Refresh health data"
          >
            <RefreshCw className={`w-5 h-5 text-blue-400 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Primary Metrics */}
      <div className="space-y-4 mb-6">
        <div className="group relative p-5 border border-white/10 rounded-xl bg-gradient-to-br from-white/5 to-transparent hover:from-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative z-10 flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/20 rounded-lg">
                <Heart className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg mb-1">Heart Rate</h4>
                <p className="text-sm text-gray-400 font-light">Beats per minute</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-4xl font-black ${getHeartRateColor(data.heart_rate_bpm)} drop-shadow-lg`}>
                {data.heart_rate_bpm}
              </p>
              <p className="text-xs text-gray-400 font-semibold mt-1">BPM</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500/0 via-red-500/50 to-red-500/0" />
        </div>

        <div className="group relative p-5 border border-white/10 rounded-xl bg-gradient-to-br from-white/5 to-transparent hover:from-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative z-10 flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <Activity className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg mb-1">Heart Rate Variability</h4>
                <p className="text-sm text-gray-400 font-light">Recovery metric</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-4xl font-black ${getHrvColor(data.hrv_ms)} drop-shadow-lg`}>
                {data.hrv_ms}
              </p>
              <p className="text-xs text-gray-400 font-semibold mt-1">ms</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500/0 via-green-500/50 to-green-500/0" />
        </div>
      </div>

      {/* Secondary Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        {data.steps > 0 && (
          <div className="p-4 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <Footprints className="w-4 h-4 text-blue-400" />
              <p className="text-sm text-gray-400">Steps</p>
            </div>
            <p className="text-2xl font-bold text-white">{data.steps.toLocaleString()}</p>
          </div>
        )}

        {data.sleep_hours > 0 && (
          <div className="p-4 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <Moon className="w-4 h-4 text-purple-400" />
              <p className="text-sm text-gray-400">Sleep</p>
            </div>
            <p className="text-2xl font-bold text-white">{data.sleep_hours.toFixed(1)}h</p>
          </div>
        )}

        {data.respiratory_rate > 0 && (
          <div className="p-4 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <Wind className="w-4 h-4 text-cyan-400" />
              <p className="text-sm text-gray-400">Respiratory</p>
            </div>
            <p className="text-2xl font-bold text-white">{data.respiratory_rate} BrPM</p>
          </div>
        )}

        {data.blood_oxygen > 0 && (
          <div className="p-4 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <Droplets className="w-4 h-4 text-pink-400" />
              <p className="text-sm text-gray-400">Blood O2</p>
            </div>
            <p className="text-2xl font-bold text-white">{data.blood_oxygen}%</p>
          </div>
        )}

        {data.active_energy > 0 && (
          <div className="p-4 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-all col-span-2">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-orange-400" />
              <p className="text-sm text-gray-400">Active Energy</p>
            </div>
            <p className="text-2xl font-bold text-white">{data.active_energy} cal</p>
          </div>
        )}
      </div>

      {/* Sync Status */}
      {data.is_mock && (
        <div className="mt-6 p-4 border border-yellow-500/30 rounded-xl bg-yellow-500/10">
          <div className="text-center">
            <p className="text-sm text-yellow-300 font-semibold mb-2">
              📱 No Live Data Yet
            </p>
            <p className="text-xs text-yellow-200">
              Run the "Sync to Aura" shortcut on your iPhone to see live Apple Watch data.
            </p>
            <p className="text-xs text-yellow-200 mt-1">
              Polling for updates every 3 seconds...
            </p>
          </div>
        </div>
      )}
      {!data.is_mock && data.last_updated && (
        <div className="mt-6 p-4 border border-green-500/30 rounded-xl bg-green-500/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <p className="text-sm text-green-300 font-semibold">
                ✓ Connected to Apple Watch
              </p>
            </div>
            <p className="text-xs text-green-200">
              Last synced: {new Date(parseInt(data.last_updated) * 1000).toLocaleTimeString()}
            </p>
          </div>
          {lastUpdateTime && (
            <p className="text-xs text-green-200 mt-2 text-center">
              Last update received at {lastUpdateTime}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
