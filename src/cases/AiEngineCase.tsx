import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Sparkles,
  Zap,
  CheckCircle2,
  Send,
  Database,
  MessageSquare,
  Package,
  ArrowRight,
} from 'lucide-react';
import { CaseHeader, CaseId } from './CaseHeader';

interface AiEngineCaseProps {
  onBack: () => void;
  onSelectCase: (id: CaseId) => void;
}

type NicheKey = 'dental' | 'ecom' | 'auto';

const NICHES: Record<
  NicheKey,
  {
    label: string;
    samplePrompt: string;
    crm: { client: string; intent: string; urgency: string; tag: string; estimate: string };
    reply: string;
  }
> = {
  dental: {
    label: 'Стоматология',
    samplePrompt: 'Добрый день, откололся кусок зуба, можно сегодня вечером попасть к терапевту? Сколько примерно стоит?',
    crm: {
      client: 'Входящий лид (сайт / TG)',
      intent: 'Срочный приём · Реставрация зуба',
      urgency: 'Высокая (сегодня вечером)',
      tag: 'Терапия · Горячий лид',
      estimate: 'от 120 BYN',
    },
    reply:
      'Здравствуйте! Понимаю, что ситуация срочная — сегодня есть свободное окно у терапевта в 18:00. Осмотр и восстановление займут около 45 минут (ориентировочно от 120 BYN). Забронировать за вами 18:00?',
  },
  ecom: {
    label: 'Интернет-магазин',
    samplePrompt: 'Интересует кресло Oslo в песочном цвете, есть ли в наличии и доставите ли в Гродно до пятницы?',
    crm: {
      client: 'Покупатель (чат каталога)',
      intent: 'Наличие + доставка · Кресло Oslo (Песочный)',
      urgency: 'Средняя (до пятницы)',
      tag: 'E-commerce · Готов к оплате',
      estimate: '1 190 BYN',
    },
    reply:
      'Добрый день! Кресло Oslo в песочном цвете есть на складе (1 190 BYN). Доставка до Гродно занимает 1–2 дня — успеем привезти уже в четверг. Прислать ссылку на быстрое оформление?',
  },
  auto: {
    label: 'Автосервис',
    samplePrompt: 'Появился стук в передней подвеске на VW Tiguan 2019, нужна диагностика и замена колодок по кругу.',
    crm: {
      client: 'Автовладелец (форма заявки)',
      intent: 'Диагностика подвески + замена колодок · VW Tiguan 2019',
      urgency: 'Плановая (1–2 дня)',
      tag: 'СТО · Комплексный чек',
      estimate: 'Расчёт по VIN',
    },
    reply:
      'Здравствуйте! Запишем ваш VW Tiguan на диагностику подвески и замену колодок — ближайшее окно завтра в 11:00. Если пришлёте VIN, заранее подберём оригинальные и аналоговые колодки с ценами.',
  },
};

const RAW_PRODUCTS = [
  'Кресло Oslo букле песочный 1190 BYN',
  'Торшер Halo LED 3000K чёрный графит 420 BYN',
  'Стол Nord дуб 140x70 рабочий 1380 BYN',
];

export const AiEngineCase: React.FC<AiEngineCaseProps> = ({ onBack, onSelectCase }) => {
  const [tab, setTab] = useState<'leads' | 'seo'>('leads');
  const [niche, setNiche] = useState<NicheKey>('dental');
  const [customText, setCustomText] = useState(NICHES.dental.samplePrompt);
  const [processing, setProcessing] = useState(false);
  const [resultKey, setResultKey] = useState(0);

  // SEO card generator state
  const [rawLine, setRawLine] = useState(RAW_PRODUCTS[0]);
  const [seoGenerated, setSeoGenerated] = useState(true);

  const activeNiche = NICHES[niche];

  const handleSelectNiche = (key: NicheKey) => {
    setNiche(key);
    setCustomText(NICHES[key].samplePrompt);
    setResultKey((k) => k + 1);
  };

  const runSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setResultKey((k) => k + 1);
    }, 360);
  };

  const parsedSeo = (() => {
    const clean = rawLine.trim() || RAW_PRODUCTS[0];
    const priceMatch = clean.match(/d[ds]*s*BYN/i);
    const price = priceMatch ? priceMatch[0] : 'По запросу';
    const titleBase = clean.replace(/d[ds]*s*BYN/i, '').trim();
    return {
      h1: titleBase.charAt(0).toUpperCase() + titleBase.slice(1),
      metaTitle: titleBase + ' — купить с быстрой доставкой | Демо-каталог',
      metaDesc:
        'Закажите ' +
        titleBase +
        ' с гарантией и доставкой. Актуальная цена ' +
        price +
        ', быстрое оформление онлайн.',
      sellingText:
        'Лаконичный дизайн и проверенные материалы для современного интерьера. ' +
        titleBase +
        ' органично вписывается в жилое или коммерческое пространство и рассчитан на долгую ежедневную эксплуатацию.',
      tags: ['В наличии', 'Быстрая доставка', 'Гарантия 24 мес.', price],
    };
  })();

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 pb-16">
      <CaseHeader active="ai" theme="dark" onBack={onBack} onSelectCase={onSelectCase} />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-12">
        {/* Top intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 border-b border-white/10 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300 uppercase tracking-wider mb-2">
              <Cpu className="w-4 h-4" />
              <span>AI Engine v2.4 · Автоматизация заявок и контента</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white">
              ИИ-конвейер для бизнеса
            </h1>
          </div>

          {/* Mode Tabs */}
          <div className="inline-flex p-1 rounded-full bg-white/[0.05] border border-white/10 self-start">
            <button
              type="button"
              onClick={() => setTab('leads')}
              className={[
                'px-4 py-2 rounded-full text-xs sm:text-sm font-display font-semibold transition-all cursor-pointer',
                tab === 'leads' ? 'bg-cyan-300 text-slate-950' : 'text-slate-300 hover:text-white',
              ].join(' ')}
            >
              Разбор заявок + CRM
            </button>
            <button
              type="button"
              onClick={() => setTab('seo')}
              className={[
                'px-4 py-2 rounded-full text-xs sm:text-sm font-display font-semibold transition-all cursor-pointer',
                tab === 'seo' ? 'bg-cyan-300 text-slate-950' : 'text-slate-300 hover:text-white',
              ].join(' ')}
            >
              Генератор SEO-карточки
            </button>
          </div>
        </div>

        {tab === 'leads' ? (
          <div className="space-y-6">
            {/* Input Control Panel */}
            <form
              onSubmit={runSimulation}
              className="rounded-3xl bg-[#0B1122] border border-white/12 p-5 sm:p-7 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-slate-400 mr-1">Ниша:</span>
                  {(Object.keys(NICHES) as NicheKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectNiche(key)}
                      className={[
                        'px-3.5 py-1.5 rounded-full text-xs font-display font-semibold transition-all cursor-pointer',
                        niche === key
                          ? 'bg-white text-slate-950'
                          : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10',
                      ].join(' ')}
                    >
                      {NICHES[key].label}
                    </button>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Среднее время разбора: 0.4s</span>
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Введите тестовое сообщение клиента..."
                  className="flex-1 px-4 py-3.5 rounded-2xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-300/60"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-300 to-indigo-300 text-slate-950 font-display font-bold text-sm hover:opacity-95 transition-opacity cursor-pointer shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{processing ? 'Анализирую...' : 'Запустить ИИ-разбор'}</span>
                </button>
              </div>
            </form>

            {/* 3 Structured Output Panels */}
            <motion.div
              key={resultKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="grid lg:grid-cols-3 gap-5"
            >
              {/* Panel 1: CRM Structured Extraction */}
              <div className="rounded-3xl bg-[#0B1122] border border-white/12 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs uppercase tracking-wider">
                    <Database className="w-4 h-4" />
                    <span>01 · Карточка CRM</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-mono text-[10px]">
                    JSON READY
                  </span>
                </div>
                <div className="divide-y divide-white/10 text-sm">
                  {[
                    { k: 'Источник', v: activeNiche.crm.client },
                    { k: 'Суть запроса', v: customText === activeNiche.samplePrompt ? activeNiche.crm.intent : customText.slice(0, 64) },
                    { k: 'Срочность', v: activeNiche.crm.urgency },
                    { k: 'Тег воронки', v: activeNiche.crm.tag },
                    { k: 'Оценка чека', v: activeNiche.crm.estimate },
                  ].map((row) => (
                    <div key={row.k} className="py-2.5 flex flex-col gap-0.5">
                      <span className="font-mono text-[10px] uppercase text-slate-500">{row.k}</span>
                      <span className="text-slate-100 font-medium">{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Panel 2: Instant Client Reply */}
              <div className="rounded-3xl bg-gradient-to-b from-cyan-500/10 to-[#0B1122] border border-cyan-300/30 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs uppercase tracking-wider">
                      <MessageSquare className="w-4 h-4" />
                      <span>02 · Ответ клиенту</span>
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">Telegram / Чат</span>
                  </div>
                  <div className="rounded-2xl bg-[#070B16] border border-white/10 p-4 text-sm text-slate-200 leading-relaxed">
                    {activeNiche.reply}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-300 font-mono">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Отправляется клиенту за 1–2 секунды</span>
                </div>
              </div>

              {/* Panel 3: Pipeline Actions */}
              <div className="rounded-3xl bg-[#0B1122] border border-white/12 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-violet-300 font-mono text-xs uppercase tracking-wider">
                    <Send className="w-4 h-4" />
                    <span>03 · Действия системы</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      'Создана сделка в CRM с заполненными полями',
                      'Уведомление менеджеру в Telegram с кнопкой «Взять»',
                      'Автонапоминание через 2 часа, если клиент не ответил',
                      'Запись статистики в Google Sheets / аналитику',
                    ].map((act) => (
                      <div
                        key={act}
                        className="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="font-mono text-[11px] text-slate-400 pt-2 border-t border-white/10">
                  Ни один ночной или выходной лид не теряется
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          /* TAB 2: SEO PRODUCT CARD GENERATOR */
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 rounded-3xl bg-[#0B1122] border border-white/12 p-6 space-y-5">
              <div>
                <div className="font-mono text-xs text-cyan-300 uppercase tracking-wider mb-1">
                  Исходная строка из прайса / Excel
                </div>
                <p className="text-xs text-slate-400">
                  Выберите пример или введите любую позицию — ИИ соберёт готовую SEO-карточку для каталога.
                </p>
              </div>

              <div className="space-y-2">
                {RAW_PRODUCTS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setRawLine(item);
                      setSeoGenerated(true);
                    }}
                    className={[
                      'w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-mono transition-colors cursor-pointer',
                      rawLine === item
                        ? 'bg-cyan-400/15 border-cyan-300/50 text-cyan-200'
                        : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.06]',
                    ].join(' ')}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="space-y-3 pt-2 border-t border-white/10">
                <input
                  type="text"
                  value={rawLine}
                  onChange={(e) => setRawLine(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-300/60"
                />
                <button
                  type="button"
                  onClick={() => setSeoGenerated(true)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-300 hover:bg-cyan-200 text-slate-950 font-display font-bold text-sm cursor-pointer transition-colors"
                >
                  <span>Сгенерировать SEO-карточку</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[#0B1122] border border-cyan-300/30 p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-300 uppercase tracking-wider">
                  <Package className="w-4 h-4" />
                  <span>Готовая карточка для Next.js / OpenCart</span>
                </div>
                {seoGenerated && (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 font-mono text-[10px]">
                    SEO 100/100
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <div className="font-mono text-[10px] uppercase text-slate-500">Заголовок H1</div>
                  <h2 className="font-display font-extrabold text-2xl text-white mt-0.5">{parsedSeo.h1}</h2>
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase text-slate-500">Продающее описание</div>
                  <p className="text-sm text-slate-300 leading-relaxed mt-1">{parsedSeo.sellingText}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {parsedSeo.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 font-mono text-xs text-cyan-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#070B16] border border-white/10 p-4 space-y-2 text-xs">
                  <div>
                    <span className="font-mono text-slate-500">Meta Title: </span>
                    <span className="text-slate-200">{parsedSeo.metaTitle}</span>
                  </div>
                  <div>
                    <span className="font-mono text-slate-500">Meta Description: </span>
                    <span className="text-slate-300">{parsedSeo.metaDesc}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
