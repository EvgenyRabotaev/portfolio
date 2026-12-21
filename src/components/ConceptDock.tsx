import React from 'react';
import { motion } from 'framer-motion';
import { Orbit, Layers, LayoutGrid } from 'lucide-react';

export type ConceptId = 'orbit' | 'studio' | 'bento';

interface ConceptDockProps {
  active: ConceptId;
  onChange: (id: ConceptId) => void;
}

const ITEMS: { id: ConceptId; num: string; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'orbit', num: '01', label: 'Орбита', icon: Orbit },
  { id: 'studio', num: '02', label: 'Студия', icon: Layers },
  { id: 'bento', num: '03', label: 'Bento', icon: LayoutGrid },
];

export const ConceptDock: React.FC<ConceptDockProps> = ({ active, onChange }) => {
  const isLight = active === 'bento';

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-3 w-full max-w-fit">
      <nav
        aria-label="Переключатель концептов портфолио"
        className={[
          'flex items-center gap-1 p-1.5 rounded-full backdrop-blur-xl border transition-all duration-300',
          isLight
            ? 'bg-white/85 border-slate-200/90 shadow-[0_12px_36px_-8px_rgba(15,23,42,0.18)]'
            : 'bg-[#0C101B]/80 border-white/15 shadow-[0_16px_44px_-8px_rgba(0,0,0,0.75)]',
        ].join(' ')}
      >
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={[
                'relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer select-none whitespace-nowrap',
                isActive
                  ? isLight
                    ? 'text-white'
                    : active === 'studio'
                    ? 'text-white'
                    : 'text-slate-950'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-950'
                  : 'text-slate-300 hover:text-white',
              ].join(' ')}
            >
              {isActive && (
                <motion.span
                  layoutId="concept-dock-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className={[
                    'absolute inset-0 rounded-full -z-10',
                    active === 'orbit'
                      ? 'bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 shadow-[0_0_24px_rgba(56,189,248,0.45)]'
                      : active === 'studio'
                      ? 'bg-[#FF4D1C] shadow-[0_0_24px_rgba(255,77,28,0.45)]'
                      : 'bg-slate-900 shadow-[0_4px_14px_rgba(15,23,42,0.25)]',
                  ].join(' ')}
                />
              )}
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="font-mono text-[10px] sm:text-[11px] opacity-75">{item.num}</span>
              <span className="font-display font-semibold tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
