import { Menu, MessageCircle, Moon, Sun, X, ShoppingCart, Accessibility, Type, Contrast, ZapOff, RotateCcw, Eye, Palette } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { useCart } from '../../context/CartContext';
import dallasLogo from '../../imports/dallasGrill.png';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const ORANGE = '#FF5B22';
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

const navLinks = [
  { to: '/menu',     label: 'Menu'     },
  // { to: '/catering', label: 'Platters' },
  { to: '/gallery',  label: 'Gallery'  },
  { to: '/about',    label: 'About'    },
  { to: '/contact',  label: 'Contact'  },
];

/* ─── Accessibility Panel ─────────────────────────────────────── */

function AccessibilityPanel({ onClose }: { onClose: () => void }) {
  const [textSize, setTextSize] = useState(() => localStorage.getItem('a11y_textSize') ?? 'normal');
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('a11y_contrast') === 'true');
  const [reduceMotion, setReduceMotion] = useState(() => localStorage.getItem('a11y_motion') === 'true');
  const [dyslexicFont, setDyslexicFont] = useState(() => localStorage.getItem('a11y_dyslexic') === 'true');
  const [saturation, setSaturation] = useState(() => localStorage.getItem('a11y_saturation') ?? 'normal');

  // Apply text size
  useEffect(() => {
    const root = document.documentElement;
    const sizes: Record<string, string> = { small: '14px', normal: '16px', large: '18px', xlarge: '20px' };
    root.style.fontSize = sizes[textSize] ?? '16px';
    localStorage.setItem('a11y_textSize', textSize);
  }, [textSize]);

  // Apply high contrast
  useEffect(() => {
    const root = document.documentElement;
    if (highContrast) root.classList.add('high-contrast');
    else root.classList.remove('high-contrast');
    localStorage.setItem('a11y_contrast', String(highContrast));
  }, [highContrast]);

  // Apply reduce motion
  useEffect(() => {
    const root = document.documentElement;
    if (reduceMotion) root.classList.add('reduce-motion');
    else root.classList.remove('reduce-motion');
    localStorage.setItem('a11y_motion', String(reduceMotion));
  }, [reduceMotion]);

  // Apply dyslexic font
  useEffect(() => {
    const root = document.documentElement;
    if (dyslexicFont) root.classList.add('dyslexic-font');
    else root.classList.remove('dyslexic-font');
    localStorage.setItem('a11y_dyslexic', String(dyslexicFont));
  }, [dyslexicFont]);

  // Apply saturation
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('saturation-normal', 'saturation-low', 'saturation-grayscale');
    root.classList.add(`saturation-${saturation}`);
    localStorage.setItem('a11y_saturation', saturation);
  }, [saturation]);

  const resetAll = () => {
    setTextSize('normal');
    setHighContrast(false);
    setReduceMotion(false);
    setDyslexicFont(false);
    setSaturation('normal');
    localStorage.removeItem('a11y_textSize');
    localStorage.removeItem('a11y_contrast');
    localStorage.removeItem('a11y_motion');
    localStorage.removeItem('a11y_dyslexic');
    localStorage.removeItem('a11y_saturation');
  };

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-gray-800 shadow-2xl z-50 max-h-[80vh] overflow-y-auto" style={{ ...inter }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800 sticky top-0 bg-white dark:bg-[#1A1A1A] z-10">
        <div className="flex items-center gap-2">
          <Accessibility className="w-4 h-4 text-[#FF5B22]" />
          <p className="font-bold text-sm text-gray-900 dark:text-white">Accessibility</p>
        </div>
        <button onClick={onClose} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      <div className="p-5 space-y-6">
        
        {/* Text Size */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Type className="w-4 h-4 text-gray-500" />
            <div>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Text Size</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Adjusts all text on the website</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { key: 'small', label: 'A', style: { fontSize: '11px' } },
              { key: 'normal', label: 'A', style: { fontSize: '14px' } },
              { key: 'large', label: 'A', style: { fontSize: '17px' } },
              { key: 'xlarge', label: 'A', style: { fontSize: '20px' } },
            ].map(({ key, label, style }) => (
              <button
                key={key}
                onClick={() => setTextSize(key)}
                className="py-2.5 rounded-lg text-center font-bold transition-all border"
                style={{
                  ...style,
                  backgroundColor: textSize === key ? ORANGE : 'transparent',
                  borderColor: textSize === key ? ORANGE : '#e0e0e0',
                  color: textSize === key ? '#fff' : '#666',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 dark:border-gray-800" />

        {/* High Contrast */}
        <ToggleRow
          icon={Contrast}
          title="High Contrast"
          desc="Increases contrast for better readability"
          active={highContrast}
          onToggle={() => setHighContrast(!highContrast)}
        />

        {/* Reduce Motion */}
        <ToggleRow
          icon={ZapOff}
          title="Reduce Motion"
          desc="Disables all animations and transitions"
          active={reduceMotion}
          onToggle={() => setReduceMotion(!reduceMotion)}
        />

        {/* Dyslexic Font */}
        <ToggleRow
          icon={Eye}
          title="Dyslexic-Friendly Font"
          desc="Switches to a more readable font designed for dyslexia"
          active={dyslexicFont}
          onToggle={() => setDyslexicFont(!dyslexicFont)}
        />

        {/* Divider */}
        <div className="border-t border-gray-100 dark:border-gray-800" />

        {/* Saturation */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Palette className="w-4 h-4 text-gray-500" />
            <div>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Color Saturation</p>
              <p className="text-[10px] text-gray-400 mt-0.5">Reduces visual intensity</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { key: 'normal', label: 'Normal' },
              { key: 'low', label: 'Low Color' },
              { key: 'grayscale', label: 'Grayscale' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSaturation(key)}
                className="py-2 rounded-lg text-xs font-semibold transition-all border"
                style={{
                  backgroundColor: saturation === key ? ORANGE : 'transparent',
                  borderColor: saturation === key ? ORANGE : '#e0e0e0',
                  color: saturation === key ? '#fff' : '#666',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 dark:border-gray-800" />

        {/* Reset */}
        <button
          onClick={resetAll}
          className="w-full py-2.5 flex items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All Settings
        </button>

        <p className="text-[10px] text-gray-400 text-center">
          Settings are saved to this device
        </p>
      </div>

      <style>{`
        .high-contrast {
          filter: contrast(1.3) brightness(1.05);
        }
        .high-contrast img {
          filter: contrast(1.1) brightness(1.0);
        }
        .reduce-motion *,
        .reduce-motion *::before,
        .reduce-motion *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
        .dyslexic-font body,
        .dyslexic-font p,
        .dyslexic-font span,
        .dyslexic-font a,
        .dyslexic-font button,
        .dyslexic-font li,
        .dyslexic-font input,
        .dyslexic-font textarea,
        .dyslexic-font h1,
        .dyslexic-font h2,
        .dyslexic-font h3,
        .dyslexic-font h4,
        .dyslexic-font h5,
        .dyslexic-font h6 {
          font-family: 'Atkinson Hyperlegible', 'Arial', sans-serif !important;
          letter-spacing: 0.02em !important;
          word-spacing: 0.05em !important;
          line-height: 1.6 !important;
        }
        .saturation-low {
          filter: saturate(0.4);
        }
        .saturation-grayscale {
          filter: grayscale(1);
        }
      `}</style>
    </div>
  );
}

/* ─── Toggle Row Helper ──────────────────────────────────────── */

function ToggleRow({ icon: Icon, title, desc, active, onToggle }: {
  icon: any;
  title: string;
  desc: string;
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-start gap-2.5 min-w-0">
        <Icon className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
        <div className="min-w-0">
          <p className="text-xs font-bold text-gray-700 dark:text-gray-300">{title}</p>
          <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">{desc}</p>
        </div>
      </div>
      <button
        onClick={onToggle}
        className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0"
        style={{ backgroundColor: active ? ORANGE : '#d1d5db' }}
        aria-label={`Toggle ${title}`}
      >
        <span
          className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform"
          style={{ transform: active ? 'translateX(20px)' : 'translateX(0)' }}
        />
      </button>
    </div>
  );
}

/* ─── MAIN HEADER ────────────────────────────────────────────── */

export function Header({ darkMode, toggleDarkMode }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const { count } = useCart();
  const a11yRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (a11yRef.current && !a11yRef.current.contains(e.target as Node)) {
        setA11yOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const openWhatsApp = () => {
    const msg = encodeURIComponent("Hello Dallas Grill! I'd like to place an order.");
    window.open(`https://wa.me/254117623326?text=${msg}`, '_blank');
  };

  const logoTextColor = darkMode ? '#ffffff' : '#1A1A1A';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/96 dark:bg-[#1A1A1A]/96 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">

        {/* Logo + Mobile menu toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5 text-gray-600 dark:text-gray-300" /> : <Menu className="w-5 h-5 text-gray-600 dark:text-gray-300" />}
          </button>

          <Link to="/" className="flex items-center gap-3" style={{ textDecoration: 'none' }}>
            <img
              src={dallasLogo}
              alt="Dallas Grill"
              className="w-10 h-10 object-cover rounded-full flex-shrink-0 border border-gray-100 dark:border-gray-800"
            />
            <div className="flex flex-col">
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em', fontSize: '1.25rem', lineHeight: 1 }}>
                <span style={{ color: ORANGE }}>DALLAS</span>{' '}
                <span style={{ color: logoTextColor }}>GRILL</span>
              </span>
              <span style={{ ...inter, fontSize: '0.58rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9a9a9a', lineHeight: 1.4 }}>
                Kiambu Town-Opposite Governor's Office
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              style={{ ...inter, fontSize: '0.8rem', fontWeight: 500, letterSpacing: '0.04em', color: '#555', textDecoration: 'none', transition: 'color 0.2s' }}
              className="dark:text-gray-400 hover:text-[#FF5B22] dark:hover:text-[#FF5B22]"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1">
          {/* Accessibility */}
          <div ref={a11yRef} className="relative">
            <button
              onClick={() => setA11yOpen(!a11yOpen)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Accessibility settings"
              title="Accessibility"
            >
              <Accessibility className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
            {a11yOpen && <AccessibilityPanel onClose={() => setA11yOpen(false)} />}
          </div>

          {/* Dark mode */}
          <button
            onClick={toggleDarkMode}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-4 h-4 text-gray-600 dark:text-gray-300" /> : <Moon className="w-4 h-4 text-gray-600" />}
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Cart"
          >
            <ShoppingCart className="w-4 h-4 text-gray-600 dark:text-gray-300" />
            {count > 0 && (
              <span
                className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full text-white text-[10px] font-bold"
                style={{ backgroundColor: ORANGE, fontFamily: "'Inter', sans-serif" }}
              >
                {count}
              </span>
            )}
          </Link>

          {/* WhatsApp CTA */}
          <button
            onClick={openWhatsApp}
            className="hidden sm:flex items-center gap-2 text-white text-sm font-semibold px-4 py-2.5 transition-colors hover:opacity-90"
            style={{ backgroundColor: ORANGE, ...inter, fontSize: '0.72rem', letterSpacing: '0.04em' }}
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden md:inline">Order Now</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="lg:hidden bg-white dark:bg-[#1A1A1A] border-t border-gray-100 dark:border-gray-800 py-4">
          <div className="flex flex-col px-4 gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className="py-3 px-2 hover:text-[#FF5B22] transition-colors border-b border-gray-50 dark:border-gray-900"
                style={{ ...inter, fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none', color: darkMode ? '#ccc' : '#444' }}
              >
                {label}
              </Link>
            ))}
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="py-3 px-2 text-gray-400 hover:text-[#FF5B22] transition-colors"
              style={{ ...inter, fontSize: '0.8rem', textDecoration: 'none' }}
            >
              Admin
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}