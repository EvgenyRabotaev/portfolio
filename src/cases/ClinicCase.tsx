import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
  Send,
  ShieldCheck,
  Bot,
  Stethoscope,
  RefreshCw,
} from 'lucide-react';
import { CaseHeader, CaseId } from './CaseHeader';

interface ClinicCaseProps {
  onBack: () => void;
  onSelectCase: (id: CaseId) => void;
}

const SERVICES = [
  { id: 'therapy', name: 'Терапия и диагностика', duration: '45 мин', price: 'от 95 BYN', desc: 'Осмотр, 3D-снимок и план лечения без боли' },
  { id: 'hygiene', name: 'Профессиональная гигиена', duration: '50 мин', price: '160 BYN', desc: 'Ультразвук, AirFlow и полировка эмали' },
  { id: 'implant', name: 'Имплантация (консультация)', duration: '40 мин', price: 'Бесплатно', desc: 'Компьютерное планирование и расчёт этапов' },
  { id: 'whiten', name: 'Эстетическое отбеливание', duration: '60 мин', price: '390 BYN', desc: 'Бережное осветление эмали на 4–6 тонов' },
];

const DOCTORS = [
  { id: 'd1', name: 'Анна Соколова', role: 'Стоматолог-терапевт', initials: 'АС', exp: 'Стаж 9 лет' },
  { id: 'd2', name: 'Дмитрий Волков', role: 'Хирург-имплантолог', initials: 'ДВ', exp: 'Стаж 12 лет' },
  { id: 'd3', name: 'Елена Морозова', role: 'Гигиенист-эстетист', initials: 'ЕМ', exp: 'Стаж 7 лет' },
];

const DATES = [
  { id: 'today', label: 'Сегодня', sub: '22 дек' },
  { id: 'tomorrow', label: 'Завтра', sub: '23 дек' },
  { id: 'wed', label: 'Среда', sub: '24 дек' },
  { id: 'thu', label: 'Четверг', sub: '25 дек' },
];

const SLOTS = ['10:00', '11:30', '13:00', '15:30', '16:30', '18:00'];

const QUICK_QA: { q: string; a: string }[] = [
  {
    q: 'Больно ли делать гигиену?',
    a: 'Нет, процедура проходит комфортно: используется тёплая вода AirFlow и мягкий ультразвук. При чувствительной эмали наносим гель-анестетик.',
  },
  {
    q: 'Сколько длится приём?',
    a: 'Стандартная диагностика или гигиена занимает 45–50 минут. Время фиксируется в календаре — без очередей в холле.',
  },
  {
    q: 'Есть ли рассрочка на имплантацию?',
    a: 'Да, в демо-клинике предусмотрена поэтапная оплата на 3–6 месяцев. Точный расчёт врач выдаёт сразу после 3D-снимка.',
  },
  {
    q: 'Как подтверждается запись?',
    a: 'Сразу после оформления приходит сообщение в Telegram с датой, именем врача и напоминанием за 2 часа до визита.',
  },
];

export const ClinicCase: React.FC<ClinicCaseProps> = ({ onBack, onSelectCase }) => {
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [doctorId, setDoctorId] = useState(DOCTORS[0].id);
  const [dateId, setDateId] = useState(DATES[0].id);
  const [slot, setSlot] = useState('16:30');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [booked, setBooked] = useState(false);

  const [messages, setMessages] = useState<{ role: 'bot' | 'user'; text: string }[]>([
    {
      role: 'bot',
      text: 'Здравствуйте! Я ИИ-ассистент Aura Dental. Выберите быстрый вопрос ниже или напишите свой — отвечу за секунду.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  const activeService = SERVICES.find((s) => s.id === serviceId)!;
  const activeDoctor = DOCTORS.find((d) => d.id === doctorId)!;
  const activeDate = DATES.find((d) => d.id === dateId)!;

  const askBot = (question: string, presetAnswer?: string) => {
    const clean = question.trim();
    if (!clean) return;
    const reply =
      presetAnswer ||
      'Спасибо за вопрос! В рабочей версии сайта ИИ-ассистент отвечает по прайсу вашей клиники, подбирает свободное окно и сразу передаёт заявку администратору в Telegram.';
    setMessages((prev) => [...prev, { role: 'user', text: clean }, { role: 'bot', text: reply }]);
    setChatInput('');
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-slate-900 pb-16">
      <CaseHeader active="clinic" theme="light" onBack={onBack} onSelectCase={onSelectCase} />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-12">
        {/* Clean Brand Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200/80 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-700 font-mono text-xs uppercase tracking-wider font-semibold mb-2">
              <Stethoscope className="w-4 h-4" />
              <span>Aura Dental · Цифровая стоматология (демо)</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-slate-950">
              Онлайн-запись за 30 секунд
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Next.js · Отклик 0.31s · Адаптив 100%</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Interactive Booking System */}
          <div className="lg:col-span-8 rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-8 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08)]">
            {booked ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center max-w-md mx-auto space-y-5"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[11px] font-semibold mb-2">
                    Интерактивный демо-концепт
                  </span>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950">
                    Заявка сформирована (демо)
                  </h2>
                  <p className="text-sm text-slate-500 mt-1.5">
                    В реальном проекте уведомление мгновенно улетает в Telegram администратора и в CRM клиники.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-left space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Услуга</span>
                    <span className="font-semibold text-slate-950">{activeService.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Специалист</span>
                    <span className="font-semibold text-slate-950">{activeDoctor.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Дата и время</span>
                    <span className="font-mono font-semibold text-emerald-700">
                      {activeDate.label} ({activeDate.sub}), {slot}
                    </span>
                  </div>
                  {patientName && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Пациент</span>
                      <span className="font-semibold text-slate-950">{patientName}</span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setBooked(false)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Попробовать другую запись</span>
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBooked(true);
                }}
                className="space-y-7"
              >
                {/* Step 1: Service */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                    01 · Выберите услугу
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {SERVICES.map((srv) => {
                      const active = srv.id === serviceId;
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => setServiceId(srv.id)}
                          className={[
                            'text-left p-4 rounded-2xl border transition-all cursor-pointer',
                            active
                              ? 'bg-emerald-50/70 border-emerald-500 shadow-xs'
                              : 'bg-slate-50/60 hover:bg-white border-slate-200/80',
                          ].join(' ')}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-display font-bold text-sm text-slate-950">{srv.name}</span>
                            <span className="font-mono text-xs font-semibold text-emerald-700 shrink-0">
                              {srv.price}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed">{srv.desc}</p>
                          <div className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                            <Clock className="w-3 h-3" />
                            <span>{srv.duration}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Doctor */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                    02 · Выберите врача
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {DOCTORS.map((doc) => {
                      const active = doc.id === doctorId;
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => setDoctorId(doc.id)}
                          className={[
                            'flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer',
                            active
                              ? 'bg-slate-950 text-white border-slate-950 shadow-sm'
                              : 'bg-white hover:bg-slate-50 border-slate-200/80 text-slate-900',
                          ].join(' ')}
                        >
                          <div
                            className={[
                              'w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-xs shrink-0',
                              active ? 'bg-emerald-500 text-white' : 'bg-emerald-50 text-emerald-700',
                            ].join(' ')}
                          >
                            {doc.initials}
                          </div>
                          <div className="min-w-0">
                            <div className="font-display font-bold text-xs sm:text-sm truncate">{doc.name}</div>
                            <div className={['text-[11px] truncate', active ? 'text-slate-300' : 'text-slate-500'].join(' ')}>
                              {doc.role}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Date & Slot */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>03 · Дата</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {DATES.map((d) => {
                        const active = d.id === dateId;
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setDateId(d.id)}
                            className={[
                              'py-2.5 px-3 rounded-xl border text-left transition-all cursor-pointer',
                              active
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-slate-50 hover:bg-white border-slate-200 text-slate-800',
                            ].join(' ')}
                          >
                            <div className="font-display font-bold text-xs">{d.label}</div>
                            <div className={['font-mono text-[10px]', active ? 'text-emerald-100' : 'text-slate-400'].join(' ')}>
                              {d.sub}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>04 · Свободное время</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {SLOTS.map((t) => {
                        const active = t === slot;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSlot(t)}
                            className={[
                              'py-2.5 rounded-xl border font-mono text-xs font-semibold transition-all cursor-pointer',
                              active
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-slate-50 hover:bg-white border-slate-200 text-slate-800',
                            ].join(' ')}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Step 4: Contact & Submit */}
                <div className="pt-4 border-t border-slate-100 space-y-3.5">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Ваше имя (для демо)"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white"
                    />
                    <input
                      type="text"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="Телефон или @telegram"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs text-slate-500">
                      Выбрано: <span className="font-semibold text-slate-900">{activeService.name}</span> ·{' '}
                      <span className="font-mono text-emerald-700 font-semibold">
                        {activeDate.label}, {slot}
                      </span>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-sm shadow-[0_10px_24px_-8px_rgba(5,150,105,0.5)] transition-all cursor-pointer"
                    >
                      <span>Записаться на приём</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: Built-in AI Clinic Assistant */}
          <div className="lg:col-span-4 rounded-3xl bg-white border border-slate-200/80 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08)] flex flex-col overflow-hidden h-[580px]">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-slate-950">ИИ-ассистент клиники</div>
                  <div className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Отвечает 24/7
                  </div>
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-emerald-600" />
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, idx) => (
                <div key={idx} className={['flex', m.role === 'user' ? 'justify-end' : 'justify-start'].join(' ')}>
                  <div
                    className={[
                      'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed',
                      m.role === 'user'
                        ? 'bg-slate-950 text-white rounded-br-sm'
                        : 'bg-slate-100 text-slate-800 rounded-bl-sm',
                    ].join(' ')}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick question chips */}
            <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/50">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Быстрые вопросы
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_QA.map((qa) => (
                  <button
                    key={qa.q}
                    type="button"
                    onClick={() => askBot(qa.q, qa.a)}
                    className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-[11px] font-medium text-slate-700 transition-colors cursor-pointer text-left"
                  >
                    {qa.q}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                askBot(chatInput);
              }}
              className="p-3 border-t border-slate-100 flex items-center gap-2 bg-white"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Задайте свой вопрос..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                aria-label="Отправить"
                className="w-9 h-9 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};
