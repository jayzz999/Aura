import { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { Moon, Sun, TrendingUp, Clock, Brain } from 'lucide-react';
import type { SleepData, SleepRecommendation } from '../lib/types';

export function SleepOptimization() {
  const [sleepData, setSleepData] = useState<SleepData>({
    duration: 7.5,
    quality: 75,
    deepSleep: 2.5,
    remSleep: 1.8,
    interruptions: 2,
  });

  const [recommendation, setRecommendation] = useState<SleepRecommendation | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSleepRecommendations();
  }, []);

  const fetchSleepRecommendations = async () => {
    setLoading(true);
    try {
      // TODO: Connect to backend API
      // const response = await axios.get('http://127.0.0.1:8000/api/sleep/recommendation');

      // Mock data for now
      setTimeout(() => {
        setRecommendation({
          suggestedBedtime: '10:30 PM',
          suggestedWakeTime: '6:30 AM',
          reasoning: 'Based on your calendar, you have an important meeting at 9 AM. An 8-hour sleep window will optimize your cognitive performance.',
          sleepQualityPrediction: 82,
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Failed to fetch sleep recommendations:', error);
      setLoading(false);
    }
  };

  const getSleepQualityColor = (quality: number) => {
    if (quality >= 80) return 'text-green-400';
    if (quality >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Sleep Optimization
        </h2>
        <Moon className="w-6 h-6 text-purple-400" />
      </div>

      {/* Last Night's Sleep */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-white/90">Last Night's Sleep</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/5 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-white/60">Duration</span>
            </div>
            <p className="text-xl font-bold text-white">{sleepData.duration}h</p>
          </div>

          <div className="bg-white/5 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="text-sm text-white/60">Quality</span>
            </div>
            <p className={`text-xl font-bold ${getSleepQualityColor(sleepData.quality || 0)}`}>
              {sleepData.quality}%
            </p>
          </div>

          <div className="bg-white/5 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Brain className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-white/60">Deep Sleep</span>
            </div>
            <p className="text-xl font-bold text-white">{sleepData.deepSleep}h</p>
          </div>

          <div className="bg-white/5 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Moon className="w-4 h-4 text-indigo-400" />
              <span className="text-sm text-white/60">REM Sleep</span>
            </div>
            <p className="text-xl font-bold text-white">{sleepData.remSleep}h</p>
          </div>
        </div>
      </div>

      {/* Tonight's Recommendation */}
      {recommendation && (
        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg p-4 border border-purple-500/20">
          <h3 className="text-lg font-semibold mb-3 text-white/90">Tonight's Recommendation</h3>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-purple-500/20 rounded-lg p-3">
                <Moon className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-white/60">Bedtime</p>
                <p className="text-lg font-bold text-white">{recommendation.suggestedBedtime}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-yellow-500/20 rounded-lg p-3">
                <Sun className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-white/60">Wake Time</p>
                <p className="text-lg font-bold text-white">{recommendation.suggestedWakeTime}</p>
              </div>
            </div>
          </div>

          <div className="mb-3">
            <p className="text-sm text-white/80">{recommendation.reasoning}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-white/60">Predicted Sleep Quality:</span>
            <span className={`text-sm font-bold ${getSleepQualityColor(recommendation.sleepQualityPrediction)}`}>
              {recommendation.sleepQualityPrediction}%
            </span>
          </div>
        </div>
      )}

      {/* Sleep Hygiene Tips */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3 text-white/90">Sleep Hygiene Tips</h3>
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-sm text-white/70">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5" />
            <p>Avoid caffeine after 2 PM for better sleep quality</p>
          </div>
          <div className="flex items-start gap-2 text-sm text-white/70">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5" />
            <p>Reduce screen time 30 minutes before bedtime</p>
          </div>
          <div className="flex items-start gap-2 text-sm text-white/70">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5" />
            <p>Keep your bedroom cool (65-68°F / 18-20°C)</p>
          </div>
        </div>
      </div>

      {loading && (
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
          <div className="animate-pulse text-white/80">Analyzing sleep data...</div>
        </div>
      )}
    </GlassCard>
  );
}
