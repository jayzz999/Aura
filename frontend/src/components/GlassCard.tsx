// In src/components/GlassCard.tsx
import React from 'react';
import { cn } from '@/lib/utils'; // Import the cn utility from shadcn

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  depth?: 1 | 2 | 3; // New: depth levels for visual hierarchy
  interactive?: boolean; // New: enhanced interactivity
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = false,
  depth = 1,
  interactive = false,
}: GlassCardProps) {
  // Depth-based styling for premium hierarchy
  const depthStyles = {
    1: 'bg-white/[0.03] border-white/[0.08] backdrop-blur-xl',
    2: 'bg-white/[0.06] border-white/[0.15] backdrop-blur-2xl shadow-xl',
    3: 'bg-white/[0.09] border-white/[0.25] backdrop-blur-3xl shadow-2xl',
  };

  const hoverStyles = {
    1: 'hover:bg-white/[0.08] hover:border-white/[0.15]',
    2: 'hover:bg-white/[0.10] hover:border-white/[0.22]',
    3: 'hover:bg-white/[0.13] hover:border-white/[0.30]',
  };

  return (
    <div
      className={cn(
        'rounded-2xl border relative overflow-hidden group',
        depthStyles[depth],
        'transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',

        // Hover effects
        hover && [
          hoverStyles[depth],
          'hover:shadow-[0_8px_32px_rgba(168,85,247,0.15)]',
          'hover:scale-[1.01]',
          'hover:-translate-y-0.5',
        ],

        // Interactive enhancement
        interactive && [
          'cursor-pointer',
          'active:scale-[0.99]',
          'active:translate-y-0',
        ],

        // Glow effect
        glow && [
          'ring-1 ring-purple-400/30',
          'shadow-[0_0_30px_rgba(168,85,247,0.3)]',
        ],

        // Gradient overlay on hover
        'before:absolute before:inset-0',
        'before:bg-gradient-to-br before:from-purple-500/[0.05] before:via-transparent before:to-cyan-500/[0.05]',
        'before:opacity-0 before:transition-opacity before:duration-500',
        'hover:before:opacity-100',

        // Shimmer effect on top border
        'after:absolute after:top-0 after:left-0 after:right-0 after:h-px',
        'after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent',
        'after:opacity-0 after:transition-opacity after:duration-500',
        'hover:after:opacity-100',

        className
      )}
    >
      {/* Inner glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Corner accent */}
      {depth >= 2 && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      )}
    </div>
  );
}
