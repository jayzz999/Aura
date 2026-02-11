import { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { Music, MessageSquare, CheckSquare, Activity, Link, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';

// OAuth Configuration
const OAUTH_CONFIG = {
  spotify: {
    clientId: import.meta.env.VITE_SPOTIFY_CLIENT_ID || '',
    redirectUri: `${window.location.origin}/auth/spotify/callback`,
    scopes: ['user-read-playback-state', 'user-modify-playback-state', 'user-read-currently-playing'],
    authUrl: 'https://accounts.spotify.com/authorize',
  },
  slack: {
    clientId: import.meta.env.VITE_SLACK_CLIENT_ID || '',
    redirectUri: `${window.location.origin}/auth/slack/callback`,
    scopes: ['users.profile:write', 'users.profile:read'],
    authUrl: 'https://slack.com/oauth/v2/authorize',
  },
  todoist: {
    clientId: import.meta.env.VITE_TODOIST_CLIENT_ID || '',
    redirectUri: `${window.location.origin}/auth/todoist/callback`,
    scopes: ['data:read_write', 'task:add'],
    authUrl: 'https://todoist.com/oauth/authorize',
  },
  strava: {
    clientId: import.meta.env.VITE_STRAVA_CLIENT_ID || '',
    redirectUri: `${window.location.origin}/auth/strava/callback`,
    scopes: ['read', 'activity:read'],
    authUrl: 'https://www.strava.com/oauth/authorize',
  },
};

export function IntegrationHub() {
  const [integrations, setIntegrations] = useState({
    spotify: { connected: false, autoPlay: false, accessToken: null as string | null },
    slack: { connected: false, autoStatus: false, accessToken: null as string | null },
    todoist: { connected: false, syncTasks: false, accessToken: null as string | null },
    strava: { connected: false, syncWorkouts: false, accessToken: null as string | null },
  });

  // Load saved integrations from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('aura_integrations');
    if (saved) {
      try {
        setIntegrations(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load integrations:', e);
      }
    }
  }, []);

  // Save integrations to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('aura_integrations', JSON.stringify(integrations));
  }, [integrations]);

  const initiateOAuth = (service: keyof typeof OAUTH_CONFIG) => {
    const config = OAUTH_CONFIG[service];

    if (!config.clientId) {
      alert(`${service.charAt(0).toUpperCase() + service.slice(1)} OAuth is not configured. Please add VITE_${service.toUpperCase()}_CLIENT_ID to your .env file.`);
      return;
    }

    // Build OAuth URL
    const params = new URLSearchParams({
      client_id: config.clientId,
      redirect_uri: config.redirectUri,
      response_type: 'code',
      scope: config.scopes.join(' '),
      state: service, // Use service name as state to identify on callback
    });

    const authUrl = `${config.authUrl}?${params.toString()}`;

    // Open OAuth popup
    const width = 600;
    const height = 700;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;

    const popup = window.open(
      authUrl,
      `${service}_oauth`,
      `width=${width},height=${height},left=${left},top=${top}`
    );

    // Listen for OAuth callback
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'oauth_success' && event.data.service === service) {
        setIntegrations((prev) => ({
          ...prev,
          [service]: {
            ...prev[service],
            connected: true,
            accessToken: event.data.accessToken
          },
        }));
        alert(`${service.charAt(0).toUpperCase() + service.slice(1)} connected successfully!`);
        window.removeEventListener('message', handleMessage);
      }
    };

    window.addEventListener('message', handleMessage);
  };

  const toggleConnection = (service: keyof typeof integrations) => {
    if (integrations[service].connected) {
      // Disconnect
      if (confirm(`Disconnect from ${service}?`)) {
        setIntegrations((prev) => ({
          ...prev,
          [service]: { ...prev[service], connected: false, accessToken: null },
        }));
      }
    } else {
      // Connect via OAuth
      initiateOAuth(service as keyof typeof OAUTH_CONFIG);
    }
  };

  const toggleFeature = (service: keyof typeof integrations, feature: string) => {
    setIntegrations((prev) => ({
      ...prev,
      [service]: { ...prev[service], [feature]: !prev[service][feature as keyof typeof prev[typeof service]] },
    }));
  };

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          Integrations
        </h2>
        <Link className="w-6 h-6 text-cyan-400" />
      </div>

      <div className="space-y-4">
        {/* Spotify */}
        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="bg-green-500/20 rounded-lg p-2">
                <Music className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Spotify</h3>
                <p className="text-xs text-white/60">Auto-play focus music</p>
              </div>
            </div>
            <Button
              onClick={() => toggleConnection('spotify')}
              className={integrations.spotify.connected ? 'bg-green-500 hover:bg-green-600' : 'bg-white/10 hover:bg-white/20'}
              size="sm"
            >
              {integrations.spotify.connected ? 'Connected' : 'Connect'}
            </Button>
          </div>
          {integrations.spotify.connected && (
            <div className="flex items-center justify-between pl-12">
              <span className="text-sm text-white/70">Auto-play during focus sessions</span>
              <Switch
                checked={integrations.spotify.autoPlay}
                onCheckedChange={() => toggleFeature('spotify', 'autoPlay')}
              />
            </div>
          )}
        </div>

        {/* Slack */}
        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="bg-purple-500/20 rounded-lg p-2">
                <MessageSquare className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Slack</h3>
                <p className="text-xs text-white/60">Sync status with focus mode</p>
              </div>
            </div>
            <Button
              onClick={() => toggleConnection('slack')}
              className={integrations.slack.connected ? 'bg-purple-500 hover:bg-purple-600' : 'bg-white/10 hover:bg-white/20'}
              size="sm"
            >
              {integrations.slack.connected ? 'Connected' : 'Connect'}
            </Button>
          </div>
          {integrations.slack.connected && (
            <div className="flex items-center justify-between pl-12">
              <span className="text-sm text-white/70">Auto-update status</span>
              <Switch
                checked={integrations.slack.autoStatus}
                onCheckedChange={() => toggleFeature('slack', 'autoStatus')}
              />
            </div>
          )}
        </div>

        {/* Todoist */}
        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="bg-red-500/20 rounded-lg p-2">
                <CheckSquare className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Todoist</h3>
                <p className="text-xs text-white/60">Sync tasks bidirectionally</p>
              </div>
            </div>
            <Button
              onClick={() => toggleConnection('todoist')}
              className={integrations.todoist.connected ? 'bg-red-500 hover:bg-red-600' : 'bg-white/10 hover:bg-white/20'}
              size="sm"
            >
              {integrations.todoist.connected ? 'Connected' : 'Connect'}
            </Button>
          </div>
          {integrations.todoist.connected && (
            <div className="flex items-center justify-between pl-12">
              <span className="text-sm text-white/70">Two-way task sync</span>
              <Switch
                checked={integrations.todoist.syncTasks}
                onCheckedChange={() => toggleFeature('todoist', 'syncTasks')}
              />
            </div>
          )}
        </div>

        {/* Strava */}
        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500/20 rounded-lg p-2">
                <Activity className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Strava</h3>
                <p className="text-xs text-white/60">Import workout data</p>
              </div>
            </div>
            <Button
              onClick={() => toggleConnection('strava')}
              className={integrations.strava.connected ? 'bg-orange-500 hover:bg-orange-600' : 'bg-white/10 hover:bg-white/20'}
              size="sm"
            >
              {integrations.strava.connected ? 'Connected' : 'Connect'}
            </Button>
          </div>
          {integrations.strava.connected && (
            <div className="flex items-center justify-between pl-12">
              <span className="text-sm text-white/70">Auto-sync workouts</span>
              <Switch
                checked={integrations.strava.syncWorkouts}
                onCheckedChange={() => toggleFeature('strava', 'syncWorkouts')}
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
          <p className="text-sm text-blue-200">
            <span className="font-semibold">Note:</span> Integrations allow AURA to provide more personalized recommendations based on your complete digital ecosystem.
          </p>
        </div>
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-yellow-300 mb-1">OAuth Setup Required</p>
              <p className="text-xs text-yellow-200/80">
                To enable integrations, add the following to your <code className="bg-black/20 px-1 py-0.5 rounded">.env</code> file:
              </p>
              <ul className="text-xs text-yellow-200/80 mt-2 space-y-1 list-disc list-inside">
                <li>VITE_SPOTIFY_CLIENT_ID</li>
                <li>VITE_SLACK_CLIENT_ID</li>
                <li>VITE_TODOIST_CLIENT_ID</li>
                <li>VITE_STRAVA_CLIENT_ID</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
