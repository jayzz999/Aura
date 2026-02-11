import {
  LayoutDashboard,
  Calendar,
  Heart,
  Bot,
  BarChart3,
  Settings,
  Brain,
  Moon,
  Timer,
  Sparkles,
  Activity,
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  activeSection?: string;
  onNavigate?: (section: string) => void;
}

const Sidebar = ({ activeSection = 'dashboard', onNavigate }: SidebarProps) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  // Streamlined navigation - reduced from 9 to 6 core items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'from-purple-400 to-purple-600' },
    { id: 'copilot', label: 'AI Copilot', icon: Bot, color: 'from-cyan-400 to-cyan-600' },
    { id: 'wellness', label: 'Wellness', icon: Heart, color: 'from-pink-400 to-pink-600' },
    { id: 'focus', label: 'Focus Mode', icon: Timer, color: 'from-blue-400 to-blue-600' },
    { id: 'insights', label: 'Insights', icon: Brain, color: 'from-violet-400 to-violet-600' },
    { id: 'settings', label: 'Settings', icon: Settings, color: 'from-gray-400 to-gray-600' },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-r border-white/[0.08] text-white flex flex-col z-50 backdrop-blur-xl">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-cyan-500/5 animate-breathe opacity-50" />

      {/* Header */}
      <div className="relative p-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/50 animate-pulseGlow">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-gradient-animate tracking-tight">
              AURA
            </h1>
            <p className="text-[10px] text-gray-400 tracking-wider uppercase font-medium">AI Assistant</p>
          </div>
        </div>

        {/* Decorative glow */}
        <div className="absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto relative">
        <ul className="space-y-1.5">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const isHovered = hoveredItem === item.id;

            return (
              <li
                key={item.id}
                className="animate-slideInLeft"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <button
                  onClick={() => onNavigate?.(item.id)}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl
                    transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                    relative overflow-hidden group
                    ${isActive
                      ? 'bg-white/[0.12] text-white shadow-lg border border-white/[0.15]'
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.06] border border-transparent'
                    }
                  `}
                  aria-label={`Navigate to ${item.label}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {/* Active indicator gradient */}
                  {isActive && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-10 animate-shimmer`} />
                  )}

                  {/* Icon with color on active/hover */}
                  <div className={`
                    relative z-10 p-1.5 rounded-lg transition-all duration-300
                    ${isActive || isHovered ? `bg-gradient-to-br ${item.color}` : 'bg-transparent'}
                  `}>
                    <Icon
                      size={18}
                      className={`
                        transition-all duration-300
                        ${isActive || isHovered ? 'text-white' : 'text-gray-400 group-hover:text-white'}
                      `}
                      strokeWidth={2.5}
                    />
                  </div>

                  {/* Label */}
                  <span className={`
                    relative z-10 font-semibold text-sm tracking-wide transition-all duration-300
                    ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}
                  `}>
                    {item.label}
                  </span>

                  {/* Active indicator bar */}
                  {isActive && (
                    <div className={`absolute right-2 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${item.color} animate-pulse`} />
                  )}

                  {/* Hover glow */}
                  <div className={`
                    absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 blur-xl
                    transition-opacity duration-500
                    ${isHovered ? 'opacity-20' : ''}
                  `} />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Status indicator */}
        <div className="mt-6 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-semibold text-gray-400 tracking-wide uppercase">System Status</span>
          </div>
          <p className="text-xs text-gray-500">All systems operational</p>
        </div>
      </nav>

      {/* Footer */}
      <div className="relative p-4 border-t border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Activity className="w-3 h-3 animate-pulse text-purple-400" />
          <span>Powered by AI</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
