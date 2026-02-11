import { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { Brain, AlertTriangle, TrendingUp, Calendar } from 'lucide-react';
import type { BurnoutRisk, PerformanceForecast } from '../lib/types';

export function PredictiveInsights() {
  const [burnoutRisk, setBurnoutRisk] = useState<BurnoutRisk>({
    level: 'moderate',
    score: 45,
    factors: [
      'High stress levels for 3 consecutive days',
      'Sleep quality below average',
      'Increased meeting load this week',
    ],
    recommendations: [
      'Schedule a recovery day this weekend',
      'Reduce meetings by 20% next week',
      'Practice stress-reduction techniques',
    ],
  });

  const [forecast, setForecast] = useState<PerformanceForecast>({
    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    predictedProductivity: 78,
    confidence: 85,
    factors: [
      'Good sleep quality tonight (predicted)',
      'Low meeting load tomorrow',
      'Historically productive on this day of week',
    ],
  });

  const getBurnoutColor = (level: BurnoutRisk['level']) => {
    const colors = {
      low: 'text-green-400',
      moderate: 'text-yellow-400',
      high: 'text-orange-400',
      critical: 'text-red-400',
    };
    return colors[level];
  };

  const getBurnoutBg = (level: BurnoutRisk['level']) => {
    const colors = {
      low: 'from-green-500/10 to-emerald-500/10 border-green-500/20',
      moderate: 'from-yellow-500/10 to-orange-500/10 border-yellow-500/20',
      high: 'from-orange-500/10 to-red-500/10 border-orange-500/20',
      critical: 'from-red-500/10 to-pink-500/10 border-red-500/20',
    };
    return colors[level];
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Predictive Insights
        </h2>
        <Brain className="w-6 h-6 text-purple-400" />
      </div>

      {/* Burnout Risk */}
      <div className={`bg-gradient-to-r ${getBurnoutBg(burnoutRisk.level)} rounded-lg p-5 border mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className={`w-6 h-6 ${getBurnoutColor(burnoutRisk.level)}`} />
            <div>
              <h3 className="text-lg font-semibold text-white">Burnout Risk</h3>
              <p className={`text-sm font-medium capitalize ${getBurnoutColor(burnoutRisk.level)}`}>
                {burnoutRisk.level} Risk
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-3xl font-bold ${getBurnoutColor(burnoutRisk.level)}`}>
              {burnoutRisk.score}
            </p>
            <p className="text-xs text-white/60">Risk Score</p>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm font-semibold text-white/90 mb-2">Contributing Factors:</p>
          <div className="space-y-1">
            {burnoutRisk.factors.map((factor, index) => (
              <div key={index} className="flex items-start gap-2 text-sm text-white/70">
                <div className="w-1 h-1 rounded-full bg-white/50 mt-1.5" />
                <p>{factor}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white/90 mb-2">Recommendations:</p>
          <div className="space-y-1">
            {burnoutRisk.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start gap-2 text-sm text-white/70">
                <div className="w-1 h-1 rounded-full bg-white/50 mt-1.5" />
                <p>{rec}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Forecast */}
      <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg p-5 border border-blue-500/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-blue-400" />
            <div>
              <h3 className="text-lg font-semibold text-white">Tomorrow's Forecast</h3>
              <p className="text-sm text-white/60">
                {new Date(forecast.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-blue-400">{forecast.predictedProductivity}%</p>
            <p className="text-xs text-white/60">Predicted</p>
          </div>
        </div>

        {/* Confidence Meter */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-white/80">Forecast Confidence</span>
            <span className="text-sm font-semibold text-blue-400">{forecast.confidence}%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full"
              style={{ width: `${forecast.confidence}%` }}
            />
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white/90 mb-2">Based on:</p>
          <div className="space-y-1">
            {forecast.factors.map((factor, index) => (
              <div key={index} className="flex items-start gap-2 text-sm text-white/70">
                <TrendingUp className="w-3 h-3 mt-1 text-blue-400" />
                <p>{factor}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
