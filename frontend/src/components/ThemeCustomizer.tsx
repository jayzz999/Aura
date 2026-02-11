import { useState } from 'react';
import { GlassCard } from './GlassCard';
import { Palette, Sun, Moon, Monitor } from 'lucide-react';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import type { UserPreferences, ThemeMode, ColorScheme } from '../lib/types';

export function ThemeCustomizer() {
  const [preferences, setPreferences] = useState<UserPreferences>({
    theme: 'dark',
    colorScheme: 'default',
    fontSize: 'medium',
    dashboardLayout: { widgets: [] },
    notifications: {
      dndDuringFocus: true,
      meetingPrepMinutes: 15,
      breakReminders: true,
      hydrationReminders: true,
      postureReminders: true,
      sedentaryAlertMinutes: 60,
    },
    pomodoro: {
      workDuration: 25,
      shortBreak: 5,
      longBreak: 15,
      sessionsUntilLongBreak: 4,
      autoStartBreaks: false,
      autoStartPomodoros: false,
    },
    privacy: {
      dataCollection: true,
      analytics: true,
      locationTracking: true,
      cameraUsage: true,
      microphoneUsage: true,
      localProcessingOnly: false,
    },
  });

  const updateTheme = (theme: ThemeMode) => {
    setPreferences({ ...preferences, theme });

    // Apply theme to document
    const root = document.documentElement;
    if (theme === 'light') {
      root.style.setProperty('--bg-primary', '#ffffff');
      root.style.setProperty('--bg-secondary', '#f5f5f5');
      root.style.setProperty('--text-primary', '#000000');
      root.style.setProperty('--text-secondary', '#666666');
    } else if (theme === 'dark') {
      root.style.setProperty('--bg-primary', '#0a0a0a');
      root.style.setProperty('--bg-secondary', '#1a1a1a');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#cccccc');
    } else if (theme === 'auto') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      updateTheme(prefersDark ? 'dark' : 'light');
      return;
    }
  };

  const updateColorScheme = (colorScheme: ColorScheme) => {
    setPreferences({ ...preferences, colorScheme });

    // Apply color scheme to document
    const root = document.documentElement;
    const schemes = {
      default: { from: '168, 85, 247', to: '236, 72, 153' }, // purple to pink
      blue: { from: '59, 130, 246', to: '6, 182, 212' }, // blue to cyan
      green: { from: '34, 197, 94', to: '16, 185, 129' }, // green to emerald
      purple: { from: '139, 92, 246', to: '168, 85, 247' }, // violet to purple
      orange: { from: '249, 115, 22', to: '239, 68, 68' }, // orange to red
    };

    const colors = schemes[colorScheme as keyof typeof schemes] || schemes.default;
    root.style.setProperty('--gradient-from', colors.from);
    root.style.setProperty('--gradient-to', colors.to);
  };

  const updateFontSize = (fontSize: 'small' | 'medium' | 'large') => {
    setPreferences({ ...preferences, fontSize });

    // Apply font size to document
    const root = document.documentElement;
    const sizes = {
      small: '14px',
      medium: '16px',
      large: '18px',
    };
    root.style.setProperty('--base-font-size', sizes[fontSize]);
  };

  const colorSchemes = [
    { id: 'default', name: 'Cosmic Purple', gradient: 'from-purple-500 to-pink-500' },
    { id: 'blue', name: 'Ocean Blue', gradient: 'from-blue-500 to-cyan-500' },
    { id: 'green', name: 'Nature Green', gradient: 'from-green-500 to-emerald-500' },
    { id: 'purple', name: 'Royal Purple', gradient: 'from-violet-500 to-purple-500' },
    { id: 'orange', name: 'Sunset Orange', gradient: 'from-orange-500 to-red-500' },
  ];

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Customization
        </h2>
        <Palette className="w-6 h-6 text-pink-400" />
      </div>

      {/* Theme Mode */}
      <div className="mb-6">
        <Label className="text-white/80 mb-3 block">Theme Mode</Label>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => updateTheme('light')}
            className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
              preferences.theme === 'light'
                ? 'border-white/40 bg-white/10'
                : 'border-white/10 bg-white/5 hover:bg-white/10'
            }`}
          >
            <Sun className="w-6 h-6 text-yellow-400" />
            <span className="text-sm text-white/80">Light</span>
          </button>

          <button
            onClick={() => updateTheme('dark')}
            className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
              preferences.theme === 'dark'
                ? 'border-white/40 bg-white/10'
                : 'border-white/10 bg-white/5 hover:bg-white/10'
            }`}
          >
            <Moon className="w-6 h-6 text-purple-400" />
            <span className="text-sm text-white/80">Dark</span>
          </button>

          <button
            onClick={() => updateTheme('auto')}
            className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
              preferences.theme === 'auto'
                ? 'border-white/40 bg-white/10'
                : 'border-white/10 bg-white/5 hover:bg-white/10'
            }`}
          >
            <Monitor className="w-6 h-6 text-blue-400" />
            <span className="text-sm text-white/80">Auto</span>
          </button>
        </div>
      </div>

      {/* Color Scheme */}
      <div className="mb-6">
        <Label className="text-white/80 mb-3 block">Color Scheme</Label>
        <div className="space-y-2">
          {colorSchemes.map((scheme) => (
            <button
              key={scheme.id}
              onClick={() => updateColorScheme(scheme.id as ColorScheme)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                preferences.colorScheme === scheme.id
                  ? 'border-white/40 bg-white/10'
                  : 'border-white/10 bg-white/5 hover:bg-white/10'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${scheme.gradient}`} />
              <span className="text-white/90">{scheme.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Font Size */}
      <div className="mb-6">
        <Label className="text-white/80 mb-3 block">Font Size</Label>
        <Select value={preferences.fontSize} onValueChange={(value: any) => updateFontSize(value)}>
          <SelectTrigger className="bg-white/10 border-white/20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="small">Small</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="large">Large</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Preview */}
      <div className={`bg-gradient-to-r ${colorSchemes.find(s => s.id === preferences.colorScheme)?.gradient} rounded-lg p-6`}>
        <p className="text-white font-bold mb-2" style={{ fontSize: preferences.fontSize === 'small' ? '14px' : preferences.fontSize === 'large' ? '18px' : '16px' }}>
          Preview
        </p>
        <p className="text-white/90" style={{ fontSize: preferences.fontSize === 'small' ? '12px' : preferences.fontSize === 'large' ? '16px' : '14px' }}>
          This is how your dashboard will look with the selected customizations.
        </p>
      </div>
    </GlassCard>
  );
}
