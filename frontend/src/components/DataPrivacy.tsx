import { GlassCard } from './GlassCard';
import { Shield, Download, Trash2, Lock, Eye, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { usePrivacy } from '../contexts/PrivacyContext';
import type { PrivacySettings } from '../lib/types';

export function DataPrivacy() {
  const { privacy, updatePrivacy } = usePrivacy();

  const togglePrivacy = (key: keyof PrivacySettings) => {
    const newValue = !privacy[key];
    updatePrivacy(key, newValue);

    // Show confirmation
    const settingNames: Record<keyof PrivacySettings, string> = {
      dataCollection: 'Data Collection',
      analytics: 'Analytics',
      locationTracking: 'Location Tracking',
      cameraUsage: 'Camera Usage',
      microphoneUsage: 'Microphone Usage',
      localProcessingOnly: 'Local Processing Only',
    };

    const message = `${settingNames[key]} ${newValue ? 'enabled' : 'disabled'}`;
    console.log(message);
  };

  const exportData = async () => {
    // TODO: Call backend API to generate data export
    const exportData = {
      userId: 'user123',
      exportDate: new Date().toISOString(),
      healthData: [],
      tasks: [],
      sleepData: [],
      moodEntries: [],
      analytics: [],
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aura-data-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const deleteAllData = async () => {
    if (window.confirm('Are you sure you want to delete all your data? This cannot be undone.')) {
      // TODO: Call backend API to delete all user data
      console.log('Deleting all user data...');
    }
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
          Data & Privacy
        </h2>
        <Shield className="w-6 h-6 text-green-400" />
      </div>

      {/* Privacy Controls */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Eye className="w-5 h-5 text-blue-400" />
            <div>
              <Label className="text-white/90">Data Collection</Label>
              <p className="text-xs text-white/60">Allow AURA to collect usage data</p>
            </div>
          </div>
          <Switch
            checked={privacy.dataCollection}
            onCheckedChange={() => togglePrivacy('dataCollection')}
          />
        </div>

        <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Eye className="w-5 h-5 text-purple-400" />
            <div>
              <Label className="text-white/90">Analytics</Label>
              <p className="text-xs text-white/60">Help improve AURA with anonymous analytics</p>
            </div>
          </div>
          <Switch
            checked={privacy.analytics}
            onCheckedChange={() => togglePrivacy('analytics')}
          />
        </div>

        <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Eye className="w-5 h-5 text-green-400" />
            <div>
              <Label className="text-white/90">Location Tracking</Label>
              <p className="text-xs text-white/60">For weather and workspace recommendations</p>
            </div>
          </div>
          <Switch
            checked={privacy.locationTracking}
            onCheckedChange={() => togglePrivacy('locationTracking')}
          />
        </div>

        <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Eye className="w-5 h-5 text-yellow-400" />
            <div>
              <Label className="text-white/90">Camera Usage</Label>
              <p className="text-xs text-white/60">For Aura Vision emotion detection</p>
            </div>
          </div>
          <Switch
            checked={privacy.cameraUsage}
            onCheckedChange={() => togglePrivacy('cameraUsage')}
          />
        </div>

        <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Eye className="w-5 h-5 text-orange-400" />
            <div>
              <Label className="text-white/90">Microphone Usage</Label>
              <p className="text-xs text-white/60">For voice commands and AI copilot</p>
            </div>
          </div>
          <Switch
            checked={privacy.microphoneUsage}
            onCheckedChange={() => togglePrivacy('microphoneUsage')}
          />
        </div>

        <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-red-400" />
            <div>
              <Label className="text-white/90">Local Processing Only</Label>
              <p className="text-xs text-white/60">Process data on-device (reduced features)</p>
            </div>
          </div>
          <Switch
            checked={privacy.localProcessingOnly}
            onCheckedChange={() => togglePrivacy('localProcessingOnly')}
          />
        </div>
      </div>

      {/* Data Management */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white/90 mb-3">Data Management</h3>

        <Button
          onClick={exportData}
          className="w-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/30 justify-start"
        >
          <Download className="w-5 h-5 mr-3" />
          Export All My Data
        </Button>

        <Button
          onClick={deleteAllData}
          className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 justify-start"
        >
          <Trash2 className="w-5 h-5 mr-3" />
          Delete All My Data
        </Button>
      </div>

      {/* Privacy Notice */}
      <div className="mt-6 bg-green-500/10 border border-green-500/20 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-green-400 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-green-300 mb-1">Your Privacy Matters</p>
            <p className="text-sm text-green-200/80">
              All your data is encrypted and stored securely. You have complete control over your information.
              We never sell your data to third parties.
            </p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
