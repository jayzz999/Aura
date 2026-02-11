import { LucideIcon, Sparkles, Zap, Heart, Brain, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  variant?: 'default' | 'wellness' | 'ai' | 'calendar';
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  variant = 'default',
}: EmptyStateProps) {
  // Auto-select icon based on variant if not provided
  const defaultIcons = {
    default: Sparkles,
    wellness: Heart,
    ai: Brain,
    calendar: Calendar,
  };

  const DisplayIcon = Icon || defaultIcons[variant];

  const gradients = {
    default: 'from-purple-400 to-pink-500',
    wellness: 'from-green-400 to-emerald-500',
    ai: 'from-purple-400 to-violet-500',
    calendar: 'from-blue-400 to-cyan-500',
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center space-y-6 animate-fadeIn">
      {/* Animated icon */}
      <div className="relative">
        {/* Pulsing background */}
        <div className={`absolute inset-0 -m-8 bg-gradient-to-br ${gradients[variant]} opacity-20 rounded-full blur-3xl animate-pulse`} />

        {/* Icon container */}
        <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${gradients[variant]} flex items-center justify-center shadow-lg animate-float`}>
          <DisplayIcon className="w-10 h-10 text-white" strokeWidth={2.5} />
        </div>

        {/* Decorative rings */}
        <div className="absolute inset-0 -m-2 border-2 border-white/10 rounded-2xl" />
        <div className="absolute inset-0 -m-4 border border-white/5 rounded-3xl" />
      </div>

      {/* Content */}
      <div className="space-y-2 max-w-md">
        <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
      </div>

      {/* Action button */}
      {actionLabel && onAction && (
        <Button
          onClick={onAction}
          className={`
            px-6 py-3 rounded-xl font-semibold
            bg-gradient-to-r ${gradients[variant]}
            hover:shadow-lg hover:shadow-purple-500/30
            transition-all duration-300
            hover:scale-105
            active:scale-95
            group
          `}
        >
          <span className="flex items-center gap-2">
            <Zap className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
            {actionLabel}
          </span>
        </Button>
      )}

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br ${gradients[variant]} opacity-5 rounded-full blur-2xl`} />
        <div className={`absolute bottom-1/4 right-1/4 w-24 h-24 bg-gradient-to-br ${gradients[variant]} opacity-5 rounded-full blur-2xl`} style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
}

// Specialized empty states
export function NoTasksEmptyState({ onAction }: { onAction: () => void }) {
  return (
    <EmptyState
      variant="ai"
      title="No tasks yet"
      description="Add your first task to get personalized AI recommendations and smart scheduling."
      actionLabel="Add Task"
      onAction={onAction}
    />
  );
}

export function NoDataEmptyState({ message }: { message?: string }) {
  return (
    <EmptyState
      variant="default"
      title="No data available"
      description={message || "We don't have any data to display yet. Start using the app to see insights here!"}
    />
  );
}

export function NoInsightsEmptyState({ onAction }: { onAction: () => void }) {
  return (
    <EmptyState
      variant="ai"
      title="Ready for AI insights?"
      description="Add your tasks and health data to get personalized recommendations powered by AI."
      actionLabel="Get Insights"
      onAction={onAction}
    />
  );
}
