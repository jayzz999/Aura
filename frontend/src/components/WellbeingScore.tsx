import { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { Heart, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { WellbeingScore as WellbeingScoreType, WellbeingStreak } from '../lib/types';

export function WellbeingScore() {
  const [score, setScore] = useState<WellbeingScoreType>({
    overall: 78,
    breakdown: {
      sleep: 75,
      stress: 65,
      focus: 85,
      movement: 70,
      mindfulness: 80,
      nutrition: 82,
    },
    trend: 'improving',
    lastUpdated: new Date().toISOString(),
  });

  const [streak, setStreak] = useState<WellbeingStreak>({
    current: 7,
    longest: 14,
  });

  const getScoreColor = (value: number) => {
    if (value >= 80) return 'text-green-400';
    if (value >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreGradient = (value: number) => {
    if (value >= 80) return 'from-green-500 to-emerald-500';
    if (value >= 60) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  const getTrendIcon = () => {
    switch (score.trend) {
      case 'improving':
        return <TrendingUp className="w-5 h-5 text-green-400" />;
      case 'declining':
        return <TrendingDown className="w-5 h-5 text-red-400" />;
      default:
        return <Minus className="w-5 h-5 text-yellow-400" />;
    }
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Digital Wellbeing
        </h2>
        <Heart className="w-6 h-6 text-pink-400" />
      </div>

      {/* Overall Score */}
      <div className="text-center mb-8">
        <div className="relative inline-block">
          {/* Circular Progress */}
          <svg className="w-48 h-48 transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="url(#wellbeingGradient)"
              strokeWidth="12"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 88}`}
              strokeDashoffset={`${2 * Math.PI * 88 * (1 - score.overall / 100)}`}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="wellbeingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Score Display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-5xl font-bold text-white">{score.overall}</p>
            <p className="text-sm text-white/60">Wellbeing Score</p>
          </div>
        </div>

        {/* Trend */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {getTrendIcon()}
          <span className="text-sm text-white/80 capitalize">{score.trend}</span>
        </div>
      </div>

      {/* Breakdown */}
      <div className="space-y-3 mb-6">
        {Object.entries(score.breakdown).map(([category, value]) => (
          <div key={category}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-white/80 capitalize">{category}</span>
              <span className={`text-sm font-semibold ${getScoreColor(value)}`}>{value}</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div
                className={`bg-gradient-to-r ${getScoreGradient(value)} h-2 rounded-full transition-all duration-500`}
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Streak */}
      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg p-4 border border-purple-500/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/60">Current Streak</p>
            <p className="text-2xl font-bold text-white">{streak.current} days</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-white/60">Longest Streak</p>
            <p className="text-2xl font-bold text-purple-400">{streak.longest} days</p>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3 text-white/90">Key Insights</h3>
        <div className="space-y-2">
          {score.breakdown.stress < 60 && (
            <div className="flex items-start gap-2 text-sm text-white/70">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5" />
              <p>Your stress levels are elevated. Consider taking breaks and practicing mindfulness.</p>
            </div>
          )}
          {score.breakdown.focus >= 80 && (
            <div className="flex items-start gap-2 text-sm text-white/70">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5" />
              <p>Excellent focus today! You're in the zone.</p>
            </div>
          )}
          {score.breakdown.sleep < 70 && (
            <div className="flex items-start gap-2 text-sm text-white/70">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5" />
              <p>Sleep quality could be better. Try going to bed 30 minutes earlier tonight.</p>
            </div>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
