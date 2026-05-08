
import React from 'react';
import { useAudio } from '../AudioContext';
import { Home, Layers, Settings, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BottomNav: React.FC = () => {
  const { state, setActiveTab } = useAudio();

  const tabs = [
    { id: 'player', icon: Home, label: 'Zen' },
    { id: 'profiles', icon: Activity, label: 'Profiles' },
    { id: 'settings', icon: Settings, label: 'System' },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-white/10 safe-bottom z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = state.activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full transition-all duration-300",
                isActive ? "text-[var(--color-zen-ink-light)] dark:text-[var(--color-zen-ink-dark)]" : "text-[var(--color-zen-accent)] opacity-50"
              )}
            >
              <div className="relative">
                <tab.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-current"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </div>
              <span className="text-[10px] font-medium mt-1 uppercase tracking-widest">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
