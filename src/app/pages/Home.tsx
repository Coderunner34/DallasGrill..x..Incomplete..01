import { Link } from 'react-router';
import { useState, useEffect, useRef, useCallback } from 'react';import { OrderGate, OrderData } from '../components/OrderGate';
import {
  MessageCircle, ArrowRight, Flame, Star, MapPin, Clock, Phone,
  GlassWater, UtensilsCrossed, Users, Heart, DollarSign,
  X, Eye, ThumbsUp, Music, Instagram, Facebook, Plus, Minus,
  ShoppingBag, Coffee, IceCream, Sun, Moon,
} from 'lucide-react';
import { getMenuItems, MenuItem } from '../../utils/storage';
import { useRotatingRail } from '../../hooks/useRotatingRail';
import { RAILS } from '../../data/homeRails';
import { ReorderStrip, rememberLastOrder } from '../components/home/ReorderStrip';
import { UpsellChips } from '../components/home/UpsellChips';
import { useOrderMode } from '../../context/OrderModeContext';

import heroImg from '../../imports/Chipofish.jpg';
import interiorImg from '../../imports/WhatsApp_Image_2026-07-05_at_13.13.37-2.jpeg';

const ORANGE   = '#FF5B22';
const ORANGE_H = '#E04E1B';
const CHARCOAL = '#1A1A1A';
const CREAM    = '#F8F6F3';

const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

const WA_NUMBER = '254117623326';
const WA_DISPLAY = '0117 623326';

function formatKES(n: number) {
  return `KES ${n.toLocaleString('en-KE')}`;
}

/* ─── Google "G" ───────────────────────────────────────────────── */
function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.77h5.4a4.6 4.6 0 01-2 3.03v2.5h3.24C18.43 15.8 19.6 13.2 19.6 10.23z" fill="#4285F4"/>
      <path d="M10 20c2.7 0 4.97-.9 6.63-2.43l-3.24-2.5c-.9.6-2.05.96-3.39.96-2.6 0-4.8-1.76-5.59-4.12H1.07v2.57A10 10 0 0010 20z" fill="#34A853"/>
      <path d="M4.41 11.91A6 6 0 014.1 10c0-.67.11-1.32.31-1.91V5.52H1.07A10 10 0 000 10c0 1.61.38 3.14 1.07 4.48l3.34-2.57z" fill="#FBBC05"/>
      <path d="M10 3.98c1.47 0 2.79.5 3.83 1.5l2.86-2.86A10 10 0 001.07 5.52l3.34 2.57C5.2 5.73 7.4 3.98 10 3.98z" fill="#EA4335"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
/*  DATA                                                           */
/* ═══════════════════════════════════════════════════════════════ */
const menuCategories = [
  { name: 'Grills',   icon: Flame,           id: 'beef'     },
  { name: 'Platters', icon: UtensilsCrossed, id: 'platters' },
  { name: 'Bites',    icon: ShoppingBag,     id: 'bites'    },
  { name: 'Coffee',   icon: Coffee,          id: 'coffee'   },
  { name: 'Sweets',   icon: IceCream,        id: 'sweets'   },
  { name: 'Drinks',   icon: GlassWater,      id: 'beverages'},
];

const reviews = [
  { initial: 'J', bg: CHARCOAL,  name: 'James M.', date: '2 weeks ago', stars: 5, text: 'Great service and outstanding food. Finally a proper grill spot on our side of town. The nyama choma is something else.' },
  { initial: 'A', bg: '#C62828', name: 'Amara K.', date: '1 month ago', stars: 5, text: 'Best grilled fish in Kiambu. Huge portions, fresh ingredients, and the staff are genuinely welcoming. A hidden gem.' },
  { initial: 'G', bg: ORANGE,    name: 'Grace W.', date: '3 weeks ago', stars: 4, text: 'Dallas Grill is where you eat like a king without spending a fortune. The vuruga platter feeds a whole family.' },
  { initial: 'K', bg: '#2D5A27', name: 'Kevin O.', date: '1 month ago', stars: 5, text: 'Real charcoal, fresh meat, and the atmosphere is amazing. Families, couples, groups — everyone feels welcome here.' },
];

const grillStatuses = [
  'Breakfast choma — on the grill since 6 AM',
  'Mandazi fresh out. Chai brewing. Morning is here.',
  'Choma sufuria prep — spices being measured, fire being lit',
  'Lunch prep underway. First orders coming in.',
  'Kachumbari — chopping fresh right now',
  'The charcoal is waking up. Lunch is close.',
  'Choma Sufuria — going out to tables as we speak',
  'Kuku Kienyeji — just came off the grill. Still sizzling.',
  'Vuruga Platters — flying out the kitchen. Lunch rush is on.',
  'Beef choma — tender. Juicy. Ready when you are.',
  "Chips Loaded with mbuzi wet fry — Kiambu's favorite lunch",
  'Tilapia fry — crispy. Golden. Being plated right now.',
  'The charcoal is at peak heat. Dinner choma incoming.',
  "Family Platters — being built for tonight's dinner crowd",
  'Goat meat — marinated 12 hours. Hitting the grill now.',
  'Last orders coming in. The grill is still hot.',
  "Late night choma — because hunger doesn't have a curfew",
  'The fire is dying down. Last chance to order tonight.',
  'Tembea Ukule. Your table is waiting.',
  'Good food. Real fire. Cold drinks. Today at Dallas.',
  'Someone just ordered a Vuruga Platter. Good choice.',
  "The secret spice blend? We'll never tell.",
  'Smoke in the air. Choma on the fire. Kiambu in the house.',
];

/* ═══════════════════════════════════════════════════════════════ */
/*  HOOKS                                                          */
/* ═══════════════════════════════════════════════════════════════ */
function useGrillTicker() {
  const [status, setStatus] = useState(grillStatuses[0]);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    let index = 0;
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        index = (index + 1) % grillStatuses.length;
        setStatus(grillStatuses[index]);
        setFade(true);
      }, 400);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return { status, fade };
}

function useDarkMode() {
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem('dallasDarkMode') === 'true'; }
    catch { return false; }
  });
  useEffect(() => {
    try { localStorage.setItem('dallasDarkMode', darkMode.toString()); } catch {}
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);
  return { darkMode, setDarkMode };
}

/* ═══════════════════════════════════════════════════════════════ */
/*  ORDER MODAL                                                    */
/* ═══════════════════════════════════════════════════════════════ */
function OrderModal({
  item, darkMode, onClose, T,
}: {
  item: MenuItem & { serves?: string };
  darkMode: boolean;
  onClose: () => void;
  T: {
    surface: string; surfaceAlt: string; card: string; border: string;
    text: string; textMuted: string; textFaint: string;
  };
}) {
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState('');

    const [extras, setExtras] = useState<string[]>([]);
  const toggleExtra = (label: string) =>
    setExtras(prev => prev.includes(label) ? prev.filter(x => x !== label) : [...prev, label]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleOrder = () => {
  const baseTotal = item.price * quantity;
  let msg = `Hello Dallas Grill! I'd like to order:\n\n${quantity}x ${item.name} — ${formatKES(item.price)}`;
  if (extras.length) msg += `\nExtras: ${extras.join(', ')}`;
  if (instructions.trim()) msg += `\n\nSpecial instructions: ${instructions.trim()}`;
  msg += `\n\nTotal: ${formatKES(baseTotal)}`;
  
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  rememberLastOrder(item);
  onClose();
};

  const bg   = darkMode ? '#1A1A1A' : '#ffffff';
  const text = darkMode ? '#ffffff' : '#0b0b0b';
  const sub  = darkMode ? 'rgba(255,255,255,0.55)' : '#666';
  const btn  = darkMode
    ? 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
    : 'border-gray-200 hover:bg-gray-50 text-gray-500';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Order ${item.name}`}
    >
      <div
        className="rounded-2xl max-w-md w-full shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: bg }}
        onClick={e => e.stopPropagation()}
      >
        {item.image && (
          <div className="aspect-[16/10] overflow-hidden bg-gray-800">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold" style={{ ...bebas, color: text }}>{item.name}</h3>
              {item.serves && (
                <p className="text-xs mt-1" style={{ ...inter, color: sub }}>{item.serves}</p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/5"
              aria-label="Close"
            >
              <X className="w-5 h-5" style={{ color: sub }} />
            </button>
          </div>

          {item.description && (
            <p className="text-sm mb-4 leading-relaxed" style={{ ...inter, color: sub }}>
              {item.description}
            </p>
          )}

                    <div className="mb-4">
            <label
              className="text-xs font-semibold uppercase tracking-wider mb-2 block"
              style={{ ...inter, color: sub }}
            >
              Special Instructions
            </label>
            <textarea
              value={instructions}
              onChange={e => setInstructions(e.target.value)}
              placeholder='e.g. "Extra spicy", "Well done", "No onions"...'
              rows={2}
              className={`w-full px-4 py-3 rounded-xl text-sm border resize-none focus:outline-none focus:ring-2 focus:ring-[#FF5B22]/40 ${
                darkMode
                  ? 'border-white/10 bg-white/5 text-white placeholder-white/20'
                  : 'border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400'
              }`}
              style={inter}
            />
          </div>

                    {/* Upsell chips — at the moment of highest intent */}
          <UpsellChips item={item} selected={extras} onToggle={toggleExtra} darkMode={darkMode} T={T} />

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors ${btn}`}
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-lg font-bold w-6 text-center" style={{ ...inter, color: text }}>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors ${btn}`}
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="text-2xl font-bold" style={{ ...bebas, color: text }}>
              {formatKES(item.price * quantity)}
            </span>
          </div>

          <button
            onClick={handleOrder}
            className="w-full py-4 bg-[#25D366] hover:bg-[#1da85c] text-white rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2.5 active:scale-[0.98]"
            style={inter}
          >
            <MessageCircle className="w-5 h-5" />
            Order on WhatsApp
          </button>
          <p className="text-center text-xs mt-4" style={{ ...inter, color: sub }}>
            Or call <a href={`tel:${WA_DISPLAY.replace(/\s/g, '')}`} className="font-medium" style={{ color: text }}>{WA_DISPLAY}</a>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
/*  MAIN                                                           */
/* ═══════════════════════════════════════════════════════════════ */
export function Home() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => getMenuItems());
  const [orderModalItem, setOrderModalItem] = useState<MenuItem | null>(null);
  const { orderData, setOrderData, clearOrderMode } = useOrderMode();
  const [gateDismissed, setGateDismissed] = useState(!!orderData);

  const heroRef = useRef<HTMLDivElement>(null);
  const { status: grillStatus, fade } = useGrillTicker();
  const { darkMode, setDarkMode } = useDarkMode();

  useEffect(() => {
    const id = setInterval(() => setMenuItems(getMenuItems()), 3000);
    return () => clearInterval(id);
  }, []);

  const railSectionRef = useRef<HTMLElement>(null);
const { activeRail, railItems, isLoading } = useRotatingRail(
  menuItems,
  RAILS,
  railSectionRef
);

  const openWhatsApp = useCallback(() => {
    const msg = encodeURIComponent("Hello Dallas Grill! I'd like to place an order. Please share the menu.");
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
  }, []);

   const handleGateComplete = (data: OrderData) => {
    setOrderData(data);
    localStorage.setItem('dg_order_data', JSON.stringify(data));
    setGateDismissed(true);
  };
  // NOTE: the actual "remember last item" write happens inside OrderModal's
  // handleOrder via rememberLastOrder(item). See below.

 

  /* ── token values driven by darkMode ─────────────────────────── */
  const T = darkMode ? {
    surface: '#0A0A0A',
    surfaceAlt: '#141414',
    card: '#1A1A1A',
    border: '#2A2A2A',
    text: '#ffffff',
    textMuted: 'rgba(255,255,255,0.55)',
    textFaint: 'rgba(255,255,255,0.30)',
  } : {
    surface: CREAM,
    surfaceAlt: '#F0EDE8',
    card: '#ffffff',
    border: '#ECE9E4',
    text: '#0b0b0b',
    textMuted: '#666666',
    textFaint: '#9a9a9a',
  };

  const orderModeLabel = orderData
    ? orderData.mode === 'dine-in'
      ? `Dine In${orderData.tableNumber ? ` · Table ${orderData.tableNumber}` : ''}`
      : orderData.mode === 'takeaway'
        ? `Takeaway · ${orderData.pickupTime}`
        : `Delivery · ${orderData.address?.slice(0, 20)}…`
    : null;

  return (
    <div style={{ backgroundColor: T.surface, transition: 'background-color 0.3s' }}>
      {/* ═══════════════════════════════════════════════════════════
          ORDER-MODE BANNER (replaces full-page gate)
          ═══════════════════════════════════════════════════════════ */}
      {!gateDismissed && !orderData && (
        <div className="relative z-30">
          <OrderGate onComplete={handleGateComplete} />
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════
          HERO — compact, food-forward, one primary CTA
          ═══════════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative flex flex-col justify-end overflow-hidden"
        style={{ height: 'clamp(420px, 60svh, 720px)' }}
      >
        <img
          src={heroImg}
          alt="Choma Sufuria — slow-cooked goat meat over open fire at Dallas Grill Kiambu"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 30%' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, #1A1A1A 0%, rgba(26,26,26,0.55) 55%, rgba(26,26,26,0.15) 100%)' }}
        />

        <div className="relative z-10 w-full">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 pb-8 sm:pb-10">
            {/* Brand row */}
            <div className="flex items-center justify-between mb-5">
              <span style={{ ...bebas, fontSize: 'clamp(1rem, 2vw, 1.3rem)', color: '#fff', letterSpacing: '0.12em' }}>
                DALLAS GRILL
              </span>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-colors"
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>

            {/* Order mode chip (quiet, only if set) */}
            {orderModeLabel && (
              <div className="mb-4 inline-flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                <MapPin className="w-3.5 h-3.5 text-[#FF5B22]" aria-hidden="true" />
                <span style={{ ...inter, fontSize: '0.72rem', color: '#fff', fontWeight: 600 }}>
                  {orderModeLabel}
                </span>
                <button
                  onClick={clearOrderMode}
                  style={{ ...inter, fontSize: '0.62rem', color: ORANGE, fontWeight: 700, textDecoration: 'underline', marginLeft: 4 }}
                >
                  Change
                </button>
              </div>
            )}

            <h1
              style={{
                ...bebas,
                fontSize: 'clamp(2rem, 7vw, 5.5rem)',
                lineHeight: 0.9,
                color: '#fff',
                marginBottom: 6,
              }}
            >
              DALLAS GRILL KIAMBU.
            </h1>
            <p
              style={{
                ...bebas,
                fontSize: 'clamp(1.4rem, 4vw, 3.2rem)',
                lineHeight: 0.95,
                color: ORANGE,
                marginBottom: 18,
              }}
            >
              Choma Zone &amp; More.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold text-xs uppercase tracking-widest transition-colors"
                style={{ ...inter, backgroundColor: ORANGE, color: '#fff' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = ORANGE_H; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = ORANGE; }}
              >
                Browse Menu
              </Link>
              <button
                onClick={openWhatsApp}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold text-xs uppercase tracking-widest border transition-colors"
                style={{ ...inter, borderColor: 'rgba(255,255,255,0.3)', color: '#fff', background: 'transparent' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = ORANGE; e.currentTarget.style.color = ORANGE; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#fff'; }}
              >
                <MessageCircle size={15} />
                Order on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          LIVE TICKER — slim strip
          ═══════════════════════════════════════════════════════════ */}
      <div
        style={{
          backgroundColor: T.surfaceAlt,
          borderTop: `1px solid ${T.border}`,
          borderBottom: `1px solid ${T.border}`,
          padding: '8px 1.25rem',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2.5" aria-live="polite">
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5B22] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5B22]" />
          </span>
          <span
            className={`text-xs sm:text-sm font-medium transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}
            style={{ ...inter, color: T.textMuted }}
          >
            {grillStatus}
          </span>
        </div>
      </div>



 {/* ═══════════════════════════════════════════════════════════
          REORDER STRIP — only if the user has ordered before
          ═══════════════════════════════════════════════════════════ */}
      <ReorderStrip
        menuItems={menuItems}
        onReorder={(item) => setOrderModalItem(item)}
        T={T}
      />
      
      {/* ═══════════════════════════════════════════════════════════
          CATEGORIES
          ═══════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: T.surface, padding: 'clamp(2rem, 4vw, 4rem) 1.25rem' }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 sm:mb-8">
            <p style={{ ...inter, color: ORANGE, fontSize: '0.62rem', letterSpacing: '0.45em', textTransform: 'uppercase', marginBottom: 8 }}>
              Our Menu
            </p>
            <h2 style={{ ...bebas, fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', lineHeight: 0.95, color: T.text }}>
              What are you craving today?
            </h2>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2">
            {menuCategories.map(cat => (
              <Link
                key={cat.id}
                to={`/menu?category=${cat.id}`}
                className="group flex flex-col items-center gap-2 py-5 sm:py-6 px-2 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF5B22]/40"
                style={{ backgroundColor: T.card, borderColor: T.border, textDecoration: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = ORANGE; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; }}
              >
                <cat.icon
                  size={24}
                  style={{ color: ORANGE, width: 'clamp(20px, 3vw, 26px)', height: 'clamp(20px, 3vw, 26px)' }}
                  aria-hidden="true"
                />
                <span style={{ ...inter, fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.08em', color: T.text, textTransform: 'uppercase' }}>
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-6 sm:mt-8">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 pb-0.5 font-semibold uppercase tracking-widest text-xs transition-colors hover:text-[#FF5B22]"
              style={{ ...inter, color: T.text, borderBottom: `1px solid ${T.text}` }}
            >
              View Full Menu <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

           {/* ═══════════════════════════════════════════════════════════
          ROTATING RAIL — curated, time-aware, crossfaded
          ═══════════════════════════════════════════════════════════ */}
      {railItems.length > 0 && (
        <section
          ref={railSectionRef}
          style={{
            backgroundColor: T.surfaceAlt,
            padding: 'clamp(2rem, 4vw, 4rem) 1.25rem',
          }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-6 sm:mb-8 gap-4">
              <div>
                <p
                  style={{
                    ...inter,
                    color: ORANGE,
                    fontSize: '0.62rem',
                    letterSpacing: '0.45em',
                    textTransform: 'uppercase',
                    marginBottom: 8,
                    transition: 'opacity 0.3s',
                    opacity: isLoading ? 0.4 : 1,
                  }}
                >
                  {activeRail.kicker}
                </p>
                <h2
                  style={{
                    ...bebas,
                    fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)',
                    lineHeight: 0.95,
                    color: T.text,
                    transition: 'opacity 0.3s',
                    opacity: isLoading ? 0.4 : 1,
                  }}
                >
                  {activeRail.heading}
                </h2>
              </div>

              <Link
                to={activeRail.viewAllHref}
                className="hidden sm:inline-flex items-center gap-1.5 pb-0.5 font-semibold uppercase tracking-widest text-xs whitespace-nowrap transition-colors hover:text-[#FF5B22]"
                style={{ ...inter, color: T.textMuted, borderBottom: `1px solid ${T.border}` }}
              >
                View all <ArrowRight size={12} />
              </Link>
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
              style={{
                transition: 'opacity 0.3s ease',
                opacity: isLoading ? 0.4 : 1,
              }}
            >
              {railItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setOrderModalItem(item)}
                  className="group text-left rounded-xl overflow-hidden border transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#FF5B22]/40"
                  style={{ backgroundColor: T.card, borderColor: T.border }}
                  aria-label={`View ${item.name} — ${formatKES(item.price)}`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h3 style={{ ...bebas, fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', lineHeight: 1.05, color: T.text }}>
                        {item.name}
                      </h3>
                      <span style={{ ...bebas, fontSize: 'clamp(1rem, 1.8vw, 1.2rem)', color: ORANGE, whiteSpace: 'nowrap' }}>
                        {formatKES(item.price)}
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-xs line-clamp-2 mb-3" style={{ ...inter, color: T.textMuted }}>
                        {item.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      {item.labels?.[0] && (
                        <span
                          className="text-[0.6rem] font-semibold uppercase tracking-wider px-2 py-1 rounded-full"
                          style={{ ...inter, backgroundColor: `${ORANGE}15`, color: ORANGE }}
                        >
                          {item.labels[0]}
                        </span>
                      )}
                      <span
                        className="text-xs font-semibold inline-flex items-center gap-1 transition-colors group-hover:text-[#FF5B22]"
                        style={{ ...inter, color: T.textMuted }}
                      >
                        View <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Mobile-only "View all" funnel */}
            <div className="sm:hidden text-center mt-6">
              <Link
                to={activeRail.viewAllHref}
                className="inline-flex items-center gap-2 pb-0.5 font-semibold uppercase tracking-widest text-xs transition-colors hover:text-[#FF5B22]"
                style={{ ...inter, color: T.text, borderBottom: `1px solid ${T.text}` }}
              >
                View all <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════
          REVIEWS
          ═══════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: T.surface, padding: 'clamp(2rem, 4vw, 4rem) 1.25rem' }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 sm:mb-8">
            <p style={{ ...inter, color: ORANGE, fontSize: '0.62rem', letterSpacing: '0.45em', textTransform: 'uppercase', marginBottom: 8 }}>
              Reviews
            </p>
            <h2 style={{ ...bebas, fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', lineHeight: 0.95, color: T.text }}>
              What our customers say
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="rounded-xl p-4 flex flex-col gap-3"
                style={{ backgroundColor: T.card, border: `1px solid ${T.border}` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                      style={{ backgroundColor: r.bg, ...inter }}
                    >
                      {r.initial}
                    </div>
                    <div>
                      <p style={{ ...inter, fontWeight: 600, fontSize: '0.82rem', color: T.text, marginBottom: 2 }}>
                        {r.name}
                      </p>
                      <p style={{ ...inter, fontSize: '0.68rem', color: T.textFaint }}>{r.date}</p>
                    </div>
                  </div>
                  <GoogleG />
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: r.stars }).map((_, s) => (
                    <Star key={s} size={13} fill="#FBBF24" stroke="none" aria-hidden="true" />
                  ))}
                </div>
                <p style={{ ...inter, fontSize: '0.82rem', color: T.textMuted, lineHeight: 1.6 }}>
                  "{r.text}"
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <a
              href="https://www.google.com/search?q=Dallas+Grill+Kiambu+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs transition-colors hover:text-[#FF5B22]"
              style={{ ...inter, color: T.textFaint }}
            >
              See all reviews on Google <ArrowRight size={12} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FIND US
          ═══════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CHARCOAL, padding: 'clamp(2rem, 4vw, 4rem) 1.25rem' }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12 items-start">
          <div>
            <p style={{ ...inter, color: ORANGE, fontSize: '0.62rem', letterSpacing: '0.45em', textTransform: 'uppercase', marginBottom: 12 }}>
              Location
            </p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 0.9, color: '#fff', marginBottom: 28 }}>
              Find Us
            </h2>

            <div className="flex flex-col gap-5">
              {[
                { Icon: MapPin, title: 'Address', body: "Kiambu CBD, Opposite Governor's Office\nKiambu Town, Kenya" },
                { Icon: Clock,  title: 'Hours',   body: 'Monday – Sunday\nOpen Daily · Closes 11 PM' },
                { Icon: Phone,  title: 'Phone',   body: WA_DISPLAY, href: `tel:${WA_DISPLAY.replace(/\s/g, '')}` },
              ].map(({ Icon, title, body, href }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-10 h-10 border flex items-center justify-center flex-shrink-0" style={{ borderColor: `${ORANGE}40` }}>
                    <Icon size={16} style={{ color: ORANGE }} aria-hidden="true" />
                  </div>
                  <div>
                    <p style={{ ...inter, fontWeight: 600, fontSize: '0.78rem', color: '#fff', marginBottom: 3 }}>{title}</p>
                    {href ? (
                      <a href={href} style={{ ...inter, fontSize: '0.85rem', color: ORANGE, textDecoration: 'none', whiteSpace: 'pre-line' }}>{body}</a>
                    ) : (
                      <p style={{ ...inter, fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', whiteSpace: 'pre-line' }}>{body}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-7">
              <button
                onClick={openWhatsApp}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-semibold uppercase tracking-widest text-xs transition-colors"
                style={{ ...inter, backgroundColor: '#25D366', color: '#fff', border: 'none', cursor: 'pointer', flex: '1 1 auto' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1da85c'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#25D366'; }}
              >
                <MessageCircle size={14} /> WhatsApp
              </button>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Dallas+Grill+Kiambu+CBD"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-semibold uppercase tracking-widest text-xs border transition-colors hover:border-[#FF5B22] hover:text-[#FF5B22]"
                style={{ ...inter, borderColor: 'rgba(255,255,255,0.2)', color: '#fff', textDecoration: 'none', flex: '1 1 auto' }}
              >
                <MapPin size={14} /> Directions
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl aspect-square lg:aspect-auto lg:h-full max-h-[520px] group">
            <img
              src={interiorImg}
              alt="Dallas Grill dining space — Kiambu CBD"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════════════════════════ */}
      <footer style={{ backgroundColor: '#0A0A0A', padding: 'clamp(1.5rem, 3vw, 2.5rem) 1.25rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span style={{ ...bebas, fontSize: 'clamp(1.1rem, 2vw, 1.3rem)', color: '#fff', letterSpacing: '0.1em' }}>
              DALLAS GRILL
            </span>
            <span style={{ ...inter, fontSize: '0.58rem', color: ORANGE, letterSpacing: '0.3em', textTransform: 'uppercase' }}>
              #homeofresh
            </span>
          </div>
          <span style={{ ...inter, fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}>
            Kiambu CBD · 6 AM – 11 PM · Daily
          </span>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/dallasgrill_kiambu/" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-[#FF5B22] transition-colors" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://www.tiktok.com/@_dallasgrill" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-[#FF5B22] transition-colors" aria-label="TikTok">
              <Music className="w-4 h-4" />
            </a>
            <a href="https://www.facebook.com/p/Dallas-Grill-Kiambu-61576084894770/" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-[#FF5B22] transition-colors" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
        <p style={{ ...inter, fontSize: '0.62rem', color: 'rgba(255,255,255,0.15)', textAlign: 'center', marginTop: 16 }}>
          © {new Date().getFullYear()} Dallas Grill Kiambu. Made with fire in Kiambu, Kenya.
        </p>
      </footer>

      {/* ═══════════════════════════════════════════════════════════
          MOBILE STICKY ORDER BAR
          ═══════════════════════════════════════════════════════════ */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 sm:hidden"
        style={{
          backgroundColor: CHARCOAL,
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: '10px 14px',
          paddingBottom: 'max(10px, env(safe-area-inset-bottom))',
        }}
      >
        <button
          onClick={openWhatsApp}
          className="w-full py-3.5 rounded font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2"
          style={{ ...inter, backgroundColor: '#25D366', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          <MessageCircle size={16} /> Order on WhatsApp
        </button>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          FLOATING WHATSAPP (Desktop)
          ═══════════════════════════════════════════════════════════ */}
           {/* Desktop-only WhatsApp FAB — mobile uses the sticky bar */}
      <button
        onClick={openWhatsApp}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl shadow-green-500/25 hidden sm:flex items-center justify-center transition-all hover:scale-105 active:scale-95 hover:shadow-green-500/40"
        style={{ backgroundColor: '#25D366', color: '#fff' }}
        aria-label="Order on WhatsApp"
        onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1da85c'; }}
        onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#25D366'; }}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </button>

      {/* ═══════════════════════════════════════════════════════════
          MODAL
          ═══════════════════════════════════════════════════════════ */}
          {orderModalItem && (
  <OrderModal 
    item={orderModalItem} 
    darkMode={darkMode} 
    onClose={() => setOrderModalItem(null)} 
    T={T} 
  />
)}

      {/* ═══════════════════════════════════════════════════════════
          MINIMAL GLOBAL STYLES
          ═══════════════════════════════════════════════════════════ */}
      <style>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}