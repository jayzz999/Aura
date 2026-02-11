import { useState, useEffect, useRef } from 'react';
import { GlassCard } from './GlassCard';
import { Play, Pause, SkipForward, Timer, Coffee, TrendingUp, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import type { FocusSession, PomodoroSettings } from '../lib/types';

export function FocusSessions() {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isBreak, setIsBreak] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [currentSession, setCurrentSession] = useState<FocusSession | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const [settings, setSettings] = useState<PomodoroSettings>({
    workDuration: 25,
    shortBreak: 5,
    longBreak: 15,
    sessionsUntilLongBreak: 4,
    autoStartBreaks: false,
    autoStartPomodoros: false,
  });

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimerComplete();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleTimerComplete = () => {
    // Play notification sound (you can add audio here)
    const audio = new Audio('/notification.mp3');
    audio.play().catch(() => {});

    if (!isBreak) {
      // Work session completed
      const newSessionsCompleted = sessionsCompleted + 1;
      setSessionsCompleted(newSessionsCompleted);

      // Save session data
      if (currentSession) {
        const completedSession: FocusSession = {
          ...currentSession,
          endTime: new Date().toISOString(),
          completed: true,
        };
        // TODO: Save to backend
        console.log('Session completed:', completedSession);
      }

      // Start break
      const isLongBreak = newSessionsCompleted % settings.sessionsUntilLongBreak === 0;
      const breakDuration = isLongBreak ? settings.longBreak : settings.shortBreak;
      setTimeLeft(breakDuration * 60);
      setIsBreak(true);

      if (settings.autoStartBreaks) {
        setIsActive(true);
      } else {
        setIsActive(false);
      }
    } else {
      // Break completed
      setTimeLeft(settings.workDuration * 60);
      setIsBreak(false);

      if (settings.autoStartPomodoros) {
        startNewSession();
      } else {
        setIsActive(false);
      }
    }
  };

  const startNewSession = () => {
    const newSession: FocusSession = {
      id: Date.now(),
      startTime: new Date().toISOString(),
      duration: settings.workDuration,
      type: 'deep_work',
      completed: false,
    };
    setCurrentSession(newSession);
    setIsActive(true);
  };

  const toggleTimer = () => {
    if (!isActive && !isBreak && !currentSession) {
      startNewSession();
    } else {
      setIsActive(!isActive);
    }
  };

  const skipSession = () => {
    if (isBreak) {
      setTimeLeft(settings.workDuration * 60);
      setIsBreak(false);
      setIsActive(false);
    } else {
      handleTimerComplete();
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(settings.workDuration * 60);
    setIsBreak(false);
    setCurrentSession(null);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = isBreak
    ? ((settings.shortBreak * 60 - timeLeft) / (settings.shortBreak * 60)) * 100
    : ((settings.workDuration * 60 - timeLeft) / (settings.workDuration * 60)) * 100;

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Focus Sessions
        </h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-sm text-white/60">
            <Timer className="w-4 h-4" />
            <span>{sessionsCompleted} sessions</span>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-900 border-white/10">
              <DialogHeader>
                <DialogTitle className="text-white">Pomodoro Settings</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div>
                  <Label className="text-white/80">Work Duration (minutes)</Label>
                  <Slider
                    value={[settings.workDuration]}
                    onValueChange={([value]) =>
                      setSettings({ ...settings, workDuration: value })
                    }
                    min={15}
                    max={60}
                    step={5}
                    className="mt-2"
                  />
                  <p className="text-sm text-white/60 mt-1">{settings.workDuration} minutes</p>
                </div>

                <div>
                  <Label className="text-white/80">Short Break (minutes)</Label>
                  <Slider
                    value={[settings.shortBreak]}
                    onValueChange={([value]) => setSettings({ ...settings, shortBreak: value })}
                    min={3}
                    max={15}
                    step={1}
                    className="mt-2"
                  />
                  <p className="text-sm text-white/60 mt-1">{settings.shortBreak} minutes</p>
                </div>

                <div>
                  <Label className="text-white/80">Long Break (minutes)</Label>
                  <Slider
                    value={[settings.longBreak]}
                    onValueChange={([value]) => setSettings({ ...settings, longBreak: value })}
                    min={15}
                    max={30}
                    step={5}
                    className="mt-2"
                  />
                  <p className="text-sm text-white/60 mt-1">{settings.longBreak} minutes</p>
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80">Auto-start breaks</Label>
                  <Switch
                    checked={settings.autoStartBreaks}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, autoStartBreaks: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-white/80">Auto-start pomodoros</Label>
                  <Switch
                    checked={settings.autoStartPomodoros}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, autoStartPomodoros: checked })
                    }
                  />
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Timer Display */}
      <div className="relative mb-8">
        <div className="flex flex-col items-center justify-center py-8">
          <div className="relative">
            {/* Progress Circle */}
            <svg className="w-64 h-64 transform -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke={isBreak ? '#10b981' : '#3b82f6'}
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 120}`}
                strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress / 100)}`}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>

            {/* Time Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-6xl font-bold text-white mb-2">{formatTime(timeLeft)}</p>
              <p className="text-sm text-white/60">
                {isBreak ? (
                  <span className="flex items-center gap-2">
                    <Coffee className="w-4 h-4" />
                    Break Time
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Focus Time
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <Button
          onClick={toggleTimer}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8"
        >
          {isActive ? (
            <>
              <Pause className="w-5 h-5 mr-2" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-5 h-5 mr-2" />
              Start
            </>
          )}
        </Button>

        <Button
          onClick={skipSession}
          variant="outline"
          className="border-white/20 text-white hover:bg-white/10"
        >
          <SkipForward className="w-5 h-5 mr-2" />
          Skip
        </Button>
      </div>

      {/* Session Tracker */}
      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: settings.sessionsUntilLongBreak }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full ${
              i < sessionsCompleted % settings.sessionsUntilLongBreak
                ? 'bg-blue-500'
                : 'bg-white/20'
            }`}
          />
        ))}
      </div>

      {/* Focus Tip */}
      {!isActive && !isBreak && (
        <div className="mt-6 bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
          <p className="text-sm text-blue-200">
            <span className="font-semibold">Pro tip:</span> Turn off notifications and close
            unnecessary tabs before starting your focus session for maximum productivity.
          </p>
        </div>
      )}
    </GlassCard>
  );
}
