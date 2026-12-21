import React from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';

export type CaseId = 'clinic' | 'store' | 'ai';

interface CaseHeaderProps {
  active: CaseId;
  theme?: 'light' | 'dark';
  onBack: () => void;
  onSelectCase: (id: CaseId) => void;
}

const CASE_TABS: { id: CaseId; label: string }[] = [
  { id: 'clinic', label: 'Aura Dental' },
  { id: 'store', label: 'Nordic Studio' },
  { id: 'ai', label: 'AI Engine' },
];

export const CaseHeader: React.FC<CaseHeaderProps> = ({
  active,
  theme = 'light',
  onBack,
  onSelectCase,
}) => {
  const isDark = theme === 'dark';

  return (
    <header
      className={[
        'sticky top-0 z-40 backdrop-blur-xl border-b transition-colors',
        isDark
          ? 'bg-[#060913]/85 border-white/10 text-white'
          : 'bg-white/85 border-slate-200/80 text-slate-900',
      ].join(' ')}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className={[
            'inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-display font-semibold transition-colors cursor-pointer shrink-0',
            isDark
              ? 'bg-white/10 hover:bg-white/15 text-white'
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-900',
          ].join(' ')}
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Вернуться в портфолио</span>
          <span className="sm:hidden">Назад</span>
        </button>

        <div
          className={[
            'hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px]',
            isDark
              ? 'bg-cyan-400/10 border border-cyan-400/20 text-cyan-200'
              : 'bg-slate-100 border border-slate-200/80 text-slate-600',
          ].join(' ')}
        >
          <Sparkles className="w-3 h-3" />
          <span>Интерактивный демо-концепт</span>
        </div>

        <div
          className={[
            'flex items-center gap-1 p-1 rounded-full border',
            isDark ? 'bg-white/[0.04] border-white/10' : 'bg-slate-100/90 border-slate-200/80',
          ].join(' ')}
        >
          {CASE_TABS.map((t) => {
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectCase(t.id)}
                className={[
                  'px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-display font-semibold transition-all cursor-pointer whitespace-nowrap',
                  isActive
                    ? isDark
                      ? 'bg-cyan-300 text-slate-950'
                      : 'bg-slate-950 text-white shadow-xs'
                    : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950',
                ].join(' ')}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
