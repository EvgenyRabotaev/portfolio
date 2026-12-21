import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  MoveHorizontal,
  Search,
  Layers,
  Cpu,
  Send,
  Camera,
  ChevronDown,
  Zap,
  Globe,
  RefreshCw,
  CheckCircle2,
  Gauge,
} from 'lucide-react';
import { LegacyBitrixMockup, NextStoreMockup, ClinicMockup, AiDashboardMockup } from '../components/SiteMockups';
import { CaseId } from '../cases/CaseHeader';

/**
 * Interactive Draggable Before / After Comparison Slider (Mouse + Touch)
 */
const BeforeAfterSlider: React.FC = () => {
  const [percent, setPercent] = useState(46);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(88, Math.max(12, Math.round(raw))));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 font-semibold">
            Интерактивное сравнение · потяните шторку
          </div>
          <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-950">
            До / После миграции на Next.js
          </h3>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono">
          <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-semibold">
            4.2s · 28/100
          </span>
          <span className="text-slate-400">→</span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
            0.28s · 99/100
          </span>
        </div>
      </div>

      {/* Draggable viewport */}
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        className="relative flex-1 min-h-[290px] sm:min-h-[325px] rounded-2xl overflow-hidden border border-slate-200/90 select-none touch-none cursor-ew-resize bg-slate-100"
      >
        {/* Base Layer: AFTER (Modern Next.js Site) */}
        <div className="absolute inset-0">
          <NextStoreMockup variant="light" />
        </div>

        {/* Clipped Layer: BEFORE (Legacy 1C-Bitrix Site) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: 'inset(0 ' + (100 - percent) + '% 0 0)' }}
        >
          <LegacyBitrixMockup />
        </div>

        {/* Corner status pills */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 px-2.5 py-1 rounded-lg bg-slate-900/85 backdrop-blur-md text-white font-mono text-[10px] font-semibold shadow-md">
          БЫЛО · 1С-БИТРИКС
        </div>
        <div className="pointer-events-none absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded-lg bg-emerald-600/95 backdrop-blur-md text-white font-mono text-[10px] font-semibold shadow-md">
          СТАЛО · NEXT.JS + ИИ
        </div>

        {/* Vertical divider line + tactile handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 z-30 w-0.5 bg-white shadow-[0_0_14px_rgba(15,23,42,0.45)]"
          style={{ left: percent + '%' }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-[0_8px_24px_rgba(15,23,42,0.25)] flex items-center justify-center text-slate-900">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Animated Circular SVG PageSpeed Gauge
 */
const ScoreRing: React.FC<{ score: number; label: string; delay?: number }> = ({ score, label, delay = 0 }) => {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-slate-50/90 border border-slate-200/70">
      <div className="relative w-16 h-16 flex items-center justify-center">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 68 68">
          <circle cx="34" cy="34" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="5" />
          <motion.circle
            cx="34"
            cy="34"
            r={radius}
            fill="none"
            stroke="#10B981"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.1, delay, ease: 'easeOut' }}
          />
        </svg>
        <span className="absolute font-mono font-bold text-sm text-slate-950">{score}</span>
      </div>
      <span className="text-[11px] font-medium text-slate-600 mt-1.5 text-center leading-tight">{label}</span>
    </div>
  );
};

const PIPELINE_STEPS = [
  {
    id: 0,
    icon: Search,
    title: '01 · Анализ',
    short: 'Аудит и смыслы',
    detail: 'Разбираю ваш сайт, конкурентов и точки потери заявок на мобильных устройствах.',
  },
  {
    id: 1,
    icon: Layers,
    title: '02 · Дизайн + Next.js',
    short: 'Сборка и скорость',
    detail: 'Переношу вёрстку из Figma на сверхбыстрый Next.js с чистой архитектурой и адаптацией.',
  },
  {
    id: 2,
    icon: Cpu,
    title: '03 · ИИ-контент',
    short: 'Каталоги и тексты',
    detail: 'С помощью ИИ быстро упаковываю прайсы, карточки товаров, SEO-метаданные и визуал.',
  },
  {
    id: 3,
    icon: Send,
    title: '04 · Заявки',
    short: 'Рост конверсии',
    detail: 'Подключаю формы, Telegram-уведомления и аналитику — сайт начинает работать на бизнес.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Зачем переносить сайт с 1С-Битрикс или OpenCart на Next.js?',
    a: 'Старые CMS часто грузятся 3–5 секунд на мобильном интернете, из-за чего клиенты уходят до открытия страницы. Next.js даёт мгновенный отклик 0.3 с, оценки 95–100 в PageSpeed и удобную современную структуру.',
  },
  {
    q: 'Не просядет ли SEO при переезде на новый сайт?',
    a: 'Нет. При миграции сохраняются все важные URL, настраиваются 301-редиректы, переносятся заголовки, мета-теги и микроразметка. За счёт роста скорости поисковики обычно ранжируют сайт лучше.',
  },
  {
    q: 'За счёт чего разработка с ИИ быстрее и выгоднее студий?',
    a: 'Вы работаете напрямую со мной без менеджеров и агентской наценки, а ИИ ускоряет рутину: прототипирование, обработку каталогов и прайсов, генерацию компонентов и контента.',
  },
  {
    q: 'Можно ли начать с небольшого тестового шага?',
    a: 'Да. Пришлите ссылку на текущий сайт — я сделаю короткий аудит и покажу концепт обновлённого первого экрана, чтобы вы увидели уровень работы до старта.',
  },
];

export const BentoConcept: React.FC<{ onOpenCase: (id: CaseId) => void }> = ({ onOpenCase }) => {
  const [activeStep, setActiveStep] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900 relative overflow-x-hidden pb-28">
      {/* Soft Apple/Stripe ambient mesh gradient */}
      <div
        className="fixed inset-x-0 top-0 h-[560px] pointer-events-none z-0 opacity-75"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 20% 0%, rgba(99,102,241,0.12), transparent 70%), radial-gradient(ellipse 60% 50% at 85% 5%, rgba(14,165,233,0.12), transparent 70%)',
        }}
      />

      {/* Crisp Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#F7F8FC]/80 backdrop-blur-xl border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-slate-950 text-white font-display font-extrabold text-xs flex items-center justify-center shadow-sm">
              ER
            </div>
            <span className="font-display font-bold text-sm sm:text-base tracking-tight text-slate-950">
              Евгений Работаев
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#bento-grid" className="hover:text-slate-950 transition-colors">До / После</a>
            <a href="#bento-pipeline" className="hover:text-slate-950 transition-colors">ИИ-конвейер</a>
            <a href="#bento-services" className="hover:text-slate-950 transition-colors">Услуги</a>
            <a href="#bento-faq" className="hover:text-slate-950 transition-colors">FAQ</a>
          </nav>

          <a
            href="#bento-contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-display font-semibold transition-colors shadow-sm"
          >
            <span>Обсудить проект</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <section className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 min-h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center pt-10 pb-28">
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl leading-[1.05] tracking-[-0.035em] text-slate-950">Быстрые сайты и ИИ <span className="bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">для вашего бизнеса</span></h1>
        <p className="mt-5 text-lg text-slate-500 max-w-lg">Переношу старые сайты на Next.js — в 10 раз быстрее.</p>
        <div className="mt-8 flex items-center gap-6">
          <a href="#bento-contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-display font-bold text-sm transition-colors">Получить разбор сайта <ArrowRight className="w-4 h-4" /></a>
          <a href="#bento-grid" className="hidden sm:inline text-sm text-slate-500 hover:text-slate-950">Подробнее</a>
        </div>
        <div className="mt-12 w-full max-w-4xl rounded-3xl bg-white border border-slate-200/80 p-4 sm:p-5 bento-shadow text-left"><BeforeAfterSlider /></div>
      </section>

      {/* MAIN ASYMMETRIC BENTO GRID (Zero bullet lists!) */}
      <section id="bento-grid" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-12">
        <div className="grid lg:grid-cols-12 gap-5">
          {/* BENTO 2 (5 cols): PageSpeed 99/100 Circular SVG Gauges */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 bento-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-600 font-semibold">
                    Google Lighthouse
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-slate-950">
                    Скорость уровня Apple и Stripe
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600">
                  <Gauge className="w-5 h-5" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ScoreRing score={99} label="Скорость" delay={0.05} />
                <ScoreRing score={100} label="Доступность" delay={0.15} />
                <ScoreRing score={100} label="SEO-база" delay={0.25} />
                <ScoreRing score={100} label="Практики" delay={0.35} />
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">Средний отклик сервера (TTFB)</span>
              <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                38 ms · Next.js Edge
              </span>
            </div>
          </div>

          {/* BENTO 3 (7 cols): Live Animated AI Pipeline */}
          <div
            id="bento-pipeline"
            className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 bento-shadow flex flex-col justify-between"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 font-semibold">
                  Как работает процесс
                </div>
                <h3 className="font-display font-extrabold text-xl text-slate-950">
                  Живой ИИ-конвейер запуска
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-mono text-[11px] font-semibold">
                В разы быстрее студий
              </span>
            </div>

            {/* Pipeline Nodes */}
            <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              {/* Animated connecting shimmer bar on desktop */}
              <div className="hidden sm:block absolute top-8 left-8 right-8 h-0.5 bg-slate-200 overflow-hidden z-0">
                <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent animate-flow" />
              </div>

              {PIPELINE_STEPS.map((step) => {
                const Icon = step.icon;
                const isActive = activeStep === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    className={[
                      'relative z-10 text-left p-3.5 rounded-2xl border transition-all cursor-pointer',
                      isActive
                        ? 'bg-slate-950 text-white border-slate-950 shadow-lg'
                        : 'bg-slate-50/90 hover:bg-white text-slate-900 border-slate-200/80',
                    ].join(' ')}
                  >
                    <div
                      className={[
                        'w-9 h-9 rounded-xl flex items-center justify-center mb-3',
                        isActive ? 'bg-indigo-500 text-white' : 'bg-white border border-slate-200 text-indigo-600',
                      ].join(' ')}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="font-mono text-[10px] opacity-70">{step.title}</div>
                    <div className="font-display font-bold text-xs sm:text-sm mt-0.5">{step.short}</div>
                  </button>
                );
              })}
            </div>

            {/* Active step detail box */}
            <div className="rounded-2xl bg-indigo-50/70 border border-indigo-100 p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-display font-bold text-sm text-slate-950">
                  {PIPELINE_STEPS[activeStep].title} — {PIPELINE_STEPS[activeStep].short}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                  {PIPELINE_STEPS[activeStep].detail}
                </p>
              </div>
            </div>
          </div>

          {/* BENTO 4 (5 cols): Evgeny's Profile Card + Photo Slot + Stack Badges */}
          <div className="lg:col-span-12 rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 bento-shadow flex flex-col justify-between">
            <div className="flex items-start gap-4 mb-5">
              {/* Stylish photo slot */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-slate-100 via-indigo-50 to-sky-100 border border-slate-200/90 flex flex-col items-center justify-center text-center p-2 shrink-0">
                <Camera className="w-5 h-5 text-indigo-500 mb-1" />
                <span className="text-[9.5px] font-medium text-slate-600 leading-tight">
                  Фото — добавим утром
                </span>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-indigo-600 font-semibold">
                  Автор и разработчик
                </div>
                <h3 className="font-display font-extrabold text-xl text-slate-950 mt-0.5">
                  Евгений Работаев
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Высшее образование: «Прикладная информатика в дизайне». Опыт коммерческой веб-разработки, миграции с 1С-Битрикс на Next.js с ИИ и контент-продакшна.
                </p>
              </div>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2.5">
                Инструменты и стек
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Next.js',
                  'AI',
                  'Figma',
                  'OpenCart',
                  '1С-Битрикс',
                  'WordPress',
                  'Конструкторы',
                  'Photoshop',
                  'Excel',
                  'GitHub',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/70 text-xs font-medium text-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DEMO CASES BENTO ROW */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-14">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 font-semibold mb-1">
              Живые интерактивные кейсы
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950">
              Попробуйте демо прямо сейчас
            </h2>
          </div>
          <span className="text-xs text-slate-500">Нажмите на любую карточку, чтобы протестировать интерфейс</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {[
            { id: 'clinic' as CaseId, tag: 'Медицина · Запись + ИИ', title: 'Aura Dental', mockup: <ClinicMockup /> },
            { id: 'store' as CaseId, tag: 'E-commerce · Next.js', title: 'Nordic Studio', mockup: <NextStoreMockup variant="light" /> },
            { id: 'ai' as CaseId, tag: 'Автоматизация · CRM', title: 'AI Engine v2.4', mockup: <AiDashboardMockup /> },
          ].map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenCase(item.id)}
              className="group rounded-3xl bg-white border border-slate-200/80 p-4 bento-shadow bento-shadow-hover flex flex-col justify-between cursor-pointer"
            >
              <div className="h-52 rounded-2xl overflow-hidden border border-slate-200/80 mb-4">
                {item.mockup}
              </div>
              <div className="flex items-center justify-between px-1">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{item.tag}</div>
                  <div className="font-display font-extrabold text-base text-slate-950">{item.title}</div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 font-display font-bold text-xs group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  Открыть живое демо ↗
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES BENTO ROW (Zero bullet lists) */}
      <section id="bento-services" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-14">
        <div className="mb-6">
          <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 font-semibold mb-1">
            Услуги
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950">
            Чем я помогаю бизнесу
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              icon: Globe,
              badge: 'Быстрый старт',
              title: 'Сайты и лендинги под ключ',
              desc: 'Современный дизайн, идеальная мобильная версия, высокая конверсия и подключение заявок в Telegram.',
              price: '—',
              time: '—',
            },
            {
              icon: RefreshCw,
              badge: 'Хит · Ускорение ×10',
              title: 'Миграция на Next.js',
              desc: 'Перенос устаревших сайтов с 1С-Битрикс, OpenCart и WordPress на быстрый Next.js с сохранением SEO.',
              price: '—',
              time: '—',
            },
            {
              icon: Zap,
              badge: 'ИИ-продакшн',
              title: 'Контент, прайсы и автоматизация',
              desc: 'Ускоренное наполнение каталогов, работа с Excel и Photoshop, перенос вёрстки из Figma и поддержка.',
              price: '—',
              time: '—',
            },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="rounded-3xl bg-white border border-slate-200/80 p-6 bento-shadow bento-shadow-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 font-mono text-[10px] font-semibold text-slate-600">
                      {s.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-slate-950 mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400 block">Стоимость</span>
                    <span className="font-mono font-bold text-slate-950 text-sm">{s.price}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400 block">Срок</span>
                    <span className="font-mono font-bold text-slate-950 text-sm">{s.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ ACCORDION + CLEAN CONTACT FORM */}
      <section id="bento-faq" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-10">
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: FAQ Accordion */}
          <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-7 bento-shadow">
            <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 font-semibold mb-1">
              Частые вопросы
            </div>
            <h2 className="font-display font-extrabold text-2xl text-slate-950 mb-5">
              По делу и без воды
            </h2>

            <div className="divide-y divide-slate-100">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-3.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display font-bold text-sm sm:text-base text-slate-950">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={[
                          'w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200',
                          isOpen ? 'rotate-180 text-indigo-600' : '',
                        ].join(' ')}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="text-sm text-slate-600 leading-relaxed pt-2.5 pr-6">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Clean Contact & Brief Form */}
          <div
            id="bento-contact"
            className="lg:col-span-6 rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-7 bento-shadow"
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 font-semibold mb-1">
              Контакты и заявка
            </div>
            <h2 className="font-display font-extrabold text-2xl text-slate-950 mb-4">
              Обсудим ваш проект
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
              {[
                { k: 'Telegram', v: '—' },
                { k: 'Email', v: '—' },
                { k: 'Телефон', v: '—' },
                { k: 'Город', v: '—' },
              ].map((c) => (
                <div key={c.k} className="rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2.5">
                  <div className="font-mono text-[10px] text-slate-400">{c.k}</div>
                  <div className="font-display font-bold text-sm text-slate-950 mt-0.5">{c.v}</div>
                </div>
              ))}
            </div>

            {submitted ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <div className="font-display font-bold text-base text-slate-950">Заявка принята</div>
                <p className="text-xs text-slate-600">
                  Подключим реальную доставку сообщений сразу после добавления контактов.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-mono text-indigo-600 underline cursor-pointer"
                >
                  Заполнить снова
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-3.5"
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Ваше имя"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Telegram или телефон"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                  />
                </div>
                <textarea
                  rows={3}
                  placeholder="Ссылка на сайт или короткое описание задачи..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-display font-bold text-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Запросить бесплатный разбор</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
