import { Menu, MessageCircle, Moon, Sun, X, ShoppingCart, Accessibility, Type, Contrast, ZapOff } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { useCart } from '../../context/CartContext';
import dallasLogo from '@/imports/DallasLogo-2.png';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const ORANGE = '#FF5B22';
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

const navLinks = [
  { to: '/menu',     label: 'Menu'     },
  { to: '/catering', label: 'Platters' },
  { to: '/gallery',  label: 'Gallery'  },
  { to: '/about',    label: 'About'    },
  { to: '/contact',  label: 'Contact'  },
];

function AccessibilityPanel({ onClose }: { onClose: () => void }) {
  const [textSize, setTextSize] = useState(() => localStorage.getItem('a11y_textSize') ?? 'normal');
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('a11y_contrast') === 'true');
  const [reduceMotion, setReduceMotion] = useState(() => localStorage.getItem('a11y_motion') === 'true');

  useEffect(() => {
    const root = document.documentElement;
    const sizes: Record<string, string> = { small: '14px', normal: '16px', large: '18px', xlarge: '20px' };
    root.style.fontSize = sizes[textSize] ?? '16px';
    localStorage.setItem('a11y_textSize', textSize);
  }, [textSize]);

  useEffect(() => {
    const root = document.documentElement;
    if (highContrast) root.classList.add('high-contrast');
    else root.classList.remove('high-contrast');
    localStorage.setItem('a11y_contrast', String(highContrast));
  }, [highContrast]);

  useEffect(() => {
    const root = document.documentElement;
    if (reduceMotion) root.classList.add('reduce-motion');
    else root.classList.remove('reduce-motion');
    localStorage.setItem('a11y_motion', String(reduceMotion));
  }, [reduceMotion]);

  return (
    <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-gray-800 shadow-xl z-50" style={{ ...inter }}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <p className="font-semibold text-sm text-gray-900 dark:text-white">Accessibility</p>
        <button onClick={onClose} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
          <X className="w-3.5 h-3.5 text-gray-400" />
        </button>
      </div>

      <div className="p-4 space-y-5">
        {/* Text Size */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Type className="w-3.5 h-3.5 text-gray-400" />
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Text Size</p>
          </div>
          <div className="flex gap-1">
            {['small', 'normal', 'large', 'xlarge'].map(size => (
              <button
                key={size}
                onClick={() => setTextSize(size)}
                className="flex-1 py-1.5 text-xs border transition-all"
                style={{
                  backgroundColor: textSize === size ? ORANGE : 'transparent',
                  borderColor: textSize === size ? ORANGE : '#e5e5e5',
                  color: textSize === size ? '#fff' : '#666',
                  fontSize: size === 'small' ? '10px' : size === 'large' ? '14px' : size === 'xlarge' ? '16px' : '12px',
                }}
              >
                A
              </button>
            ))}
          </div>
        </div>

        {/* High Contrast */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Contrast className="w-3.5 h-3.5 text-gray-400" />
            <div>
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">High Contrast</p>
              <p className="text-xs text-gray-400">Improves text readability</p>
            </div>
          </div>
          <button
            onClick={() => setHighContrast(!highContrast)}
            className="relative w-10 h-5 rounded-full transition-colors"
            style={{ backgroundColor: highContrast ? ORANGE : '#e5e5e5' }}
          >
            <span
              className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform"
              style={{ transform: highContrast ? 'translateX(20px)' : 'translateX(0)' }}
            />
          </button>
        </div>

        {/* Reduce Motion */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ZapOff className="w-3.5 h-3.5 text-gray-400" />
            <div>
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Reduce Motion</p>
              <p className="text-xs text-gray-400">Disables animations</p>
            </div>
          </div>
          <button
            onClick={() => setReduceMotion(!reduceMotion)}
            className="relative w-10 h-5 rounded-full transition-colors"
            style={{ backgroundColor: reduceMotion ? ORANGE : '#e5e5e5' }}
          >
            <span
              className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform"
              style={{ transform: reduceMotion ? 'translateX(20px)' : 'translateX(0)' }}
            />
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center pt-1">
          Settings are saved to this device
        </p>
      </div>

      <style>{`
        .high-contrast { filter: contrast(1.25); }
        .reduce-motion *, .reduce-motion *::before, .reduce-motion *::after {
          animation-duration: 0.01ms !important;
          transition-duration: 0.01ms !important;
        }
      `}</style>
    </div>
  );
}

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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/96 dark:bg-[#1A1A1A]/96 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link to="/" className="flex items-center gap-3" style={{ textDecoration: 'none' }}>
            <img
              src={dallasLogo}
              alt="Dallas Grill"
              className="w-10 h-10 object-cover rounded-full flex-shrink-0 border border-gray-100 dark:border-gray-800"
            />
            <div className="flex flex-col">
              <span
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  letterSpacing: '0.1em',
                  fontSize: '1.25rem',
                  lineHeight: 1,
                  color: '#1A1A1A',
                }}
                className="dark:text-white"
              >
                DALLAS GRILL
              </span>
              <span
                style={{
                  ...inter,
                  fontSize: '0.58rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#9a9a9a',
                  lineHeight: 1.4,
                }}
              >
                Kiambu CBD &amp; Butchery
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
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Cart"
          >
            <ShoppingCart className="w-4 h-4" />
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
            className="hidden sm:flex items-center gap-2 text-white text-sm font-semibold px-4 py-2.5 rounded-none transition-colors hover:opacity-90"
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
                style={{ ...inter, fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none', color: 'inherit' }}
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
