import { Loader2, Sparkles } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  variant?: 'default' | 'minimal' | 'premium';
}

export function LoadingState({ message = 'Loading...', variant = 'default' }: LoadingStateProps) {
  if (variant === 'minimal') {
    return (
      <div className="flex items-center justify-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-purple-400" />
        <span className="text-sm text-gray-400">{message}</span>
      </div>
    );
  }

  if (variant === 'premium') {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-6">
        {/* Animated logo */}
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 flex items-center justify-center shadow-2xl shadow-purple-500/50 animate-pulseGlow">
            <Sparkles className="w-10 h-10 text-white animate-pulse" />
          </div>

          {/* Orbital rings */}
          <div className="absolute inset-0 -m-4">
            <div className="w-28 h-28 border-2 border-purple-400/30 rounded-full animate-spin" style={{ animationDuration: '3s' }} />
          </div>
          <div className="absolute inset-0 -m-6">
            <div className="w-32 h-32 border-2 border-cyan-400/20 rounded-full animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }} />
          </div>
        </div>

        {/* Loading text with shimmer */}
        <div className="space-y-2 text-center">
          <p className="text-lg font-semibold text-white animate-pulse">{message}</p>
          <div className="flex gap-1 justify-center">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="flex flex-col items-center justify-center py-8 space-y-4">
      <div className="relative">
        {/* Spinning gradient ring */}
        <div className="w-16 h-16 rounded-full border-4 border-purple-400/20 border-t-purple-400 animate-spin" />

        {/* Inner pulse */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 bg-purple-400/30 rounded-full animate-ping" />
        </div>
      </div>

      <p className="text-sm text-gray-400 font-medium">{message}</p>
    </div>
  );
}

// Skeleton loader for cards
export function SkeletonCard() {
  return (
    <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl animate-pulse">
      <div className="space-y-4">
        <div className="h-4 bg-white/10 rounded-full w-3/4 animate-shimmer" />
        <div className="h-3 bg-white/10 rounded-full w-1/2 animate-shimmer" style={{ animationDelay: '0.1s' }} />
        <div className="h-3 bg-white/10 rounded-full w-2/3 animate-shimmer" style={{ animationDelay: '0.2s' }} />
      </div>
    </div>
  );
}

// Loading overlay for full-page loading
interface LoadingOverlayProps {
  message?: string;
}

export function LoadingOverlay({ message = 'Loading your experience...' }: LoadingOverlayProps) {
  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center">
      <LoadingState message={message} variant="premium" />
    </div>
  );
}
