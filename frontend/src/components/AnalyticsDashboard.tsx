import { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { BarChart3, TrendingUp, Calendar, Award } from 'lucide-react';
import type { WeeklyAnalytics, DailyAnalytics } from '../lib/types';

export function AnalyticsDashboard() {
  const [weeklyData, setWeeklyData] = useState<WeeklyAnalytics | null>(null);
  const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockDailyData: DailyAnalytics[] = Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      avgStress: Math.floor(Math.random() * 40) + 40,
      avgFocus: Math.floor(Math.random() * 40) + 50,
      avgEnergy: Math.floor(Math.random() * 40) + 40,
      sleepQuality: Math.floor(Math.random() * 30) + 60,
      steps: Math.floor(Math.random() * 5000) + 5000,
      tasksCompleted: Math.floor(Math.random() * 10) + 3,
      focusMinutes: Math.floor(Math.random() * 120) + 60,
      wellbeingScore: Math.floor(Math.random() * 30) + 60,
    }));

    const mockWeeklyData: WeeklyAnalytics = {
      startDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0],
      dailyData: mockDailyData,
      insights: [
        'Your focus peaks on Wednesday afternoons',
        'You sleep best when you exercise in the morning',
        'Stress levels correlate with meeting-heavy days',
      ],
      topProductiveDay: 'Wednesday',
      avgWellbeingScore: 72,
    };

    setWeeklyData(mockWeeklyData);
  }, [timeRange]);

  const getBarHeight = (value: number, max: number = 100) => {
    return `${(value / max) * 100}%`;
  };

  const getDayName = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' });
  };

  if (!weeklyData) {
    return (
      <GlassCard className="p-6">
        <div className="animate-pulse">Loading analytics...</div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Analytics & Insights
        </h2>
        <BarChart3 className="w-6 h-6 text-blue-400" />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-white/60">Avg Score</span>
          </div>
          <p className="text-2xl font-bold text-white">{weeklyData.avgWellbeingScore}</p>
          <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" />
            +5 vs last week
          </p>
        </div>

        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-white/60">Best Day</span>
          </div>
          <p className="text-xl font-bold text-white">{weeklyData.topProductiveDay}</p>
        </div>

        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-white/60">Avg Focus</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {Math.floor(weeklyData.dailyData.reduce((acc, d) => acc + d.avgFocus, 0) / weeklyData.dailyData.length)}
          </p>
        </div>

        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-white/60">Total Steps</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {(weeklyData.dailyData.reduce((acc, d) => acc + d.steps, 0) / 1000).toFixed(1)}k
          </p>
        </div>
      </div>

      {/* Wellbeing Score Chart */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4 text-white/90">Weekly Wellbeing Trend</h3>
        <div className="flex items-end justify-between h-48 gap-2">
          {weeklyData.dailyData.map((day) => (
            <div key={day.date} className="flex flex-col items-center flex-1">
              <div className="w-full bg-white/10 rounded-t-lg relative" style={{ height: '192px' }}>
                <div
                  className="absolute bottom-0 w-full bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg transition-all duration-500 hover:from-blue-400 hover:to-purple-400"
                  style={{ height: getBarHeight(day.wellbeingScore) }}
                >
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-white">
                    {day.wellbeingScore}
                  </div>
                </div>
              </div>
              <p className="text-xs text-white/60 mt-2">{getDayName(day.date)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-lg p-4 border border-purple-500/20">
        <h3 className="text-lg font-semibold mb-3 text-white/90 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-purple-400" />
          Key Insights
        </h3>
        <div className="space-y-2">
          {weeklyData.insights.map((insight, index) => (
            <div key={index} className="flex items-start gap-2 text-sm text-white/70">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5" />
              <p>{insight}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Correlation Matrix */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3 text-white/90">What Affects Your Wellbeing</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/5 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-white/80">Sleep Quality</span>
              <span className="text-sm font-semibold text-green-400">+18%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }} />
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-white/80">Exercise</span>
              <span className="text-sm font-semibold text-green-400">+12%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }} />
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-white/80">High Stress</span>
              <span className="text-sm font-semibold text-red-400">-15%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="bg-red-500 h-2 rounded-full" style={{ width: '70%' }} />
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-white/80">Meetings</span>
              <span className="text-sm font-semibold text-red-400">-8%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="bg-red-500 h-2 rounded-full" style={{ width: '40%' }} />
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
