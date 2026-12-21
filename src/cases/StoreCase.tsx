import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ShoppingBag,
  Zap,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { CaseHeader, CaseId } from './CaseHeader';

interface StoreCaseProps {
  onBack: () => void;
  onSelectCase: (id: CaseId) => void;
}

type Category = 'Все' | 'Свет' | 'Кресла' | 'Столы' | 'Декор';

interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'Все'>;
  price: number;
  tag?: string;
  colors: { name: string; hex: string; bg: string }[];
  shape: 'lamp' | 'chair' | 'table' | 'vase';
}

const PRODUCTS: Product[] = [
  {
    id: 'halo-lamp',
    name: 'Торшер Halo LED',
    category: 'Свет',
    price: 420,
    tag: 'Хит',
    shape: 'lamp',
    colors: [
      { name: 'Графит', hex: '#1E293B', bg: 'from-slate-800 to-slate-950' },
      { name: 'Латунь', hex: '#D97706', bg: 'from-amber-400 to-amber-600' },
      { name: 'Молочный', hex: '#E2E8F0', bg: 'from-slate-100 to-slate-300' },
    ],
  },
  {
    id: 'oslo-chair',
    name: 'Кресло Oslo Букле',
    category: 'Кресла',
    price: 1190,
    tag: 'Новинка',
    shape: 'chair',
    colors: [
      { name: 'Песочный', hex: '#D6C7B2', bg: 'from-stone-200 to-stone-400' },
      { name: 'Шалфей', hex: '#6EE7B7', bg: 'from-emerald-300 to-teal-500' },
      { name: 'Антрацит', hex: '#334155', bg: 'from-slate-600 to-slate-800' },
    ],
  },
  {
    id: 'kube-table',
    name: 'Журнальный стол Kube',
    category: 'Столы',
    price: 860,
    tag: '-15%',
    shape: 'table',
    colors: [
      { name: 'Натуральный дуб', hex: '#B48356', bg: 'from-amber-200 to-amber-500' },
      { name: 'Чёрный ясень', hex: '#0F172A', bg: 'from-zinc-700 to-zinc-950' },
    ],
  },
  {
    id: 'luna-pendant',
    name: 'Подвес Luna Glass',
    category: 'Свет',
    price: 340,
    shape: 'lamp',
    colors: [
      { name: 'Дымчатый', hex: '#64748B', bg: 'from-slate-400 to-slate-600' },
      { name: 'Тёплый янтарь', hex: '#F59E0B', bg: 'from-amber-300 to-orange-400' },
    ],
  },
  {
    id: 'fjord-chair',
    name: 'Стул Fjord Minimal',
    category: 'Кресла',
    price: 540,
    shape: 'chair',
    colors: [
      { name: 'Терракота', hex: '#EA580C', bg: 'from-orange-400 to-orange-600' },
      { name: 'Индиго', hex: '#4F46E5', bg: 'from-indigo-400 to-indigo-600' },
      { name: 'Серый лён', hex: '#94A3B8', bg: 'from-slate-300 to-slate-500' },
    ],
  },
  {
    id: 'nord-desk',
    name: 'Рабочий стол Nord 140',
    category: 'Столы',
    price: 1380,
    tag: 'Выбор',
    shape: 'table',
    colors: [
      { name: 'Белый мат', hex: '#F1F5F9', bg: 'from-slate-100 to-slate-200' },
      { name: 'Орех', hex: '#78350F', bg: 'from-amber-700 to-amber-950' },
    ],
  },
  {
    id: 'kera-vase',
    name: 'Ваза Kera Ceramic',
    category: 'Декор',
    price: 145,
    shape: 'vase',
    colors: [
      { name: 'Слоновая кость', hex: '#F5F5F4', bg: 'from-stone-100 to-stone-300' },
      { name: 'Кобальт', hex: '#2563EB', bg: 'from-blue-400 to-blue-700' },
    ],
  },
  {
    id: 'arc-mirror',
    name: 'Зеркало Arc Brass',
    category: 'Декор',
    price: 490,
    shape: 'vase',
    colors: [
      { name: 'Матовая латунь', hex: '#CA8A04', bg: 'from-yellow-300 to-amber-500' },
      { name: 'Чёрная сталь', hex: '#18181B', bg: 'from-zinc-600 to-zinc-900' },
    ],
  },
];

const CATEGORIES: Category[] = ['Все', 'Свет', 'Кресла', 'Столы', 'Декор'];

interface CartItem {
  key: string;
  product: Product;
  colorName: string;
  colorHex: string;
  qty: number;
}

export const StoreCase: React.FC<StoreCaseProps> = ({ onBack, onSelectCase }) => {
  const [category, setCategory] = useState<Category>('Все');
  const [query, setQuery] = useState('');
  const [selectedColor, setSelectedColor] = useState<Record<string, number>>({});
  const [cart, setCart] = useState<CartItem[]>([
    {
      key: 'halo-lamp::Графит',
      product: PRODUCTS[0],
      colorName: PRODUCTS[0].colors[0].name,
      colorHex: PRODUCTS[0].colors[0].hex,
      qty: 1,
    },
  ]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [delivery, setDelivery] = useState<'delivery' | 'pickup'>('delivery');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catOk = category === 'Все' || p.category === category;
      const qOk = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  const totalItems = cart.reduce((acc, i) => acc + i.qty, 0);
  const totalSum = cart.reduce((acc, i) => acc + i.product.price * i.qty, 0);

  const addToCart = (product: Product) => {
    const idx = selectedColor[product.id] ?? 0;
    const color = product.colors[idx];
    const key = product.id + '::' + color.name;
    setOrderDone(false);
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { key, product, colorName: color.name, colorHex: color.hex, qty: 1 }];
    });
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 pb-16">
      <CaseHeader active="store" theme="light" onBack={onBack} onSelectCase={onSelectCase} />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-10">
        {/* Store Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-700 font-semibold mb-1.5">
              <Zap className="w-3.5 h-3.5" />
              <span>NORDIC STUDIO · Next.js Edge · Мгновенная фильтрация 0.01s</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-950">
              Каталог мебели и света
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск товара..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-slate-200 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
              />
            </div>

            {/* Cart trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-display font-bold text-sm transition-colors cursor-pointer shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Корзина</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-mono text-xs font-bold">
                {totalItems}
              </span>
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
          {CATEGORIES.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={[
                  'px-4 py-2 rounded-full text-xs sm:text-sm font-display font-semibold transition-all cursor-pointer whitespace-nowrap',
                  active
                    ? 'bg-slate-950 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 border border-slate-200/90 text-slate-700',
                ].join(' ')}
              >
                {c}
              </button>
            );
          })}
          <span className="ml-auto font-mono text-xs text-slate-400 hidden sm:inline">
            Найдено: {filtered.length}
          </span>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200/80 p-12 text-center space-y-2">
            <div className="font-display font-bold text-lg text-slate-900">Ничего не найдено</div>
            <p className="text-sm text-slate-500">Попробуйте изменить запрос или сбросить фильтр категории.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((product) => {
              const colorIdx = selectedColor[product.id] ?? 0;
              const activeColor = product.colors[colorIdx];
              return (
                <motion.div
                  layout
                  key={product.id}
                  className="rounded-3xl bg-white border border-slate-200/80 p-4 flex flex-col justify-between shadow-[0_8px_28px_-12px_rgba(15,23,42,0.07)] hover:shadow-[0_16px_40px_-14px_rgba(15,23,42,0.13)] transition-shadow"
                >
                  <div>
                    {/* Stylized visual preview */}
                    <div className="h-44 rounded-2xl bg-slate-100/90 relative overflow-hidden flex items-center justify-center mb-4">
                      {product.tag && (
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-950 text-white font-mono text-[10px] font-semibold">
                          {product.tag}
                        </span>
                      )}
                      <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-white/90 text-slate-600 font-mono text-[10px]">
                        {product.category}
                      </span>

                      {/* Minimalist architectural product silhouette */}
                      {product.shape === 'lamp' && (
                        <div className="flex flex-col items-center">
                          <div className={['w-16 h-10 rounded-t-full bg-gradient-to-br shadow-md', activeColor.bg].join(' ')} />
                          <div className="w-1.5 h-14 bg-slate-700" />
                          <div className="w-10 h-2 rounded-full bg-slate-800" />
                        </div>
                      )}
                      {product.shape === 'chair' && (
                        <div className="flex flex-col items-center">
                          <div className={['w-20 h-16 rounded-2xl bg-gradient-to-br shadow-md', activeColor.bg].join(' ')} />
                          <div className="flex gap-10 mt-1">
                            <div className="w-1.5 h-6 bg-slate-700 rounded-b" />
                            <div className="w-1.5 h-6 bg-slate-700 rounded-b" />
                          </div>
                        </div>
                      )}
                      {product.shape === 'table' && (
                        <div className="flex flex-col items-center">
                          <div className={['w-28 h-5 rounded-lg bg-gradient-to-r shadow-md', activeColor.bg].join(' ')} />
                          <div className="flex gap-16">
                            <div className="w-2 h-12 bg-slate-700 rounded-b" />
                            <div className="w-2 h-12 bg-slate-700 rounded-b" />
                          </div>
                        </div>
                      )}
                      {product.shape === 'vase' && (
                        <div className={['w-16 h-24 rounded-[28px] bg-gradient-to-b shadow-md border border-white/40', activeColor.bg].join(' ')} />
                      )}
                    </div>

                    <div className="font-display font-bold text-base text-slate-950">{product.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{activeColor.name}</div>

                    {/* Color swatches */}
                    <div className="flex items-center gap-2 mt-3">
                      {product.colors.map((col, idx) => (
                        <button
                          key={col.name}
                          type="button"
                          title={col.name}
                          onClick={() => setSelectedColor((prev) => ({ ...prev, [product.id]: idx }))}
                          className={[
                            'w-5 h-5 rounded-full border-2 transition-transform cursor-pointer',
                            idx === colorIdx ? 'border-slate-950 scale-110' : 'border-white shadow-xs',
                          ].join(' ')}
                          style={{ backgroundColor: col.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="font-mono font-bold text-base text-slate-950">
                      {product.price.toLocaleString('ru-RU')} <span className="text-xs font-normal text-slate-500">BYN</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-slate-950 hover:bg-emerald-600 text-white text-xs font-display font-semibold transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>В корзину</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      {/* Slide-over Cart Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs z-50"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-slate-900" />
                  <h2 className="font-display font-extrabold text-lg text-slate-950">Корзина ({totalItems})</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {orderDone ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display font-extrabold text-2xl text-slate-950">Заказ оформлен (демо)</h3>
                    <p className="text-sm text-slate-500">
                      В боевом магазине заказ сразу уходит в CRM/1С и Telegram-бот менеджера с составом корзины.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderDone(false);
                        setDrawerOpen(false);
                      }}
                      className="px-5 py-2.5 rounded-full bg-slate-950 text-white text-sm font-display font-semibold cursor-pointer"
                    >
                      Вернуться в каталог
                    </button>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="py-16 text-center text-slate-400 text-sm">
                    Корзина пуста. Добавьте любой товар из каталога.
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-slate-950 truncate">{item.product.name}</div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                          <span className="w-2.5 h-2.5 rounded-full border border-slate-300" style={{ backgroundColor: item.colorHex }} />
                          <span>{item.colorName}</span>
                        </div>
                        <div className="font-mono font-bold text-xs text-slate-900 mt-1.5">
                          {(item.product.price * item.qty).toLocaleString('ru-RU')} BYN
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono text-xs font-bold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -item.qty)}
                          className="w-7 h-7 rounded-lg text-slate-400 hover:text-rose-600 flex items-center justify-center cursor-pointer ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && !orderDone && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setOrderDone(true);
                    setCart([]);
                  }}
                  className="p-6 border-t border-slate-200 bg-slate-50/70 space-y-3.5"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDelivery('delivery')}
                      className={[
                        'py-2 rounded-xl text-xs font-display font-semibold border cursor-pointer',
                        delivery === 'delivery'
                          ? 'bg-slate-950 text-white border-slate-950'
                          : 'bg-white text-slate-700 border-slate-200',
                      ].join(' ')}
                    >
                      Доставка (бесплатно)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDelivery('pickup')}
                      className={[
                        'py-2 rounded-xl text-xs font-display font-semibold border cursor-pointer',
                        delivery === 'pickup'
                          ? 'bg-slate-950 text-white border-slate-950'
                          : 'bg-white text-slate-700 border-slate-200',
                      ].join(' ')}
                    >
                      Самовывоз
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-base">
                    <span className="text-slate-600 font-medium">Итого</span>
                    <span className="font-mono font-extrabold text-xl text-slate-950">
                      {totalSum.toLocaleString('ru-RU')} BYN
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Оформить демо-заказ</span>
                  </button>
                </form>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
