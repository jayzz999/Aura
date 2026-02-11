// Task type for the list
export type Task = {
  id: number;
  title: string;
  type: 'deep_work' | 'creative' | 'admin' | 'meeting';
  time?: string;
  completed?: boolean;
  duration?: number; // in minutes
  priority?: 'high' | 'medium' | 'low';
};

// Health data state
export type HealthData = {
  stress: number;
  focus: number;
  energy: 'low' | 'medium' | 'high';
  timestamp?: string;
};

// API response types for the City Status
export type AqiData = {
  location: string;
  aqi: number;
  status: string;
};

export type TrafficData = {
  area: string;
  status: string;
  delay_minutes: number;
};

export type CrowdData = {
  location_name: string;
  density: string;
  capacity_percent: number;
};

// Main AI Response types
export type Recommendation = {
  type?: string;
  message?: string;
  priority?: 'high' | 'medium' | 'low';
};

export type SmartTask = {
  task_id: number;
  title: string;
  suggested_status: string;
  reasoning: string;
  type?: 'deep_work' | 'creative' | 'admin' | 'meeting';
};

export type AuraResponse = {
  recommendations: Recommendation[];
  smart_schedule: SmartTask[];
};

// ===== NEW FEATURE TYPES =====

// Sleep Optimization
export type SleepData = {
  bedtime?: string;
  wakeTime?: string;
  duration?: number; // hours
  quality?: number; // 0-100
  deepSleep?: number; // hours
  remSleep?: number; // hours
  interruptions?: number;
  timestamp?: string;
};

export type SleepRecommendation = {
  suggestedBedtime: string;
  suggestedWakeTime: string;
  reasoning: string;
  sleepQualityPrediction: number; // 0-100
};

// Focus Sessions & Pomodoro
export type FocusSession = {
  id: number;
  taskId?: number;
  startTime: string;
  endTime?: string;
  duration: number; // minutes
  type: 'deep_work' | 'creative' | 'admin';
  breakDuration?: number;
  completed: boolean;
  focusScore?: number; // 0-100
};

export type PomodoroSettings = {
  workDuration: number; // minutes
  shortBreak: number;
  longBreak: number;
  sessionsUntilLongBreak: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
};

// Notifications
export type NotificationSettings = {
  dndDuringFocus: boolean;
  meetingPrepMinutes: number;
  breakReminders: boolean;
  hydrationReminders: boolean;
  postureReminders: boolean;
  sedentaryAlertMinutes: number;
};

export type AppNotification = {
  id: number;
  type: 'info' | 'warning' | 'success' | 'reminder';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionable?: boolean;
  action?: string;
};

// Movement & Exercise
export type MovementData = {
  steps: number;
  activeMinutes: number;
  sedentaryMinutes: number;
  lastMovement?: string;
  exercises?: Exercise[];
};

export type Exercise = {
  id: number;
  type: 'stretch' | 'yoga' | 'walk' | 'workout';
  duration: number;
  timestamp: string;
  caloriesBurned?: number;
};

// Hydration & Nutrition
export type HydrationData = {
  waterIntake: number; // ml
  goal: number; // ml
  lastDrink?: string;
  reminders: boolean;
};

export type NutritionData = {
  meals: Meal[];
  caffeineIntake: number; // mg
  lastCaffeine?: string;
};

export type Meal = {
  id: number;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  time: string;
  description?: string;
  calories?: number;
};

// Mental Health & Mindfulness
export type MoodEntry = {
  id: number;
  timestamp: string;
  mood: 'very_bad' | 'bad' | 'neutral' | 'good' | 'excellent';
  emotions: string[]; // e.g., ['anxious', 'motivated', 'tired']
  note?: string;
};

export type MeditationSession = {
  id: number;
  duration: number; // minutes
  type: 'breathing' | 'guided' | 'mindfulness' | 'body_scan';
  timestamp: string;
  completed: boolean;
};

export type GratitudeEntry = {
  id: number;
  timestamp: string;
  entries: string[]; // 3 things they're grateful for
};

// Analytics
export type DailyAnalytics = {
  date: string;
  avgStress: number;
  avgFocus: number;
  avgEnergy: number;
  sleepQuality: number;
  steps: number;
  tasksCompleted: number;
  focusMinutes: number;
  wellbeingScore: number;
};

export type WeeklyAnalytics = {
  startDate: string;
  endDate: string;
  dailyData: DailyAnalytics[];
  insights: string[];
  topProductiveDay: string;
  avgWellbeingScore: number;
};

export type ProductivityPattern = {
  dayOfWeek: string;
  hour: number;
  avgFocusScore: number;
  avgEnergyLevel: number;
};

// Predictive Intelligence
export type BurnoutRisk = {
  level: 'low' | 'moderate' | 'high' | 'critical';
  score: number; // 0-100
  factors: string[];
  recommendations: string[];
};

export type PerformanceForecast = {
  date: string;
  predictedProductivity: number; // 0-100
  confidence: number; // 0-100
  factors: string[];
};

// Location Intelligence
export type Workspace = {
  id: number;
  name: string;
  type: 'cafe' | 'library' | 'coworking' | 'office' | 'home' | 'outdoor';
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  crowdDensity?: number;
  noiseLevel?: 'quiet' | 'moderate' | 'loud';
  wifiQuality?: number; // 0-100
  rating?: number; // 0-5
  suitableFor: ('deep_work' | 'creative' | 'admin' | 'meeting')[];
};

export type CommuteData = {
  origin: string;
  destination: string;
  duration: number; // minutes
  trafficDelay: number;
  suggestedDeparture: string;
  mode: 'driving' | 'transit' | 'walking' | 'cycling';
};

// Weather Adaptive
export type WeatherCondition = {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
  aqi: number;
  sunrise?: string;
  sunset?: string;
};

export type WeatherSuggestion = {
  type: 'outdoor_activity' | 'indoor_focus' | 'walking_meeting' | 'stay_hydrated';
  message: string;
  priority: 'high' | 'medium' | 'low';
};

// AI Copilot Advanced
export type CopilotAction =
  | 'draft_email'
  | 'draft_presentation'
  | 'draft_report'
  | 'schedule_meeting'
  | 'summarize_meeting'
  | 'prioritize_tasks'
  | 'block_time'
  | 'suggest_break'
  | 'morning_briefing'
  | 'evening_winddown';

export type CopilotRequest = {
  action: CopilotAction;
  context?: Record<string, any>;
  prompt?: string;
};

export type CopilotResponse = {
  action: CopilotAction;
  result: string;
  metadata?: Record<string, any>;
};

export type MorningBriefing = {
  greeting: string;
  weatherSummary: string;
  calendarSummary: string;
  topPriorities: string[];
  wellnessTips: string[];
  estimatedProductivity: number;
};

// Integrations
export type SpotifyTrack = {
  id: string;
  name: string;
  artist: string;
  uri: string;
  isPlaying: boolean;
};

export type SlackStatus = {
  status: 'active' | 'away' | 'dnd' | 'focus';
  emoji?: string;
  text?: string;
  expiresAt?: string;
};

export type TodoistTask = {
  id: string;
  content: string;
  priority: number;
  due?: string;
  projectId?: string;
};

// Customization
export type ThemeMode = 'dark' | 'light' | 'auto';

export type ColorScheme = 'default' | 'blue' | 'green' | 'purple' | 'orange';

export type DashboardLayout = {
  widgets: WidgetConfig[];
};

export type WidgetConfig = {
  id: string;
  type: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  visible: boolean;
};

export type UserPreferences = {
  theme: ThemeMode;
  colorScheme: ColorScheme;
  fontSize: 'small' | 'medium' | 'large';
  dashboardLayout: DashboardLayout;
  notifications: NotificationSettings;
  pomodoro: PomodoroSettings;
  privacy: PrivacySettings;
};

// Privacy & Data
export type PrivacySettings = {
  dataCollection: boolean;
  analytics: boolean;
  locationTracking: boolean;
  cameraUsage: boolean;
  microphoneUsage: boolean;
  localProcessingOnly: boolean;
};

export type DataExport = {
  userId: string;
  exportDate: string;
  healthData: HealthData[];
  tasks: Task[];
  sleepData: SleepData[];
  moodEntries: MoodEntry[];
  analytics: DailyAnalytics[];
};

// Digital Wellbeing Score
export type WellbeingScore = {
  overall: number; // 0-100
  breakdown: {
    sleep: number;
    stress: number;
    focus: number;
    movement: number;
    mindfulness: number;
    nutrition: number;
  };
  trend: 'improving' | 'stable' | 'declining';
  lastUpdated: string;
};

export type WellbeingStreak = {
  current: number; // days
  longest: number;
  lastBroken?: string;
};
