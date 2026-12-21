import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Rocket,
  Zap,
  ArrowRight,
  Cpu,
  Globe,
  Code2,
  Layers,
  Gauge,
  Send,
  CheckCircle2,
  Terminal,
  Sparkles,
  GitBranch,
  Database,
  PenTool,
  FileSpreadsheet,
} from 'lucide-react';
import { NextStoreMockup, ClinicMockup, AiDashboardMockup } from '../components/SiteMockups';
import { CaseId } from '../cases/CaseHeader';

/**
 * Interactive 3D Canvas: Rotating Orbital Neural Sphere + Starfield + Mouse Glow
 */
const OrbitalCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = Math.max(window.innerHeight, 920);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.tx = e.clientX / Math.max(window.innerWidth, 1);
      mouseRef.current.ty = e.clientY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Generate Fibonacci sphere points
    const numPoints = 110;
    const points: { x: number; y: number; z: number }[] = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < numPoints; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numPoints);
      points.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
      });
    }

    // Background stars
    const stars = Array.from({ length: 95 }, (_, i) => ({
      x: ((i * 197.3) % 100) / 100,
      y: ((i * 313.7) % 100) / 100,
      r: (i % 3) * 0.55 + 0.5,
      a: ((i % 7) + 2) * 0.08,
    }));

    let t = 0;

    const render = () => {
      t += 0.0038;
      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.04;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Ambient mouse-reactive nebula glow
      const gx = width * (0.58 + (mouseRef.current.x - 0.5) * 0.18);
      const gy = height * (0.34 + (mouseRef.current.y - 0.5) * 0.15);
      const glow = ctx.createRadialGradient(gx, gy, 20, gx, gy, Math.max(width * 0.45, 420));
      glow.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
      glow.addColorStop(0.45, 'rgba(99, 102, 241, 0.09)');
      glow.addColorStop(1, 'rgba(4, 6, 12, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Secondary deep glow on left
      const leftGlow = ctx.createRadialGradient(width * 0.18, height * 0.25, 10, width * 0.18, height * 0.25, 440);
      leftGlow.addColorStop(0, 'rgba(34, 211, 238, 0.08)');
      leftGlow.addColorStop(1, 'rgba(4, 6, 12, 0)');
      ctx.fillStyle = leftGlow;
      ctx.fillRect(0, 0, width, height);

      // Stars
      for (const s of stars) {
        const twinkle = s.a + Math.sin(t * 4 + s.x * 20) * 0.08;
        ctx.fillStyle = 'rgba(226, 232, 240, ' + Math.max(0.08, twinkle).toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3D Orbital Sphere positioned behind hero right
      const cx = width >= 1024 ? width * 0.72 : width * 0.5;
      const cy = width >= 1024 ? 420 : 320;
      const radius = width >= 1024 ? Math.min(width * 0.24, 320) : Math.min(width * 0.44, 190);

      const rotY = t + (mouseRef.current.x - 0.5) * 0.65;
      const rotX = 0.28 + (mouseRef.current.y - 0.5) * 0.4;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.22);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.28, radius * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Project sphere points
      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const scale = 640 / (640 - z2 * radius);
        return {
          sx: cx + x1 * radius * scale,
          sy: cy + y2 * radius * scale,
          z: z2,
          scale,
        };
      });

      // Draw neural connections
      ctx.lineWidth = 0.7;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z < -0.35) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = dx * dx + dy * dy;
          if (dist < 4200) {
            const alpha = (1 - dist / 4200) * 0.22 * ((a.z + 1.2) / 2.2);
            ctx.strokeStyle = 'rgba(125, 211, 252, ' + alpha.toFixed(3) + ')';
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const p of projected) {
        const alpha = Math.max(0.12, (p.z + 1.1) / 2.1);
        const r = Math.max(1.1, 2.2 * p.scale * alpha);
        ctx.fillStyle = p.z > 0.35 ? 'rgba(103, 232, 249, ' + alpha.toFixed(2) + ')' : 'rgba(148, 163, 184, ' + (alpha * 0.7).toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-90" />;
};

type MissionKey = 'turnkey' | 'migration' | 'ai';

const MISSIONS: Record<
  MissionKey,
  {
    title: string;
    subtitle: string;
    speedTag: string;
    stack: string[];
    stages: { num: string; name: string; desc: string; time: string }[];
  }
> = {
  turnkey: {
    title: 'Сайт под ключ на Next.js',
    subtitle: 'Лендинг, корпоративный сайт или каталог с мгновенной загрузкой и современным дизайном',
    speedTag: 'В 3–5× быстрее студий',
    stack: ['Next.js', 'Figma', 'AI-ускорение', 'SEO-база'],
    stages: [
      { num: '01', name: 'Разбор ниши и прототип', desc: 'Структура экранов, смыслы и оффер под вашу аудиторию', time: 'День 1' },
      { num: '02', name: 'Дизайн и сборка Next.js', desc: 'Адаптив под мобильные, анимации, идеальная типографика', time: 'Дни 2–3' },
      { num: '03', name: 'ИИ-наполнение и формы', desc: 'Тексты, карточки, заявки сразу в Telegram / почту', time: 'День 4' },
      { num: '04', name: 'Вывод на орбиту', desc: 'Подключение домена, HTTPS, PageSpeed 95–100/100', time: 'Финал' },
    ],
  },
  migration: {
    title: 'Миграция с 1С-Битрикс / OpenCart / WP',
    subtitle: 'Перенос тяжёлого устаревшего сайта на сверхбыстрый Next.js с сохранением SEO и структуры',
    speedTag: 'Ускорение загрузки до 10×',
    stack: ['1С-Битрикс → Next.js', 'OpenCart', 'WordPress', 'GitHub'],
    stages: [
      { num: '01', name: 'Аудит текущей CMS', desc: 'Выявляем тормоза, битые ссылки и узкие места конверсии', time: 'Этап 1' },
      { num: '02', name: 'Архитектура на Next.js', desc: 'Чистый современный фронт без тяжёлого легаси-кода', time: 'Этап 2' },
      { num: '03', name: 'Перенос каталога и SEO', desc: 'Сохранение URL, мета-тегов, редиректов и позиций в поиске', time: 'Этап 3' },
      { num: '04', name: 'Тесты и запуск без простоя', desc: 'Проверка мобильной версии, форм, скорости и аналитики', time: 'Этап 4' },
    ],
  },
  ai: {
    title: 'ИИ-автоматизация и контент-продакшн',
    subtitle: 'Упаковка прайсов, карточек товаров, умные квизы и автоматизация рутины бизнеса с помощью ИИ',
    speedTag: 'Экономия десятков часов',
    stack: ['AI-пайплайны', 'Excel', 'Photoshop', 'Контент'],
    stages: [
      { num: '01', name: 'Карта процессов', desc: 'Находим ручные задачи, которые съедают время команды', time: 'Этап 1' },
      { num: '02', name: 'Сборка ИИ-конвейера', desc: 'Обработка каталогов, Excel-прайсов, описаний и визуала', time: 'Этап 2' },
      { num: '03', name: 'Интеграция на сайт', desc: 'Умные калькуляторы, формы захвата и автоответы', time: 'Этап 3' },
      { num: '04', name: 'Передача и поддержка', desc: 'Документация, обучение и быстрые доработки', time: 'Этап 4' },
    ],
  },
};

export const OrbitConcept: React.FC<{ onOpenCase: (id: CaseId) => void }> = ({ onOpenCase }) => {
  const [mission, setMission] = useState<MissionKey>('migration');
  const [sent, setSent] = useState(false);

  const activeMission = MISSIONS[mission];

  return (
    <div className="min-h-screen bg-[#04060C] text-slate-100 relative overflow-x-hidden pb-28">
      <OrbitalCanvas />

      {/* Top Navigation */}
      <header className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-400 to-indigo-500 p-[1px]">
            <div className="w-full h-full rounded-[11px] bg-[#060A14] flex items-center justify-center font-display font-extrabold text-sm text-cyan-300">
              ER
            </div>
          </div>
          <div>
            <div className="font-display font-bold text-sm tracking-tight text-white">Евгений Работаев</div>
            <div className="font-mono text-[10px] text-cyan-300/80 uppercase tracking-widest">Web × AI Launchpad</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-7 text-sm text-slate-300">
          <a href="#orbit-calc" className="hover:text-cyan-300 transition-colors">Калькулятор</a>
          <a href="#orbit-cases" className="hover:text-cyan-300 transition-colors">Кейсы</a>
          <a href="#orbit-stack" className="hover:text-cyan-300 transition-colors">Стек</a>
          <a href="#orbit-contact" className="hover:text-cyan-300 transition-colors">Контакты</a>
        </div>

        <a
          href="#orbit-contact"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/15 border border-white/15 text-white backdrop-blur-md transition-all"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Обсудить запуск</span>
        </a>
      </header>

      <section className="relative z-10 max-w-5xl mx-auto px-6 min-h-[calc(100vh-84px)] flex flex-col items-center justify-center text-center pb-28">
        <div className="font-mono text-[11px] tracking-[0.3em] uppercase text-cyan-200/60 mb-8">Евгений Работаев · Web × AI</div>
        <h1 className="font-display font-extrabold text-[44px] sm:text-7xl xl:text-[88px] leading-[1.02] tracking-[-0.04em] text-white">Запускаю ваш бизнес <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">в космос</span> с помощью ИИ</h1>
        <p className="mt-7 text-lg sm:text-xl text-slate-400 max-w-xl">Сайты и автоматизация — в разы быстрее и выгоднее студий.</p>
        <div className="mt-10 flex items-center gap-7">
          <a href="#orbit-contact" className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-display font-bold bg-white text-slate-950 shadow-[0_0_40px_rgba(56,189,248,0.35)] hover:shadow-[0_0_60px_rgba(56,189,248,0.55)] transition-all">Обсудить запуск <ArrowRight className="w-4 h-4" /></a>
          <a href="#orbit-calc" className="hidden sm:inline text-sm text-slate-400 hover:text-white transition-colors">Как это работает</a>
        </div>
      </section>

      {/* SECOND SCREEN (former hero) */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 sm:pt-10 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/25 text-cyan-200 font-mono text-[11px] tracking-wide">
              <Rocket className="w-3.5 h-3.5 text-cyan-300" />
              <span>NEXT.JS · ИИ-РАЗРАБОТКА · МИГРАЦИЯ CMS</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.05] tracking-[-0.03em] text-white">
              Скорость, которую видно с первой секунды
            </h2>

            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-xl">
              Создаю сверхбыстрые сайты на Next.js, переношу устаревшие проекты с 1С-Битрикс, OpenCart и WordPress и автоматизирую рутину — в разы быстрее и выгоднее классических веб-студий.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#orbit-calc"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-display font-bold text-sm sm:text-base bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 text-slate-950 shadow-[0_0_32px_rgba(56,189,248,0.35)] hover:shadow-[0_0_44px_rgba(56,189,248,0.55)] transition-all"
              >
                <span>Рассчитать запуск</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#orbit-cases"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-display font-semibold text-sm sm:text-base bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white backdrop-blur-md transition-all"
              >
                <span>Смотреть кейсы</span>
              </a>
            </div>

            {/* Crisp telemetry strip */}
            <div className="grid grid-cols-3 gap-3 pt-4 max-w-lg">
              {[
                { val: '0.3s', label: 'Отклик Next.js' },
                { val: '99/100', label: 'Lighthouse' },
                { val: '×5', label: 'Быстрее студий' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-3 backdrop-blur-md"
                >
                  <div className="font-mono font-semibold text-lg sm:text-xl text-cyan-300">{m.val}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column: Multi-layered visual centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-[560px] lg:max-w-none">
              {/* Outer glow frame */}
              <div className="absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-cyan-500/25 via-indigo-500/15 to-transparent blur-2xl pointer-events-none" />

              {/* Main floating browser mockup */}
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0A0F1D]/95 shadow-[0_28px_80px_-15px_rgba(0,0,0,0.85)] h-[310px] sm:h-[340px]">
                <NextStoreMockup variant="dark" />
              </div>

              {/* Overlapping Glass Telemetry HUD Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="relative sm:absolute sm:-bottom-8 sm:-left-6 mt-4 sm:mt-0 sm:w-[330px] rounded-2xl bg-[#0B1222]/90 backdrop-blur-2xl border border-cyan-300/25 p-4 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)]"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-cyan-300" />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-200">
                      Телеметрия скорости
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] font-semibold">
                    99 / 100
                  </span>
                </div>

                {/* Speed bar 1: Next.js */}
                <div className="space-y-2.5">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-white flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-cyan-300" />
                        Next.js + ИИ
                      </span>
                      <span className="font-mono font-semibold text-emerald-300">0.3s</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '94%' }}
                        transition={{ duration: 1, delay: 0.35 }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300"
                      />
                    </div>
                  </div>

                  {/* Speed bar 2: Legacy Bitrix */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-400">Старый 1С-Битрикс</span>
                      <span className="font-mono text-rose-300">4.1s</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '24%' }}
                        transition={{ duration: 1, delay: 0.45 }}
                        className="h-full rounded-full bg-gradient-to-r from-rose-500/80 to-amber-400/80"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Secondary top-right floating badge */}
              <div className="hidden sm:flex items-center gap-2 absolute -top-4 -right-3 px-3.5 py-2 rounded-xl bg-[#0D1528]/90 backdrop-blur-xl border border-white/15 shadow-xl">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <div>
                  <div className="font-mono text-[10px] text-slate-400 leading-none">УСКОРЕНИЕ ИИ</div>
                  <div className="font-display font-bold text-xs text-white mt-0.5">Сборка без раздутого штата</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTERACTIVE LAUNCH CALCULATOR */}
      <section id="orbit-calc" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="font-mono text-xs text-cyan-300 uppercase tracking-widest mb-2">// 01 · Планировщик миссии</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white">
              Калькулятор запуска проекта
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Выберите задачу — система покажет дорожную карту запуска и стек, на котором соберём решение.
          </p>
        </div>

        {/* Mission Selector Tabs */}
        <div className="grid md:grid-cols-3 gap-3.5 mb-6">
          {(
            [
              { key: 'turnkey', icon: Globe, label: 'Сайт под ключ', tag: 'Next.js · Figma' },
              { key: 'migration', icon: Rocket, label: 'Миграция с Битрикс / CMS', tag: 'Ускорение ×10' },
              { key: 'ai', icon: Cpu, label: 'ИИ-автоматизация', tag: 'Контент · Лиды' },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = mission === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setMission(item.key)}
                className={[
                  'text-left p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden',
                  active
                    ? 'bg-gradient-to-br from-cyan-500/15 via-indigo-500/10 to-[#0B1222] border-cyan-300/50 shadow-[0_0_32px_rgba(56,189,248,0.14)]'
                    : 'bg-white/[0.025] border-white/10 hover:border-white/25 hover:bg-white/[0.04]',
                ].join(' ')}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={[
                      'w-10 h-10 rounded-xl flex items-center justify-center',
                      active ? 'bg-cyan-300 text-slate-950' : 'bg-white/10 text-cyan-200',
                    ].join(' ')}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    {item.tag}
                  </span>
                </div>
                <div className="font-display font-bold text-lg text-white">{item.label}</div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Flight Roadmap Panel */}
        <motion.div
          key={mission}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl bg-[#0A1020]/85 border border-white/12 backdrop-blur-xl p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-300 mb-1.5">
                <Zap className="w-3.5 h-3.5" />
                <span>{activeMission.speedTag}</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white">{activeMission.title}</h3>
              <p className="text-sm text-slate-400 mt-1">{activeMission.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {activeMission.stack.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-mono text-xs text-cyan-200"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6">
            {activeMission.stages.map((st) => (
              <div
                key={st.num}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-semibold text-cyan-300">{st.num}</span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300">
                      {st.time}
                    </span>
                  </div>
                  <div className="font-display font-bold text-base text-white mb-1.5">{st.name}</div>
                  <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-white/10">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div>
                <span className="text-slate-400 text-xs block">Ориентировочный бюджет</span>
                <span className="font-mono text-white font-semibold">—</span>
              </div>
              <div>
                <span className="text-slate-400 text-xs block">Точный срок запуска</span>
                <span className="font-mono text-white font-semibold">—</span>
              </div>
            </div>
            <a
              href="#orbit-contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-display font-bold text-sm bg-cyan-300 hover:bg-cyan-200 text-slate-950 transition-colors"
            >
              <span>Запросить бесплатный прототип</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* VISUAL CASE GALLERY */}
      <section id="orbit-cases" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="mb-10">
          <div className="font-mono text-xs text-cyan-300 uppercase tracking-widest mb-2">// 02 · Витрина решений</div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white">
            Уровень интерфейсов и архитектуры
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {[
            {
              caseId: 'store' as CaseId,
              title: 'E-commerce на Next.js',
              category: 'Миграция с 1С-Битрикс',
              desc: 'Перенос тяжёлого каталога на быстрый фронт Next.js: мгновенные фильтры, мобильная адаптивность и высокий PageSpeed.',
              stack: ['Next.js', 'AI-миграция', '1С-Битрикс'],
              mockup: <NextStoreMockup variant="dark" />,
            },
            {
              caseId: 'clinic' as CaseId,
              title: 'Сайт клиники и онлайн-запись',
              category: 'Редизайн + Конверсия',
              desc: 'Чистый медицинский интерфейс уровня Apple с акцентом на доверие, быструю запись с телефона и ИИ-обработку заявок.',
              stack: ['Figma → Code', 'Next.js', 'Telegram'],
              mockup: <ClinicMockup />,
            },
            {
              caseId: 'ai' as CaseId,
              title: 'ИИ-конвейер для бизнеса',
              category: 'Автоматизация + Контент',
              desc: 'Ускоренное наполнение каталогов, обработка прайсов и интерактивные модули, которые собирают заявки 24/7.',
              stack: ['AI Engine', 'Excel', 'GitHub'],
              mockup: <AiDashboardMockup />,
            },
          ].map((c) => (
            <div
              key={c.title}
              onClick={() => onOpenCase(c.caseId)}
              className="group rounded-3xl bg-[#0A1020]/85 border border-white/12 overflow-hidden flex flex-col hover:border-cyan-300/50 transition-all cursor-pointer"
            >
              <div className="h-60 p-3 bg-gradient-to-b from-white/[0.04] to-transparent border-b border-white/10">
                <div className="w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-xl group-hover:scale-[1.015] transition-transform duration-300">
                  {c.mockup}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                <div>
                  <div className="font-mono text-[11px] text-cyan-300 mb-1.5">{c.category}</div>
                  <h3 className="font-display font-bold text-xl text-white mb-2">{c.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{c.desc}</p>
                </div>
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {c.stack.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white/5 font-mono text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-mono text-slate-400">Демо-концепт</span>
                    <span className="inline-flex items-center gap-1 font-display font-bold text-cyan-300 group-hover:translate-x-0.5 transition-transform">
                      Открыть живое демо ↗
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT & STACK */}
      <section id="orbit-stack" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="rounded-3xl bg-[#0A1020]/85 border border-white/12 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-xs text-cyan-300 uppercase tracking-widest">// 03 · Пилот и стек</div>
            <h2 className="font-display font-extrabold text-3xl text-white">Евгений Работаев</h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Высшее образование по специальности <span className="text-white font-medium">«Прикладная информатика в дизайне»</span>.
              Сочетаю практический опыт в коммерческой веб-разработке (OpenCart, 1С-Битрикс, WordPress, конструкторы, вёрстка из Figma, контент-продакшн) с современным ИИ-ускорением на Next.js.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-200 px-3 py-1.5 rounded-lg bg-cyan-400/10 border border-cyan-400/20">
              <CheckCircle2 className="w-4 h-4 text-cyan-300" />
              <span>Прямая работа без менеджеров и наценок агентств</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { icon: Zap, name: 'Next.js + ИИ', sub: 'Миграция и запуск' },
              { icon: Database, name: 'OpenCart', sub: 'Уверенный опыт' },
              { icon: Layers, name: '1С-Битрикс / WP', sub: 'Аудит и перенос' },
              { icon: PenTool, name: 'Figma → Вёрстка', sub: 'Точный перенос' },
              { icon: Code2, name: 'Конструкторы', sub: 'Быстрые запуски' },
              { icon: GitBranch, name: 'GitHub', sub: 'Контроль версий' },
              { icon: Sparkles, name: 'Photoshop', sub: 'Графика и баннеры' },
              { icon: FileSpreadsheet, name: 'Excel + Контент', sub: 'Каталоги и прайсы' },
              { icon: Terminal, name: 'ИИ-продакшн', sub: 'Ускорение в разы' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 hover:border-cyan-300/35 transition-colors"
                >
                  <Icon className="w-5 h-5 text-cyan-300 mb-2.5" />
                  <div className="font-display font-bold text-sm text-white">{item.name}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{item.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACTS */}
      <section id="orbit-contact" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="rounded-3xl bg-gradient-to-br from-cyan-500/12 via-[#0A1020] to-indigo-500/12 border border-cyan-300/25 p-6 sm:p-10 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="font-mono text-xs text-cyan-300 uppercase tracking-widest">// 04 · Выход на связь</div>
            <h2 className="font-display font-extrabold text-3xl text-white">Готовы к запуску?</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Пришлите ссылку на ваш текущий сайт — сделаю быстрый разбор узких мест и покажу, как можно ускорить и обновить его на Next.js.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { label: 'Telegram', value: '—' },
                { label: 'Email', value: '—' },
                { label: 'Телефон', value: '—' },
                { label: 'Локация', value: '—' },
              ].map((c) => (
                <div key={c.label} className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
                  <div className="font-mono text-[10px] text-slate-400 uppercase">{c.label}</div>
                  <div className="font-display font-semibold text-sm text-white mt-1">{c.value}</div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="lg:col-span-7 rounded-2xl bg-[#070B16]/80 border border-white/10 p-5 sm:p-6 space-y-4"
          >
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                <div className="font-display font-bold text-xl text-white">Запрос сформирован</div>
                <p className="text-sm text-slate-400 max-w-sm">
                  Подключим реальную отправку в Telegram сразу после заполнения контактов.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-xs font-mono text-cyan-300 underline cursor-pointer"
                >
                  Отправить ещё раз
                </button>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">Ваше имя</label>
                    <input
                      type="text"
                      required
                      placeholder="Александр"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-300/60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">Контакт (Telegram / телефон)</label>
                    <input
                      type="text"
                      required
                      placeholder="@username или телефон"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-300/60"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Ссылка на сайт или задача</label>
                  <textarea
                    rows={3}
                    placeholder="Например: перенести интернет-магазин с 1С-Битрикс на Next.js..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-300/60 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-display font-bold text-sm bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 text-slate-950 hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Отправить задачу на разбор</span>
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};
