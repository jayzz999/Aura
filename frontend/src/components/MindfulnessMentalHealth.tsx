import { useState } from 'react';
import { GlassCard } from './GlassCard';
import { Brain, Heart, Play, Pause, Smile } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import type { MoodEntry, MeditationSession, GratitudeEntry } from '../lib/types';

export function MindfulnessMentalHealth() {
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [showMoodInput, setShowMoodInput] = useState(false);
  const [newMood, setNewMood] = useState<{ mood: string; note: string }>({ mood: 'neutral', note: '' });

  const [meditating, setMeditating] = useState(false);
  const [meditationTime, setMeditationTime] = useState(0);
  const [meditationType, setMeditationType] = useState<'breathing' | 'guided' | 'mindfulness' | 'body_scan'>('breathing');

  const [showGratitude, setShowGratitude] = useState(false);
  const [gratitudeEntries, setGratitudeEntries] = useState<string[]>(['', '', '']);

  const logMood = () => {
    const entry: MoodEntry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      mood: newMood.mood as MoodEntry['mood'],
      emotions: [],
      note: newMood.note,
    };

    setMoodEntries((prev) => [...prev, entry]);
    setNewMood({ mood: 'neutral', note: '' });
    setShowMoodInput(false);
  };

  const startMeditation = () => {
    setMeditating(true);
    const interval = setInterval(() => {
      setMeditationTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  };

  const stopMeditation = () => {
    const session: MeditationSession = {
      id: Date.now(),
      duration: Math.floor(meditationTime / 60),
      type: meditationType,
      timestamp: new Date().toISOString(),
      completed: true,
    };

    // TODO: Save to backend
    console.log('Meditation session completed:', session);

    setMeditating(false);
    setMeditationTime(0);
  };

  const saveGratitude = () => {
    const entry: GratitudeEntry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      entries: gratitudeEntries.filter((e) => e.trim() !== ''),
    };

    // TODO: Save to backend
    console.log('Gratitude entry saved:', entry);
    setGratitudeEntries(['', '', '']);
    setShowGratitude(false);
  };

  const getMoodEmoji = (mood: string) => {
    const emojis: Record<string, string> = {
      very_bad: '😢',
      bad: '😕',
      neutral: '😐',
      good: '🙂',
      excellent: '😄',
    };
    return emojis[mood] || '😐';
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Mental Wellbeing
        </h2>
        <Brain className="w-6 h-6 text-purple-400" />
      </div>

      {/* Mood Check-in */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Smile className="w-5 h-5 text-yellow-400" />
            <h3 className="text-lg font-semibold text-white">Mood Check-in</h3>
          </div>
          <Button
            onClick={() => setShowMoodInput(!showMoodInput)}
            size="sm"
            className="bg-white/10 hover:bg-white/20"
          >
            Log Mood
          </Button>
        </div>

        {showMoodInput && (
          <div className="bg-white/5 rounded-lg p-4 space-y-3 mb-3">
            <Select value={newMood.mood} onValueChange={(value) => setNewMood({ ...newMood, mood: value })}>
              <SelectTrigger className="bg-white/10 border-white/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="excellent">😄 Excellent</SelectItem>
                <SelectItem value="good">🙂 Good</SelectItem>
                <SelectItem value="neutral">😐 Neutral</SelectItem>
                <SelectItem value="bad">😕 Bad</SelectItem>
                <SelectItem value="very_bad">😢 Very Bad</SelectItem>
              </SelectContent>
            </Select>

            <Textarea
              placeholder="How are you feeling? (optional)"
              value={newMood.note}
              onChange={(e) => setNewMood({ ...newMood, note: e.target.value })}
              className="bg-white/10 border-white/20 min-h-[80px]"
            />

            <div className="flex gap-2">
              <Button onClick={logMood} className="bg-purple-500 hover:bg-purple-600 flex-1">
                Save
              </Button>
              <Button
                onClick={() => setShowMoodInput(false)}
                variant="outline"
                className="border-white/20"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {moodEntries.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {moodEntries.slice(-7).map((entry) => (
              <div key={entry.id} className="bg-white/5 rounded-lg p-3 min-w-[80px] text-center">
                <p className="text-3xl mb-1">{getMoodEmoji(entry.mood)}</p>
                <p className="text-xs text-white/50">
                  {new Date(entry.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Meditation */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Brain className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold text-white">Meditation</h3>
        </div>

        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg p-6 border border-blue-500/20">
          {!meditating ? (
            <>
              <Select value={meditationType} onValueChange={(value: any) => setMeditationType(value)}>
                <SelectTrigger className="bg-white/10 border-white/20 mb-4">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="breathing">Breathing Exercise</SelectItem>
                  <SelectItem value="guided">Guided Meditation</SelectItem>
                  <SelectItem value="mindfulness">Mindfulness</SelectItem>
                  <SelectItem value="body_scan">Body Scan</SelectItem>
                </SelectContent>
              </Select>

              <Button
                onClick={startMeditation}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Session
              </Button>
            </>
          ) : (
            <div className="text-center">
              <p className="text-5xl font-bold text-white mb-2">{formatTime(meditationTime)}</p>
              <p className="text-sm text-white/60 mb-6 capitalize">{meditationType.replace('_', ' ')}</p>

              <div className="space-y-4">
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-sm text-white/80">Breathe in... Hold... Breathe out...</p>
                </div>

                <Button
                  onClick={stopMeditation}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                >
                  <Pause className="w-5 h-5 mr-2" />
                  Complete Session
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Gratitude Journal */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-400" />
            <h3 className="text-lg font-semibold text-white">Gratitude Journal</h3>
          </div>
          <Button
            onClick={() => setShowGratitude(!showGratitude)}
            size="sm"
            className="bg-white/10 hover:bg-white/20"
          >
            Add Entry
          </Button>
        </div>

        {showGratitude && (
          <div className="bg-white/5 rounded-lg p-4 space-y-3">
            <p className="text-sm text-white/70 mb-2">List 3 things you're grateful for:</p>
            {gratitudeEntries.map((entry, index) => (
              <input
                key={index}
                type="text"
                placeholder={`${index + 1}. I'm grateful for...`}
                value={entry}
                onChange={(e) => {
                  const newEntries = [...gratitudeEntries];
                  newEntries[index] = e.target.value;
                  setGratitudeEntries(newEntries);
                }}
                className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:border-pink-500/50"
              />
            ))}

            <div className="flex gap-2 mt-4">
              <Button onClick={saveGratitude} className="bg-pink-500 hover:bg-pink-600 flex-1">
                Save
              </Button>
              <Button
                onClick={() => setShowGratitude(false)}
                variant="outline"
                className="border-white/20"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
