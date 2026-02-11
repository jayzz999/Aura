import { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { Sun, Cloud, Calendar, TrendingUp, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import type { MorningBriefing as MorningBriefingType } from '../lib/types';

export function MorningBriefing() {
  const [briefing, setBriefing] = useState<MorningBriefingType | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    fetchBriefing();
  }, []);

  const fetchBriefing = async () => {
    setLoading(true);
    // TODO: Replace with actual API call
    setTimeout(() => {
      setBriefing({
        greeting: 'Good morning! ☀️',
        weatherSummary: 'Sunny and 72°F today, perfect weather for a walking meeting!',
        calendarSummary: 'You have 4 meetings scheduled. First one at 10:00 AM.',
        topPriorities: [
          'Complete Q4 Report (High Priority)',
          'Review design mockups',
          'Team standup at 10 AM',
        ],
        wellnessTips: [
          'You slept well last night! Your focus should be high today.',
          'Try to take a 10-minute walk between meetings.',
          'Stay hydrated - aim for 2L of water today.',
        ],
        estimatedProductivity: 85,
      });
      setLoading(false);
    }, 1000);
  };

  const playAudioBriefing = () => {
    if (!briefing) return;

    const speech = new SpeechSynthesisUtterance();
    const fullBriefing = `
      ${briefing.greeting}
      ${briefing.weatherSummary}
      ${briefing.calendarSummary}
      Your top priorities for today are: ${briefing.topPriorities.join(', ')}.
      ${briefing.wellnessTips.join(' ')}
      Your estimated productivity today is ${briefing.estimatedProductivity} percent.
    `;

    speech.text = fullBriefing;
    speech.rate = 0.9;
    speech.pitch = 1.0;

    speech.onstart = () => setIsPlaying(true);
    speech.onend = () => setIsPlaying(false);

    window.speechSynthesis.speak(speech);
  };

  const stopAudio = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
  };

  if (loading) {
    return (
      <GlassCard className="p-6">
        <div className="animate-pulse text-white/80">Preparing your morning briefing...</div>
      </GlassCard>
    );
  }

  if (!briefing) return null;

  const getProductivityColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
          {briefing.greeting}
        </h2>
        <Sun className="w-8 h-8 text-yellow-400" />
      </div>

      {/* Audio Playback */}
      <div className="mb-6">
        <Button
          onClick={isPlaying ? stopAudio : playAudioBriefing}
          className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
        >
          {isPlaying ? 'Stop Audio Briefing' : '🔊 Play Audio Briefing'}
        </Button>
      </div>

      {/* Weather Summary */}
      <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg p-4 border border-blue-500/20 mb-4">
        <div className="flex items-center gap-3">
          <Cloud className="w-6 h-6 text-blue-400" />
          <p className="text-white/90">{briefing.weatherSummary}</p>
        </div>
      </div>

      {/* Calendar Summary */}
      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg p-4 border border-purple-500/20 mb-4">
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-purple-400" />
          <p className="text-white/90">{briefing.calendarSummary}</p>
        </div>
      </div>

      {/* Top Priorities */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-3 text-white/90 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-orange-400" />
          Top Priorities
        </h3>
        <div className="space-y-2">
          {briefing.topPriorities.map((priority, index) => (
            <div key={index} className="bg-white/5 rounded-lg p-3 flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm">
                {index + 1}
              </div>
              <p className="text-white/90">{priority}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Wellness Tips */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-3 text-white/90 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-400" />
          Wellness Tips
        </h3>
        <div className="space-y-2">
          {briefing.wellnessTips.map((tip, index) => (
            <div key={index} className="flex items-start gap-2 text-sm text-white/70">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5" />
              <p>{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Estimated Productivity */}
      <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg p-4 border border-green-500/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/60 mb-1">Estimated Productivity</p>
            <p className={`text-3xl font-bold ${getProductivityColor(briefing.estimatedProductivity)}`}>
              {briefing.estimatedProductivity}%
            </p>
          </div>
          <div className="w-24 h-24">
            <svg className="transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#10b981"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - briefing.estimatedProductivity / 100)}`}
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
