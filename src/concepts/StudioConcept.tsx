import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Zap,
  Clock,
  Users,
  Cpu,
  Check,
  Sparkles,
  Layers,
  Code2,
  Rocket,
  MoveRight,
} from 'lucide-react';
import { ClinicMockup, NextStoreMockup, AiDashboardMockup } from '../components/SiteMockups';
import { CaseId } from '../cases/CaseHeader';

export const StudioConcept: React.FC<{ onOpenCase: (id: CaseId) => void }> = ({ onOpenCase }) => {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F1EA] relative overflow-x-hidden pb-28">
      {/* Film grain & ambient coral glow */}
      <div className="fixed inset-0 studio-noise pointer-events-none z-0" />
      <div
        className="fixed top-[-160px] right-[-120px] w-[560px] h-[560px] rounded-full pointer-events-none z-0 blur-[140px] opacity-25"
        style={{ background: 'radial-gradient(circle, #FF4D1C 0%, rgba(255,77,28,0) 70%)' }}
      />

      {/* Editorial Top Bar */}
      <header className="relative z-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D1C]" />
            <span className="font-display font-extrabold tracking-tight text-sm sm:text-base text-[#F4F1EA]">
              ЕВГЕНИЙ РАБОТАЕВ
            </span>
            <span className="hidden sm:inline-block font-mono text-[10px] text-zinc-500 border-l border-white/15 pl-3">
              WEB × AI PRODUCTION
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-zinc-400">
            <a href="#studio-showcase" className="hover:text-[#F4F1EA] transition-colors">Витрина</a>
            <a href="#studio-compare" className="hover:text-[#F4F1EA] transition-colors">Скорость ×10</a>
            <a href="#studio-packages" className="hover:text-[#F4F1EA] transition-colors">Форматы</a>
            <a href="#studio-contact" className="hover:text-[#F4F1EA] transition-colors">Контакт</a>
          </nav>

          <a
            href="#studio-contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF4D1C] hover:bg-[#ff5f33] text-white text-xs font-display font-bold tracking-tight transition-colors"
          >
            <span>Запустить проект</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <section className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 min-h-[calc(100vh-65px)] flex flex-col justify-center pb-28">
        <h1 className="font-display font-extrabold text-[46px] sm:text-7xl xl:text-[104px] leading-[0.95] tracking-[-0.045em] text-[#F4F1EA] max-w-6xl">Сайты, которые продают. <span className="text-[#FF4D1C]">В 10× быстрее</span> студий.</h1>
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-8 border-t border-white/10 pt-8">
          <p className="text-lg text-zinc-400 max-w-md">Next.js и ИИ вместо раздутого штата и месяцев согласований.</p>
          <a href="#studio-contact" className="self-start inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#FF4D1C] hover:bg-[#ff5f33] text-white font-display font-bold transition-colors">Получить прототип <ArrowUpRight className="w-4 h-4" /></a>
        </div>
        <div className="hidden sm:flex items-center gap-3 mt-16 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600"><span className="w-16 h-px bg-zinc-700" />Листайте</div>
      </section>

      {/* SHOWCASE SECOND SCREEN */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-16">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-8"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4D1C] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Инженерный дизайн · Next.js · ИИ-продакшн</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[0.98] tracking-[-0.035em] text-[#F4F1EA]">Три ниши. <span className="text-[#FF4D1C]">Один уровень</span> исполнения.</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-4 space-y-5"
          >
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Запускаю ваш бизнес в космос с помощью ИИ: создаю сайты на Next.js, переношу проекты с тяжёлого 1С-Битрикс и OpenCart и автоматизирую процессы без агентских наценок.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#studio-contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F4F1EA] hover:bg-white text-zinc-950 font-display font-bold text-sm transition-colors"
              >
                <span>Получить прототип</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#studio-compare"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 hover:border-white/35 text-[#F4F1EA] font-display font-semibold text-sm transition-colors"
              >
                <span>Почему быстрее</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* 3-Screen Architectural Showcase directly in Hero */}
        <motion.div
          id="studio-showcase"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14 }}
          className="grid lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Left Mockup: Clinic */}
          <div onClick={() => onOpenCase('clinic')} className="lg:col-span-4 rounded-2xl bg-[#121216] border border-white/10 p-3.5 flex flex-col justify-between group hover:border-white/30 transition-colors cursor-pointer">
            <div className="h-[235px] sm:h-[250px] rounded-xl overflow-hidden border border-white/10 shadow-2xl group-hover:-translate-y-1 transition-transform duration-300">
              <ClinicMockup />
            </div>
            <div className="pt-3.5 px-1 flex items-center justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">01 / Медицина и услуги</div>
                <div className="font-display font-bold text-sm text-[#F4F1EA] mt-0.5">Клиника + онлайн-запись</div>
              </div>
              <span className="font-display font-bold text-xs text-[#FF4D1C] group-hover:translate-x-0.5 transition-transform">Открыть живое демо ↗</span>
            </div>
          </div>

          {/* Center Elevated Mockup: Next.js E-Commerce */}
          <div onClick={() => onOpenCase('store')} className="lg:col-span-4 rounded-2xl bg-gradient-to-b from-[#FF4D1C]/20 via-[#15151A] to-[#121216] border border-[#FF4D1C]/45 p-3.5 flex flex-col justify-between group shadow-[0_24px_70px_-20px_rgba(255,77,28,0.28)] cursor-pointer">
            <div className="h-[235px] sm:h-[250px] rounded-xl overflow-hidden border border-white/15 shadow-2xl group-hover:-translate-y-1 transition-transform duration-300">
              <NextStoreMockup variant="dark" />
            </div>
            <div className="pt-3.5 px-1 flex items-center justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#FF4D1C]">02 / Миграция 1С-Битрикс</div>
                <div className="font-display font-bold text-sm text-[#F4F1EA] mt-0.5">E-commerce на Next.js</div>
              </div>
              <span className="font-display font-bold text-xs text-[#FF8A65] group-hover:translate-x-0.5 transition-transform">Открыть живое демо ↗</span>
            </div>
          </div>

          {/* Right Mockup: AI Automation */}
          <div onClick={() => onOpenCase('ai')} className="lg:col-span-4 rounded-2xl bg-[#121216] border border-white/10 p-3.5 flex flex-col justify-between group hover:border-white/30 transition-colors cursor-pointer">
            <div className="h-[235px] sm:h-[250px] rounded-xl overflow-hidden border border-white/10 shadow-2xl group-hover:-translate-y-1 transition-transform duration-300">
              <AiDashboardMockup />
            </div>
            <div className="pt-3.5 px-1 flex items-center justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">03 / ИИ-автоматизация</div>
                <div className="font-display font-bold text-sm text-[#F4F1EA] mt-0.5">Каталоги, прайсы и лиды</div>
              </div>
              <span className="font-display font-bold text-xs text-[#FF4D1C] group-hover:translate-x-0.5 transition-transform">Открыть живое демо ↗</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* VISUAL COMPARISON: ORDINARY STUDIO VS EVGENY + AI */}
      <section id="studio-compare" className="relative z-10 border-y border-white/10 bg-[#0D0D10]/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D1C] mb-2">
                01 / Сравнение подхода
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F4F1EA]">
                Обычная студия vs <span className="text-[#FF4D1C]">Евгений + ИИ</span>
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              Вы платите за результат и скорость, а не за аренду офиса, аккаунт-менеджеров и месяцы согласований.
            </p>
          </div>

          {/* Visual Timeline Comparison Cards */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Old Studio */}
            <div className="rounded-3xl bg-[#121216] border border-white/10 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">Обычная веб-студия</span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 font-mono text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    ~ 60 дней
                  </span>
                </div>

                {/* Timeline bars */}
                <div className="space-y-4">
                  {[
                    { label: 'Брифование и КП через менеджеров', dur: '10 дней', pct: '28%' },
                    { label: 'Согласование макетов и правки', dur: '18 дней', pct: '55%' },
                    { label: 'Натяжка на тяжёлую CMS и баги', dur: '24 дня', pct: '85%' },
                    { label: 'Релиз с доплатой за каждую мелочь', dur: '60+ дней', pct: '100%' },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-zinc-400">{row.label}</span>
                        <span className="font-mono text-zinc-500">{row.dur}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                        <div style={{ width: row.pct }} className="h-full rounded-full bg-zinc-700" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                <div className="rounded-xl bg-white/[0.02] border border-white/5 p-3.5">
                  <Users className="w-4 h-4 text-zinc-500 mb-1.5" />
                  <div className="text-xs font-semibold text-zinc-300">Раздутый штат</div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">Сломанный телефон в правках</div>
                </div>
                <div className="rounded-xl bg-white/[0.02] border border-white/5 p-3.5">
                  <Layers className="w-4 h-4 text-zinc-500 mb-1.5" />
                  <div className="text-xs font-semibold text-zinc-300">Медленный стек</div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">Долгая загрузка на телефонах</div>
                </div>
              </div>
            </div>

            {/* Evgeny + AI */}
            <div className="rounded-3xl bg-gradient-to-br from-[#FF4D1C]/15 via-[#141418] to-[#111115] border border-[#FF4D1C]/50 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_24px_80px_-24px_rgba(255,77,28,0.25)]">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D1C] font-semibold">
                    Евгений Работаев + ИИ
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4D1C] text-white font-mono text-xs font-semibold">
                    <Zap className="w-3.5 h-3.5" />
                    5–7 дней · ×10
                  </span>
                </div>

                {/* Compressed fast timeline bars */}
                <div className="space-y-4">
                  {[
                    { label: 'Разбор бизнеса и живой прототип', dur: 'День 1', pct: '18%' },
                    { label: 'Дизайн + сборка на Next.js с ИИ', dur: 'Дни 2–4', pct: '48%' },
                    { label: 'Контент, SEO, формы и ускорение', dur: 'День 5', pct: '72%' },
                    { label: 'Запуск в продакшн · 99/100', dur: 'Готово', pct: '92%' },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-[#F4F1EA] font-medium">{row.label}</span>
                        <span className="font-mono text-[#FF8A65] font-semibold">{row.dur}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          style={{ width: row.pct }}
                          className="h-full rounded-full bg-gradient-to-r from-[#FF4D1C] to-amber-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/15">
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
                  <Cpu className="w-4 h-4 text-[#FF4D1C] mb-1.5" />
                  <div className="text-xs font-semibold text-[#F4F1EA]">ИИ-ускорение</div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">Сложнейшая сборка за дни</div>
                </div>
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
                  <Rocket className="w-4 h-4 text-[#FF4D1C] mb-1.5" />
                  <div className="text-xs font-semibold text-[#F4F1EA]">Прямой контакт</div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">Общаетесь напрямую с мастером</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PACKAGES / FORMATS */}
      <section id="studio-packages" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D1C] mb-2">02 / Форматы работы</div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F4F1EA]">
            Прозрачные решения под задачу
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {[
            {
              num: '01',
              name: 'Быстрый сайт под ключ',
              lead: 'Для запуска нового направления или замены устаревшего сайта, который не приносит заявки.',
              features: [
                'Дизайн и вёрстка на Next.js или конструкторе',
                'Идеальная работа на смартфонах',
                'Формы заявок сразу в Telegram и на почту',
                'Базовая SEO-оптимизация и высокая скорость',
              ],
              featured: false,
            },
            {
              num: '02',
              name: 'Миграция на Next.js',
              lead: 'Перенос сайта с тормозного 1С-Битрикс, OpenCart или WordPress на современный сверхбыстрый стек.',
              features: [
                'Аудит текущей CMS и сохранение SEO-ссылок',
                'Ускорение загрузки до 0.3–0.5 секунды',
                'Чистый код в GitHub и современный UI из Figma',
                'Перенос каталогов, карточек и прайсов с ИИ',
              ],
              featured: true,
            },
            {
              num: '03',
              name: 'ИИ-упаковка и контент',
              lead: 'Автоматизация наполнения, работа с большими Excel-прайсами, графикой и постоянная поддержка.',
              features: [
                'Обработка и генерация карточек товаров',
                'Визуальная графика и баннеры в Photoshop',
                'Поддержка OpenCart, 1С-Битрикс, WordPress',
                'Внедрение ИИ-инструментов под ваши задачи',
              ],
              featured: false,
            },
          ].map((pkg) => (
            <div
              key={pkg.num}
              className={[
                'rounded-3xl p-6 sm:p-8 flex flex-col justify-between border transition-all',
                pkg.featured
                  ? 'bg-[#161519] border-[#FF4D1C]/60 shadow-[0_20px_60px_-24px_rgba(255,77,28,0.3)]'
                  : 'bg-[#111115] border-white/10 hover:border-white/25',
              ].join(' ')}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-[#FF4D1C] font-semibold">{pkg.num}</span>
                  {pkg.featured && (
                    <span className="px-2.5 py-1 rounded-full bg-[#FF4D1C] text-white font-mono text-[10px] font-semibold uppercase">
                      Топ-запрос
                    </span>
                  )}
                </div>
                <h3 className="font-display font-extrabold text-2xl text-[#F4F1EA] mb-2.5">{pkg.name}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">{pkg.lead}</p>

                <div className="divide-y divide-white/10 border-t border-white/10">
                  {pkg.features.map((f) => (
                    <div key={f} className="py-3 flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="w-4 h-4 text-[#FF4D1C] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex items-end justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase text-zinc-500">Стоимость / Срок</div>
                  <div className="font-display font-bold text-lg text-[#F4F1EA] mt-0.5">— / —</div>
                </div>
                <a
                  href="#studio-contact"
                  className={[
                    'inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-display font-bold transition-colors',
                    pkg.featured
                      ? 'bg-[#FF4D1C] hover:bg-[#ff5f33] text-white'
                      : 'bg-white/10 hover:bg-white/20 text-[#F4F1EA]',
                  ].join(' ')}
                >
                  <span>Обсудить</span>
                  <MoveRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDITORIAL BIO & STACK */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-16">
        <div className="rounded-3xl bg-[#111115] border border-white/10 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D1C]">03 / Об авторе</div>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F4F1EA]">
              Евгений Работаев — дизайн-образование + реальный веб-продакшн
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Высшее образование «Прикладная информатика в дизайне». За плечами — коммерческая сборка сайтов, уверенная работа с OpenCart, база 1С-Битрикс и WordPress, перенос вёрстки из Figma, Photoshop, Excel, GitHub и текущая практика миграции сайтов с 1С-Битрикс на Next.js с помощью ИИ.
            </p>
          </div>
          <div className="lg:col-span-6 flex flex-wrap gap-2.5">
            {[
              'Next.js',
              'AI-разработка',
              'Миграция 1С-Битрикс → Next.js',
              'OpenCart',
              'WordPress',
              'Конструкторы сайтов',
              'Figma → Вёрстка',
              'Photoshop',
              'Excel',
              'GitHub',
              'Контент-продакшн',
            ].map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-200"
              >
                <Code2 className="w-3.5 h-3.5 text-[#FF4D1C]" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL FOOTER CONTACT */}
      <footer id="studio-contact" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-10">
        <div className="rounded-3xl bg-[#F4F1EA] text-zinc-950 p-7 sm:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D1C] font-semibold">
              04 / Начнём работу
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-none">
              Скиньте ваш сайт — покажу, как ускорить его в разы.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 min-w-[260px]">
            {[
              { k: 'Telegram', v: '—' },
              { k: 'Email', v: '—' },
              { k: 'Телефон', v: '—' },
              { k: 'Город', v: '—' },
            ].map((item) => (
              <div key={item.k} className="border-t border-zinc-950/20 pt-2.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">{item.k}</div>
                <div className="font-display font-bold text-base text-zinc-950 mt-0.5">{item.v}</div>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};
