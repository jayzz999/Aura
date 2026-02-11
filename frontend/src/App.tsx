import { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { GlassCard } from '@/components/GlassCard';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { StartPage } from '@/components/StartPage';
import { AICopilot } from '@/components/AICopilot';
import { HealthInput } from '@/components/HealthInput';
import { TaskList } from '@/components/TaskList';
import { CalendarLogin } from '@/components/CalendarLogin';
import { LiveEnvironment } from '@/components/LiveEnvironment';
import { AuraInsights } from '@/components/AuraInsights';
import { AuraVision } from '@/components/AuraVision';
import { WearableVitals } from '@/components/WearableVitals';
import { LiveMap } from '@/components/LiveMap';
import { PhoneMotion } from '@/components/PhoneMotion';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import Sidebar from '@/components/Sidebar';
import { SleepOptimization } from '@/components/SleepOptimization';
import { FocusSessions } from '@/components/FocusSessions';
import { NotificationCenter } from '@/components/NotificationCenter';
import { MovementTracker } from '@/components/MovementTracker';
import { HydrationNutrition } from '@/components/HydrationNutrition';
import { MindfulnessMentalHealth } from '@/components/MindfulnessMentalHealth';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { PredictiveInsights } from '@/components/PredictiveInsights';
import { MorningBriefing } from '@/components/MorningBriefing';
import { IntegrationHub } from '@/components/IntegrationHub';
import { ThemeCustomizer } from '@/components/ThemeCustomizer';
import { DataPrivacy } from '@/components/DataPrivacy';
import { WellbeingScore } from '@/components/WellbeingScore';
import { Sparkles, Zap } from 'lucide-react';
import type {
  Task,
  HealthData,
  AqiData,
  TrafficData,
  CrowdData,
  AuraResponse,
} from '@/lib/types';

const API_BASE = 'http://127.0.0.1:8000';

function App() {
  // Start page state
  const [hasEntered, setHasEntered] = useState(false);

  // Navigation state
  const [activeSection, setActiveSection] = useState('dashboard');

  // State for user inputs
  const [healthData, setHealthData] = useState<HealthData>({
    stress: 5,
    focus: 5,
    energy: 'medium',
  });

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isVisionEnabled, setIsVisionEnabled] = useState(false);
  const [trafficAlertActive, setTrafficAlertActive] = useState(false);
  const [calendarEvents, setCalendarEvents] = useState<any[]>([]);
  const [weatherData, setWeatherData] = useState<any>({});
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  // State for API responses
  const [aqi, setAqi] = useState<AqiData | null>(null);
  const [traffic, setTraffic] = useState<TrafficData | null>(null);
  const [crowd, setCrowd] = useState<CrowdData | null>(null);
  const [auraData, setAuraData] = useState<AuraResponse | null>(null);

  // Loading states
  const [cityLoading, setCityLoading] = useState(false);
  const [auraLoading, setAuraLoading] = useState(false);

  // Fetch city data
  const fetchCityData = async () => {
    setCityLoading(true);
    try {
      const [aqiRes, trafficRes, crowdRes] = await Promise.all([
        axios.get(`${API_BASE}/api/city/aqi`),
        axios.get(`${API_BASE}/api/city/traffic`),
        axios.get(`${API_BASE}/api/city/crowd`),
      ]);

      setAqi(aqiRes.data);
      setTraffic(trafficRes.data);
      setCrowd(crowdRes.data);
      alert('City data refreshed successfully!');
    } catch (error) {
      console.error('Error fetching city data:', error);
      if (axios.isAxiosError(error) && !error.response) {
        alert(`Failed to fetch city data. Please ensure the backend server is running at ${API_BASE}`);
      } else {
        alert('Failed to fetch city data. Please check the backend API.');
      }
    } finally {
      setCityLoading(false);
    }
  };

  // Get AI insights
  const getAuraInsights = async () => {
    if (tasks.length === 0) {
      alert('Please add at least one task before getting AI insights.');
      return;
    }

    setAuraLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/api/aura/recommend`, {
        health_data: healthData,
        tasks: tasks,
        calendar_events: calendarEvents,
        weather_data: weatherData,
      });

      console.log('API Response:', response.data);

      // Validate response structure
      if (response.data && response.data.recommendations && response.data.smart_schedule) {
        setAuraData(response.data);

        // Check for traffic alert
        const recommendations = response.data.recommendations || [];
        const hasTrafficAlert = recommendations.some((rec: any) => {
          const message = rec.message?.toLowerCase() || '';
          return message.includes('traffic') || message.includes('leave soon') || message.includes('leave now');
        });
        setTrafficAlertActive(hasTrafficAlert);
      } else {
        console.error('Invalid API response structure:', response.data);
        alert('Received invalid data from the server.');
        setAuraData(null);
        setTrafficAlertActive(false);
      }
    } catch (error) {
      console.error('Error fetching Aura insights:', error);
      alert('Failed to get AI insights. Make sure the backend is running.');
      setAuraData(null);
      setTrafficAlertActive(false);
    } finally {
      setAuraLoading(false);
    }
  };

  // Show start page if user hasn't entered yet
  if (!hasEntered) {
    return <StartPage onEnter={() => setHasEntered(true)} />;
  }

  return (
    <div className="min-h-screen relative">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Sidebar */}
      <Sidebar activeSection={activeSection} onNavigate={setActiveSection} />

      {/* Main Content Area - offset by sidebar width */}
      <div className="ml-64 min-h-screen p-8 relative z-10">
        {/* Header */}
        <div className="mb-12 animate-fadeIn">
          <div className="flex items-center gap-3 mb-3">
            <Sparkles className="w-10 h-10 text-purple-400 animate-pulse" />
            <h1 className="text-5xl font-black text-gradient-animate tracking-tight">
              {activeSection === 'dashboard' && 'Aura Dashboard'}
              {activeSection === 'copilot' && 'AI Copilot'}
              {activeSection === 'schedule' && 'My Schedule'}
              {activeSection === 'wellness' && 'Wellness Center'}
              {activeSection === 'analytics' && 'Analytics & Insights'}
              {activeSection === 'focus' && 'Focus Mode'}
              {activeSection === 'insights' && 'AI Predictive Insights'}
              {activeSection === 'sleep' && 'Sleep Optimization'}
              {activeSection === 'settings' && 'Settings & Privacy'}
            </h1>
          </div>
          <p className="text-lg text-gray-300 ml-1 font-light tracking-wide">
            {activeSection === 'dashboard' && (
              <>Your AI-Powered Personal Assistant for <span className="text-purple-400 font-semibold">Optimal Living</span></>
            )}
            {activeSection === 'copilot' && (
              <>Your intelligent AI assistant with <span className="text-purple-400 font-semibold">Voice Support</span></>
            )}
            {activeSection === 'schedule' && (
              <>Manage your calendar and upcoming events with <span className="text-purple-400 font-semibold">AI Intelligence</span></>
            )}
            {activeSection === 'wellness' && (
              <>Track your health and wellness journey with <span className="text-purple-400 font-semibold">Personalized Insights</span></>
            )}
            {activeSection === 'analytics' && (
              <>Visualize your productivity patterns and <span className="text-purple-400 font-semibold">Wellbeing Trends</span></>
            )}
            {activeSection === 'focus' && (
              <>Maximize productivity with <span className="text-purple-400 font-semibold">AI-Powered Focus Sessions</span></>
            )}
            {activeSection === 'insights' && (
              <>Predict burnout and optimize future performance with <span className="text-purple-400 font-semibold">AI</span></>
            )}
            {activeSection === 'sleep' && (
              <>Optimize your rest for peak performance with <span className="text-purple-400 font-semibold">AI Recommendations</span></>
            )}
            {activeSection === 'settings' && (
              <>Customize your experience and manage <span className="text-purple-400 font-semibold">Your Data</span></>
            )}
          </p>
          <div className="absolute top-0 right-0">
            <NotificationCenter />
          </div>
        </div>

        {/* AI Copilot Section */}
        {activeSection === 'copilot' && (
          <GlassCard className="h-[calc(100vh-16rem)] relative z-20" style={{ position: 'relative', zIndex: 20 }}>
            <AICopilot geminiApiKey={import.meta.env.VITE_GEMINI_API_KEY} />
          </GlassCard>
        )}

        {/* Main Grid - 3 Column Layout */}
        {activeSection === 'dashboard' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Column (Columns 1 & 2) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Aura Vision */}
            <GlassCard className="p-6 relative z-20 animate-fadeIn" depth={3} glow={isVisionEnabled}>
              <div className="flex items-center space-x-2 mb-4 relative z-20">
                <Switch
                  id="vision-toggle"
                  checked={isVisionEnabled}
                  onCheckedChange={setIsVisionEnabled}
                  className="relative z-20"
                  aria-label="Toggle Aura Vision feature"
                />
                <Label htmlFor="vision-toggle" className="text-white cursor-pointer select-none relative z-20 font-semibold">Enable Aura Vision</Label>
              </div>
              <AuraVision
                isEnabled={isVisionEnabled}
                onStateChange={(newState) =>
                  setHealthData((prev) => ({ ...prev, ...newState }))
                }
              />
            </GlassCard>

            {/* Health Input */}
            <GlassCard className="p-6 animate-fadeIn animation-delay-200" depth={2}>
              <HealthInput healthData={healthData} setHealthData={setHealthData} />
            </GlassCard>

            {/* Task List */}
            <GlassCard className="p-6 animate-fadeIn animation-delay-400" depth={2}>
              <TaskList tasks={tasks} setTasks={setTasks} />
            </GlassCard>

            {/* Calendar Login */}
            <GlassCard className="p-6 animate-fadeIn animation-delay-400" depth={1}>
              <CalendarLogin onEventsChange={setCalendarEvents} />
            </GlassCard>

            {/* Action Buttons */}
            <div className="flex gap-4 animate-fadeIn animation-delay-400">
              <Button
                type="button"
                onClick={fetchCityData}
                disabled={cityLoading}
                className="flex-1 h-14 text-base font-semibold bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 hover:border-white/30 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/20 group relative overflow-hidden"
                variant="outline"
                aria-label="Refresh city environment data"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {cityLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Loading...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      Refresh City Data
                    </>
                  )}
                </span>
                {!cityLoading && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                )}
              </Button>
              <Button
                type="button"
                onClick={getAuraInsights}
                disabled={auraLoading || tasks.length === 0}
                className="flex-1 h-14 text-base font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 hover:from-purple-600 hover:via-pink-600 hover:to-purple-600 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/50 border-0 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 animate-shimmer"
                aria-label="Get AI-powered insights and recommendations"
                aria-disabled={auraLoading || tasks.length === 0}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {auraLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                      Get AI Insights
                    </>
                  )}
                </span>
                {!auraLoading && (
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                )}
              </Button>
            </div>

            {/* Live Map */}
            <LiveMap
              isActive={trafficAlertActive}
              userLocation={userLocation}
              destination={calendarEvents.length > 0 ? calendarEvents[0]?.location || null : null}
              origin="Jumeirah Lake Towers, Dubai"
            />

            {/* Aura Insights */}
            <GlassCard className="p-6">
              <ErrorBoundary>
                <AuraInsights auraData={auraData} loading={auraLoading} tasks={tasks} />
              </ErrorBoundary>
            </GlassCard>
          </div>

          {/* Sidebar Column (Column 3) */}
          <div className="space-y-6 lg:col-span-1">
            {/* Live Environment */}
            <GlassCard className="p-6 animate-slideInRight" depth={2}>
              <LiveEnvironment
                onWeatherDataLoaded={setWeatherData}
                onLocationLoaded={setUserLocation}
              />
            </GlassCard>

            {/* Phone Motion Sensor */}
            <GlassCard className="p-6 animate-slideInRight animation-delay-200" depth={2}>
              <PhoneMotion
                onMotionChange={(motionData) => {
                  // Update focus based on motion data
                  const newFocus = Math.round(motionData.focusScore);
                  setHealthData((prev) => ({ ...prev, focus: newFocus }));
                }}
              />
            </GlassCard>

            {/* Wearable Vitals */}
            <GlassCard className="p-6 animate-slideInRight animation-delay-400" depth={2}>
              <WearableVitals />
            </GlassCard>
          </div>
        </div>
        )}

        {/* My Schedule Section */}
        {activeSection === 'schedule' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <GlassCard className="p-6 lg:col-span-2">
              <CalendarLogin onEventsChange={setCalendarEvents} />
            </GlassCard>
            <GlassCard className="p-6">
              <TaskList tasks={tasks} setTasks={setTasks} />
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Schedule Overview</h3>
              <div className="space-y-3">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-sm text-gray-400">Total Events</p>
                  <p className="text-2xl font-bold text-white">{calendarEvents.length}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-sm text-gray-400">Total Tasks</p>
                  <p className="text-2xl font-bold text-white">{tasks.length}</p>
                </div>
              </div>
            </GlassCard>
          </div>
        )}

        {/* Wellness Section */}
        {activeSection === 'wellness' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <WellbeingScore />
            <MorningBriefing />
            <GlassCard className="p-6">
              <HealthInput healthData={healthData} setHealthData={setHealthData} />
            </GlassCard>
            <MovementTracker />
            <HydrationNutrition />
            <MindfulnessMentalHealth />
            <GlassCard className="p-6">
              <PhoneMotion
                onMotionChange={(motionData) => {
                  const newFocus = Math.round(motionData.focusScore);
                  setHealthData((prev) => ({ ...prev, focus: newFocus }));
                }}
              />
            </GlassCard>
            <GlassCard className="p-6">
              <WearableVitals />
            </GlassCard>
            <GlassCard className="p-6 lg:col-span-2 relative z-20">
              <div className="flex items-center space-x-2 mb-4 relative z-20">
                <Switch
                  id="vision-toggle-wellness"
                  checked={isVisionEnabled}
                  onCheckedChange={setIsVisionEnabled}
                  className="relative z-20"
                />
                <Label htmlFor="vision-toggle-wellness" className="text-white cursor-pointer select-none relative z-20">Enable Aura Vision</Label>
              </div>
              <AuraVision
                isEnabled={isVisionEnabled}
                onStateChange={(newState) =>
                  setHealthData((prev) => ({ ...prev, ...newState }))
                }
              />
            </GlassCard>
            <GlassCard className="p-6 lg:col-span-2">
              <LiveEnvironment
                onWeatherDataLoaded={setWeatherData}
                onLocationLoaded={setUserLocation}
              />
            </GlassCard>
          </div>
        )}

        {/* Analytics Section */}
        {activeSection === 'analytics' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="lg:col-span-2">
              <AnalyticsDashboard />
            </div>
            <WellbeingScore />
            <PredictiveInsights />
          </div>
        )}

        {/* Focus Mode Section */}
        {activeSection === 'focus' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="lg:col-span-2">
              <FocusSessions />
            </div>
            <GlassCard className="p-6">
              <TaskList tasks={tasks} setTasks={setTasks} />
            </GlassCard>
            <MovementTracker />
            <HydrationNutrition />
            <MindfulnessMentalHealth />
          </div>
        )}

        {/* AI Insights Section */}
        {activeSection === 'insights' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <MorningBriefing />
            <PredictiveInsights />
            <div className="lg:col-span-2">
              <GlassCard className="p-6">
                <ErrorBoundary>
                  <AuraInsights auraData={auraData} loading={auraLoading} tasks={tasks} />
                </ErrorBoundary>
              </GlassCard>
            </div>
            <div className="lg:col-span-2">
              <AnalyticsDashboard />
            </div>
          </div>
        )}

        {/* Sleep Section */}
        {activeSection === 'sleep' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="lg:col-span-2">
              <SleepOptimization />
            </div>
            <GlassCard className="p-6">
              <WearableVitals />
            </GlassCard>
            <MindfulnessMentalHealth />
            <GlassCard className="p-6 lg:col-span-2">
              <LiveEnvironment
                onWeatherDataLoaded={setWeatherData}
                onLocationLoaded={setUserLocation}
              />
            </GlassCard>
          </div>
        )}

        {/* Settings Section */}
        {activeSection === 'settings' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ThemeCustomizer />
            <DataPrivacy />
            <div className="lg:col-span-2">
              <IntegrationHub />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
