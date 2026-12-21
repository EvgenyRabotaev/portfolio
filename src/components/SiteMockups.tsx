import React from 'react';
import {
  Zap,
  ShieldCheck,
  ArrowUpRight,
  Search,
  ShoppingBag,
  Sparkles,
  Calendar,
  Star,
  CheckCircle2,
  AlertTriangle,
  Clock,
  TrendingUp,
  Cpu,
  PhoneCall,
} from 'lucide-react';

export const NextStoreMockup: React.FC<{ variant?: 'dark' | 'light'; compact?: boolean }> = ({
  variant = 'dark',
  compact = false,
}) => {
  const isDark = variant === 'dark';

  return (
    <div
      className={[
        'w-full h-full flex flex-col overflow-hidden select-none',
        isDark ? 'bg-[#0A0F1D] text-white' : 'bg-white text-slate-900',
      ].join(' ')}
    >
      <div
        className={[
          'flex items-center justify-between px-3 py-2 border-b text-[10px]',
          isDark ? 'bg-[#0D1324] border-white/10 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500',
        ].join(' ')}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-400/80" />
          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
        </div>
        <div
          className={[
            'flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[9px]',
            isDark ? 'bg-white/5 text-slate-300' : 'bg-white border border-slate-200 text-slate-600',
          ].join(' ')}
        >
          <ShieldCheck className="w-2.5 h-2.5 text-emerald-400" />
          <span>nordic-store.by</span>
        </div>
        <div className="flex items-center gap-1 font-mono text-[9px] text-emerald-400 font-semibold">
          <Zap className="w-2.5 h-2.5" />
          <span>0.28s</span>
        </div>
      </div>

      <div className="flex items-center justify-between px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-[9px] font-bold text-slate-950">
            N
          </div>
          <span className="font-display font-bold text-[11px] tracking-tight">NORDIC STUDIO</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-[9px] opacity-65">
          <span>Каталог</span>
          <span>Интерьеры</span>
          <span>Доставка</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div
            className={[
              'w-5 h-5 rounded-full flex items-center justify-center',
              isDark ? 'bg-white/10' : 'bg-slate-100',
            ].join(' ')}
          >
            <Search className="w-2.5 h-2.5" />
          </div>
          <div className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[9px] font-semibold flex items-center gap-1">
            <ShoppingBag className="w-2.5 h-2.5" />
            <span>2</span>
          </div>
        </div>
      </div>

      <div className="px-3.5 pb-2.5">
        <div
          className={[
            'rounded-xl p-3 relative overflow-hidden border',
            isDark
              ? 'bg-gradient-to-br from-cyan-500/15 via-indigo-500/10 to-slate-900 border-white/10'
              : 'bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white border-slate-800',
          ].join(' ')}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-300 font-mono text-[8px] mb-1.5">
                NEXT.JS EDGE · 99/100
              </span>
              <div className="font-display font-bold text-xs sm:text-sm leading-tight">
                Коллекция 2026
                <br />
                Свет и мебель
              </div>
            </div>
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-tr from-cyan-400/30 via-sky-300/20 to-indigo-400/30 border border-white/20 flex items-center justify-center shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-white/90 to-cyan-200/80 shadow-lg rotate-12" />
            </div>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-3 gap-2 px-3.5 pb-3.5 mt-auto">
          {[
            { name: 'Лампа Halo', tag: 'Хит', price: '420 BYN', grad: 'from-cyan-400/25 to-blue-500/20' },
            { name: 'Кресло Oslo', tag: 'Новинка', price: '1 190 BYN', grad: 'from-violet-400/25 to-indigo-500/20' },
            { name: 'Стол Kube', tag: '-15%', price: '860 BYN', grad: 'from-emerald-400/25 to-teal-500/20' },
          ].map((p) => (
            <div
              key={p.name}
              className={[
                'rounded-lg p-2 border flex flex-col justify-between',
                isDark ? 'bg-white/[0.03] border-white/10' : 'bg-slate-50 border-slate-200/80',
              ].join(' ')}
            >
              <div className={['h-10 rounded-md bg-gradient-to-br mb-1.5 relative', p.grad].join(' ')}>
                <span className="absolute top-1 left-1 px-1 py-0.5 rounded bg-black/40 text-white text-[7px] font-mono">
                  {p.tag}
                </span>
              </div>
              <div className="text-[9px] font-semibold truncate">{p.name}</div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="font-mono text-[8px] opacity-70">{p.price}</span>
                <ArrowUpRight className="w-2.5 h-2.5 text-cyan-400" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const ClinicMockup: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#FAFBFD] text-slate-900 flex flex-col overflow-hidden select-none">
      <div className="flex items-center justify-between px-3 py-2 bg-white border-b border-slate-200/80 text-[9px] text-slate-500">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-slate-300" />
          <span className="w-2 h-2 rounded-full bg-slate-300" />
          <span className="w-2 h-2 rounded-full bg-slate-300" />
        </div>
        <span className="font-mono text-[8.5px] text-slate-500">aura-clinic.by</span>
        <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[8px] font-semibold">
          99/100
        </span>
      </div>

      <div className="flex items-center justify-between px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-full bg-emerald-600 flex items-center justify-center text-white text-[8px] font-bold">
            +
          </div>
          <span className="font-display font-bold text-[10.5px] tracking-tight text-slate-900">AURA DENTAL</span>
        </div>
        <div className="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[8.5px] font-medium">
          Запись онлайн
        </div>
      </div>

      <div className="px-3.5 pb-2">
        <div className="text-[8px] uppercase tracking-wider font-mono text-emerald-700 font-semibold mb-1">
          Цифровая стоматология
        </div>
        <div className="font-display font-extrabold text-[13px] leading-snug text-slate-950 mb-2">
          Улыбка без боли
          <br />
          за один визит
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-white border border-slate-200/80 p-2 shadow-xs">
            <div className="flex items-center gap-1 text-[8px] text-slate-500 mb-1">
              <Calendar className="w-2.5 h-2.5 text-emerald-600" />
              <span>Ближайшее окно</span>
            </div>
            <div className="font-display font-bold text-[10px] text-slate-900">Сегодня, 16:30</div>
            <div className="text-[8px] text-emerald-600 mt-0.5 font-medium">Подтверждение за 1 мин</div>
          </div>
          <div className="rounded-lg bg-emerald-600 text-white p-2 flex flex-col justify-between">
            <div className="flex items-center gap-0.5 text-amber-300">
              <Star className="w-2.5 h-2.5 fill-current" />
              <Star className="w-2.5 h-2.5 fill-current" />
              <Star className="w-2.5 h-2.5 fill-current" />
              <Star className="w-2.5 h-2.5 fill-current" />
              <Star className="w-2.5 h-2.5 fill-current" />
            </div>
            <div className="font-display font-bold text-xs mt-1">4.9 / 5.0</div>
            <div className="text-[8px] text-emerald-100">Онлайн-запись 24/7</div>
          </div>
        </div>
      </div>

      <div className="mt-auto px-3.5 py-2 bg-white border-t border-slate-200/70 flex items-center justify-between text-[8.5px]">
        <span className="text-slate-500 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          ИИ-бот отвечает в Telegram
        </span>
        <span className="font-mono font-semibold text-slate-900">0.31s</span>
      </div>
    </div>
  );
};

export const AiDashboardMockup: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#090D16] text-white flex flex-col overflow-hidden select-none">
      <div className="flex items-center justify-between px-3 py-2 bg-[#0D1322] border-b border-white/10 text-[9px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <Cpu className="w-3 h-3 text-violet-400" />
          <span className="font-mono text-slate-300">AI ENGINE v2.4</span>
        </div>
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-mono text-[8px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          ACTIVE
        </span>
      </div>

      <div className="p-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2.5">
          <div className="flex items-center justify-between text-[8.5px] text-slate-400">
            <span>Обработка лидов</span>
            <TrendingUp className="w-3 h-3 text-cyan-400" />
          </div>
          <div className="font-display font-bold text-base mt-1 text-white">24/7</div>
          <div className="h-1.5 w-full rounded-full bg-white/10 mt-2 overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
          </div>
        </div>
        <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2.5">
          <div className="flex items-center justify-between text-[8.5px] text-slate-400">
            <span>Каталог и SEO</span>
            <Sparkles className="w-3 h-3 text-amber-300" />
          </div>
          <div className="font-display font-bold text-base mt-1 text-white">×8 быстрее</div>
          <div className="text-[8px] text-emerald-400 font-mono mt-1.5">Авто-генерация карточек</div>
        </div>
      </div>

      <div className="px-3 pb-3 mt-auto">
        <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
          <div className="flex items-center justify-between text-[8.5px] text-slate-400 mb-2">
            <span>Динамика заявок с сайта</span>
            <span className="font-mono text-cyan-300">Next.js + AI</span>
          </div>
          <div className="flex items-end gap-1.5 h-12">
            {[28, 36, 44, 52, 68, 75, 92, 100].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col justify-end h-full">
                <div
                  style={{ height: h + '%' }}
                  className={[
                    'w-full rounded-t-sm',
                    i >= 5
                      ? 'bg-gradient-to-t from-cyan-500 to-indigo-400'
                      : 'bg-white/15',
                  ].join(' ')}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const LegacyBitrixMockup: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#ECEEF2] text-[#333333] flex flex-col overflow-hidden select-none font-sans">
      <div className="flex items-center justify-between px-3 py-2 bg-[#D6D9E0] border-b border-[#B8BCC6] text-[10px] text-[#555]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-slate-400" />
          <span className="w-2 h-2 rounded-full bg-slate-400" />
          <span className="w-2 h-2 rounded-full bg-slate-400" />
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 bg-white border border-slate-300 text-[9px] text-rose-700 font-mono">
          <AlertTriangle className="w-2.5 h-2.5" />
          <span>Не защищено · old-shop.by</span>
        </div>
        <div className="flex items-center gap-1 font-mono text-[9px] text-rose-700 font-bold">
          <Clock className="w-2.5 h-2.5" />
          <span>4.2s</span>
        </div>
      </div>

      <div className="bg-gradient-to-b from-[#2B5797] to-[#1D3E6E] text-white px-3 py-2 flex items-center justify-between">
        <div>
          <div className="font-bold text-[11px] tracking-wide">ООО «ТОРГСНАБПЛЮС»</div>
          <div className="text-[8px] text-blue-200">Работаем с 2009 года · 1С-Битрикс 14.5</div>
        </div>
        <div className="text-right text-[8.5px] leading-tight">
          <div className="flex items-center justify-end gap-1 font-bold text-amber-300">
            <PhoneCall className="w-2.5 h-2.5" />
            <span>+375 (17) 000-00-00</span>
          </div>
          <div className="text-[7.5px] underline text-blue-100">Заказать обратный звонок</div>
        </div>
      </div>

      <div className="bg-[#3B69AD] text-white/90 px-2 py-1 flex items-center gap-2 text-[8px] border-b border-[#1D3E6E] overflow-hidden whitespace-nowrap">
        <span className="bg-[#1D3E6E] px-1.5 py-0.5">Главная</span>
        <span>Прайс-лист (XLS)</span>
        <span>О компании</span>
        <span>Новости 2018</span>
        <span>Контакты</span>
      </div>

      <div className="p-3 grid grid-cols-12 gap-2 flex-1">
        <div className="col-span-4 bg-white border border-slate-300 p-2 text-[8px] space-y-1">
          <div className="font-bold bg-slate-200 px-1 py-0.5 text-slate-700">КАТАЛОГ</div>
          <div className="text-blue-800 underline">» Раздел 1 (482)</div>
          <div className="text-blue-800 underline">» Раздел 2 (190)</div>
          <div className="text-blue-800 underline">» Распродажа</div>
          <div className="mt-2 p-1.5 bg-rose-50 border border-rose-300 text-rose-800 font-mono text-[7.5px]">
            PageSpeed: 28/100
            <br />
            Нет мобильной версии
          </div>
        </div>

        <div className="col-span-8 bg-white border border-slate-300 p-2 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-bold text-[#1D3E6E] border-b border-slate-200 pb-1 mb-1.5">
              Добро пожаловать на наш сайт!
            </div>
            <p className="text-[8px] text-slate-600 leading-snug">
              Уважаемые клиенты! Для уточнения актуальных цен скачайте прайс-лист или позвоните менеджеру...
            </p>
          </div>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            <div className="border border-slate-300 p-1.5 bg-slate-50">
              <div className="h-7 bg-slate-200 mb-1 flex items-center justify-center text-[7px] text-slate-500">
                [нет фото]
              </div>
              <div className="text-[8px] font-bold">Товар арт. 4021</div>
              <div className="text-[7.5px] text-rose-700">Цена по запросу</div>
            </div>
            <div className="border border-slate-300 p-1.5 bg-slate-50">
              <div className="h-7 bg-slate-200 mb-1 flex items-center justify-center text-[7px] text-slate-500">
                [загрузка...]
              </div>
              <div className="text-[8px] font-bold">Товар арт. 4022</div>
              <div className="text-[7.5px] text-rose-700">Цена по запросу</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
