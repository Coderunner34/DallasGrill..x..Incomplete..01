import { Link } from 'react-router';
import { useState, useEffect } from 'react';
import {
  MessageCircle, ArrowRight, Flame, Star, MapPin, Clock, Phone,
  Waves, UtensilsCrossed, GlassWater, Users, Utensils, Layers,
  Heart, DollarSign,
} from 'lucide-react';
import { getMenuItems } from '../../utils/storage';

import heroImg from '@/imports/WhatsApp_Image_2026-07-05_at_13.13.37__1_-2.jpeg';
import igGridImg from '@/imports/dallas_big_ig_-2.jpg';
import interiorImg from '@/imports/WhatsApp_Image_2026-07-05_at_13.13.37-2.jpeg';

/* ─── Brand colours ────────────────────────────────────────────── */
const ORANGE  = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const CREAM   = '#F8F6F3';

/* ─── Font helpers ─────────────────────────────────────────────── */
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

/* ─── Static data ──────────────────────────────────────────────── */
const menuCategories = [
  { name: 'GRILLS',   icon: Flame,           id: 'choma'   },
  { name: 'FISH',     icon: Waves,           id: 'fish'    },
  { name: 'CHICKEN',  icon: Utensils,        id: 'kuku'    },
  { name: 'PLATTERS', icon: UtensilsCrossed, id: 'platters'},
  { name: 'FRIES',    icon: Layers,          id: 'sides'   },
  { name: 'DRINKS',   icon: GlassWater,      id: 'drinks'  },
];

const whyReasons = [
  { icon: Flame,       title: 'Freshly Grilled',   desc: 'Real charcoal, real fire. Every cut goes on the grill when you order — never reheated.' },
  { icon: Users,       title: 'Generous Portions',  desc: 'You will not leave hungry. Dallas portions are built for sharing and coming back.' },
  { icon: Heart,       title: 'Friendly Service',   desc: 'A warm, welcoming space where families, friends, and groups all feel at home.' },
  { icon: DollarSign,  title: 'Affordable Prices',  desc: 'Eat like a king. Spend like a local. The best value for grilled food in Kiambu.' },
  { icon: Clock,       title: 'Fast Preparation',   desc: 'Pre-order by phone to skip the wait. Fresh grilling takes time — we move fast.' },
];

const reviews = [
  { initial: 'J', bg: CHARCOAL,  name: 'James M.',  date: '2 weeks ago',  stars: 5, text: 'Great service and outstanding food. Finally a proper grill spot on our side of town. The nyama choma is something else.' },
  { initial: 'A', bg: '#C62828', name: 'Amara K.',  date: '1 month ago',  stars: 5, text: 'Best grilled fish in Kiambu. Huge portions, fresh ingredients, and the staff are genuinely welcoming. A hidden gem.' },
  { initial: 'G', bg: ORANGE,    name: 'Grace W.',  date: '3 weeks ago',  stars: 4, text: 'Dallas Grill is where you eat like a king without spending a fortune. The vuruga platter feeds a whole family.' },
  { initial: 'K', bg: '#2D5A27', name: 'Kevin O.',  date: '1 month ago',  stars: 5, text: 'Real charcoal, fresh meat, and the atmosphere is amazing. Families, couples, groups — everyone feels welcome here.' },
];

/* ─── Google "G" icon ──────────────────────────────────────────── */
function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.77h5.4a4.6 4.6 0 01-2 3.03v2.5h3.24C18.43 15.8 19.6 13.2 19.6 10.23z" fill="#4285F4"/>
      <path d="M10 20c2.7 0 4.97-.9 6.63-2.43l-3.24-2.5c-.9.6-2.05.96-3.39.96-2.6 0-4.8-1.76-5.59-4.12H1.07v2.57A10 10 0 0010 20z" fill="#34A853"/>
      <path d="M4.41 11.91A6 6 0 014.1 10c0-.67.11-1.32.31-1.91V5.52H1.07A10 10 0 000 10c0 1.61.38 3.14 1.07 4.48l3.34-2.57z" fill="#FBBC05"/>
      <path d="M10 3.98c1.47 0 2.79.5 3.83 1.5l2.86-2.86A10 10 0 001.07 5.52l3.34 2.57C5.2 5.73 7.4 3.98 10 3.98z" fill="#EA4335"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
export function Home() {
  const [menuItems, setMenuItems] = useState(getMenuItems());

  useEffect(() => {
    const id = setInterval(() => setMenuItems(getMenuItems()), 3000);
    return () => clearInterval(id);
  }, []);

  const popularItems = menuItems
    .filter(item => item.labels?.includes('Popular') && item.available !== false)
    .slice(0, 3);

  const openWhatsApp = () => {
    const msg = encodeURIComponent("Hello Dallas Grill! I'd like to place an order. Please share the menu.");
    window.open(`https://wa.me/254117623326?text=${msg}`, '_blank');
  };

  return (
    <div style={{ backgroundColor: CREAM }} className="dark:bg-[#0A0A0A]">

      {/* ══════════════════════════════════════════════
          1. HERO
      ══════════════════════════════════════════════ */}
      <section className="relative flex flex-col justify-end overflow-hidden" style={{ height: '100svh', minHeight: 680 }}>
        {/* Background photo — real Dallas Grill grill */}
        <img
          src={heroImg}
          alt="Nyama choma sizzling on the charcoal grill — Dallas Grill Kiambu"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 30%' }}
        />
        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #1A1A1A 0%, rgba(26,26,26,0.55) 50%, rgba(26,26,26,0.15) 100%)' }} />

        {/* Content */}
        <div className="relative z-10 w-full">
          <div className="max-w-7xl mx-auto px-6 pb-16 md:pb-24">
            {/* Location label */}
            <p style={{ ...inter, color: ORANGE, fontSize: '0.65rem', letterSpacing: '0.45em', textTransform: 'uppercase', marginBottom: 20 }}>
              Kiambu CBD — Opposite Governor's Office
            </p>

            {/* Main headline */}
            <h1
              style={{
                ...bebas,
                fontSize: 'clamp(3.2rem, 11vw, 9.5rem)',
                lineHeight: 0.9,
                color: '#ffffff',
                marginBottom: 28,
              }}
            >
              THE GRILL<br />
              THAT KEEPS<br />
              KIAMBU<br />
              <span style={{ color: ORANGE }}>COMING BACK.</span>
            </h1>

            {/* Sub copy */}
            <p
              style={{ ...inter, color: 'rgba(255,255,255,0.62)', fontSize: '1.1rem', maxWidth: 440, lineHeight: 1.65, marginBottom: 36 }}
            >
              Fresh charcoal grills, legendary platters, grilled fish, and unforgettable meals — shared with the people you love.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/menu"
                style={{
                  ...inter,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '16px 36px',
                  backgroundColor: ORANGE,
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.78rem',
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#E04E1B')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = ORANGE)}
              >
                Explore Menu
              </Link>
              <button
                onClick={openWhatsApp}
                style={{
                  ...inter,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '16px 36px',
                  border: '1px solid rgba(255,255,255,0.3)',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.78rem',
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  background: 'transparent',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s',
                }}
              >
                <MessageCircle size={15} />
                Order Online
              </button>
            </div>
          </div>

          {/* Info strip */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap gap-5" style={{ ...inter, fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}>
              <span>Open Daily</span><span>·</span>
              <span>Dine In</span><span>·</span>
              <span>Takeaway</span><span>·</span>
              <span>Delivery</span><span>·</span>
              <span>Reservations</span>
            </div>
          </div>
        </div>

        {/* Scroll line */}
        <div className="absolute bottom-20 right-7 z-10 flex flex-col items-center gap-2" style={{ ...inter, fontSize: '0.55rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>
          <div style={{ width: 1, height: 48, backgroundColor: 'rgba(255,255,255,0.15)', overflow: 'hidden', position: 'relative' }}>
            <div className="dg-scroll-line" />
          </div>
          Scroll
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          2. BRAND PROMISE — Good Food Is Better When Shared
      ══════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CREAM, padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2
              style={{
                ...bebas,
                fontSize: 'clamp(3.5rem, 8vw, 7.5rem)',
                lineHeight: 0.88,
                color: CHARCOAL,
              }}
              className="dark:text-white"
            >
              GOOD FOOD<br />
              IS BETTER<br />
              WHEN<br />
              <span style={{ color: ORANGE }}>SHARED.</span>
            </h2>
            <p style={{ ...inter, color: '#666', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 400, marginTop: 28 }} className="dark:text-gray-400">
              From family platters to birthday celebrations — every table at Dallas Grill creates a memory worth coming back for.
            </p>
            <Link
              to="/catering"
              style={{
                ...inter,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                marginTop: 36,
                color: ORANGE,
                fontWeight: 600,
                fontSize: '0.75rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderBottom: `1px solid rgba(255,91,34,0.4)`,
                paddingBottom: 2,
              }}
            >
              Explore Platters <ArrowRight size={14} />
            </Link>
          </div>

          <div className="aspect-[3/4] lg:aspect-auto overflow-hidden dg-photo-hover" style={{ height: 580 }}>
            <img
              src={igGridImg}
              alt="Families and friends sharing meals at Dallas Grill Kiambu"
              className="w-full h-full object-cover dg-zoom-img"
            />
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          3. THE VURUGA PLATTER — Signature Hero
      ══════════════════════════════════════════════ */}
      <section
        style={{ backgroundColor: '#0D0D0D', padding: '10rem 1.5rem', position: 'relative', overflow: 'hidden' }}
      >
        {/* Ambient glow */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,91,34,0.12) 0%, transparent 70%)`, pointerEvents: 'none' }} />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.65em', textTransform: 'uppercase', marginBottom: 24 }}>
            Signature
          </p>
          <h2
            style={{
              ...bebas,
              fontSize: 'clamp(3rem, 11vw, 9rem)',
              lineHeight: 0.88,
              color: '#ffffff',
              marginBottom: 24,
            }}
          >
            THE VURUGA<br />PLATTER
          </h2>
          <p style={{ ...inter, color: 'rgba(255,255,255,0.45)', fontSize: '1.05rem', marginBottom: 8 }}>
            Feeds Four &nbsp;·&nbsp; KES 2,200
          </p>
          <p style={{ ...inter, color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: 52 }}>
            Nyama Choma &nbsp;·&nbsp; Grilled Chicken &nbsp;·&nbsp; Fries &nbsp;·&nbsp; Ugali &nbsp;·&nbsp; Kachumbari &nbsp;·&nbsp; Sauces
          </p>
          <button
            onClick={openWhatsApp}
            className="dg-order-btn"
            style={{
              ...inter,
              padding: '18px 52px',
              backgroundColor: ORANGE,
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.78rem',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.2s, box-shadow 0.2s',
            }}
          >
            Order Now
          </button>
          <p style={{ ...inter, color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', letterSpacing: '0.2em', marginTop: 20, textTransform: 'uppercase' }}>
            Available for dine in, takeaway &amp; delivery
          </p>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          4. WHAT ARE YOU CRAVING — Categories
      ══════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CREAM, padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
        <div className="max-w-7xl mx-auto">
          <div style={{ marginBottom: 60 }}>
            <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>
              Our Menu
            </p>
            <h2
              style={{
                ...bebas,
                fontSize: 'clamp(2.5rem, 7vw, 6.5rem)',
                lineHeight: 0.88,
                color: CHARCOAL,
              }}
              className="dark:text-white"
            >
              WHAT ARE YOU<br />CRAVING TODAY?
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {menuCategories.map((cat) => (
              <Link
                key={cat.id}
                to="/menu"
                className="dg-category-card group flex flex-col items-center gap-4 py-10 px-4 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-gray-800 transition-all duration-300"
                style={{ textDecoration: 'none' }}
              >
                <cat.icon size={26} style={{ color: ORANGE }} />
                <span
                  style={{ ...bebas, letterSpacing: '0.1em', fontSize: '1.1rem', color: CHARCOAL }}
                  className="dark:text-white dg-category-label"
                >
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link
              to="/menu"
              style={{
                ...inter,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                color: CHARCOAL,
                fontWeight: 600,
                fontSize: '0.75rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderBottom: `1px solid ${CHARCOAL}`,
                paddingBottom: 2,
              }}
              className="dark:text-white dark:border-white dg-menu-link"
            >
              View Full Menu <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          5. BEST SELLERS
      ══════════════════════════════════════════════ */}
      {popularItems.length > 0 && (
        <section style={{ backgroundColor: '#F0EDE8', padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
          <div className="max-w-7xl mx-auto">
            <div style={{ marginBottom: 56 }}>
              <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>
                Fan Favorites
              </p>
              <h2 style={{ ...bebas, fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 0.88, color: CHARCOAL }} className="dark:text-white">
                EVERYONE'S<br />ORDERING THIS
              </h2>
            </div>

            <div className="grid md:grid-cols-3" style={{ gap: 2 }}>
              {popularItems.map((item) => (
                <Link
                  key={item.id}
                  to="/menu"
                  style={{ textDecoration: 'none', position: 'relative', display: 'block' }}
                  className="group dg-seller-card overflow-hidden"
                >
                  <div style={{ aspectRatio: '4/5', overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover dg-zoom-img"
                      style={{ opacity: 0.82, transition: 'transform 0.7s ease, opacity 0.3s' }}
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #1A1A1A 0%, transparent 55%)' }} />
                  </div>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem' }}>
                    <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: 6 }}>
                      {item.labels?.[0] ?? 'Popular'}
                    </p>
                    <h3 style={{ ...bebas, fontSize: '2rem', color: '#ffffff', lineHeight: 1, marginBottom: 12 }}>
                      {item.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ ...bebas, fontSize: '1.6rem', color: '#ffffff' }}>
                        KES {item.price.toLocaleString()}
                      </span>
                      <span
                        style={{ ...inter, fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.15)', padding: '5px 12px', letterSpacing: '0.15em', textTransform: 'uppercase', transition: 'border-color 0.2s, color 0.2s' }}
                        className="dg-add-label"
                      >
                        View
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}


      {/* ══════════════════════════════════════════════
          6. WHY DALLAS GRILL
      ══════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CREAM, padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
        <div className="max-w-7xl mx-auto">
          <div style={{ marginBottom: 56 }}>
            <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>
              Why Dallas
            </p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2.5rem, 7vw, 6rem)', lineHeight: 0.88, color: CHARCOAL }} className="dark:text-white">
              WHY PEOPLE<br />KEEP COMING BACK
            </h2>
          </div>

          <div className="grid md:grid-cols-5" style={{ gap: 1, background: '#e5e5e5' }} id="why-grid">
            {whyReasons.map((r, i) => (
              <div
                key={i}
                style={{ backgroundColor: CREAM, padding: '2.5rem 2rem' }}
                className="dark:bg-[#111111]"
              >
                <div
                  style={{ width: 44, height: 44, border: `1px solid rgba(255,91,34,0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}
                >
                  <r.icon size={20} style={{ color: ORANGE }} />
                </div>
                <h3 style={{ ...bebas, fontSize: '1.3rem', letterSpacing: '0.05em', color: CHARCOAL, marginBottom: 12 }} className="dark:text-white">
                  {r.title}
                </h3>
                <p style={{ ...inter, fontSize: '0.85rem', color: '#6b6b6b', lineHeight: 1.65 }} className="dark:text-gray-400">
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          7. CUSTOMER MOMENTS
      ══════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CREAM, padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 24 }}>
              Real Moments
            </p>
            <h2 style={{ ...bebas, fontSize: 'clamp(3rem, 7vw, 6.5rem)', lineHeight: 0.88, color: CHARCOAL }} className="dark:text-white">
              FAMILIES.<br />FRIENDS.<br /><span style={{ color: ORANGE }}>MEMORIES.</span>
            </h2>
            <p style={{ ...inter, color: '#666', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 400, marginTop: 28, marginBottom: 36 }} className="dark:text-gray-400">
              Dallas Grill isn't just about the food. It's about the people around the table — the celebrations, the ordinary Tuesdays, the long lunches.
            </p>
            <a
              href="https://www.instagram.com/dallasgrill_kiambu/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...inter,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                color: ORANGE,
                fontWeight: 600,
                fontSize: '0.75rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderBottom: `1px solid rgba(255,91,34,0.4)`,
                paddingBottom: 2,
              }}
            >
              @dallasgrill_kiambu <ArrowRight size={13} />
            </a>
            <div style={{ marginTop: 8 }}>
              <a
                href="https://www.tiktok.com/@_dallasgrill"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...inter,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  color: '#888',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  marginTop: 12,
                }}
              >
                86K+ TikTok views &amp; counting <ArrowRight size={13} />
              </a>
            </div>
          </div>

          <div className="dg-photo-hover overflow-hidden" style={{ aspectRatio: '1/1' }}>
            <img
              src={igGridImg}
              alt="Dallas Grill customers — families, friends, and celebrations"
              className="w-full h-full object-cover dg-zoom-img"
            />
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          8. GOOGLE REVIEWS
      ══════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CREAM, padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
        <div className="max-w-7xl mx-auto">
          <div style={{ marginBottom: 56 }}>
            <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>
              Reviews
            </p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 0.88, color: CHARCOAL }} className="dark:text-white">
              WHAT OUR<br />CUSTOMERS SAY
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reviews.map((r, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 16,
                  padding: '1.5rem',
                  border: '1px solid #ece9e4',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
                className="dark:bg-[#1A1A1A] dark:border-gray-800"
              >
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 40, height: 40, borderRadius: '50%',
                        backgroundColor: r.bg,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#ffffff', fontWeight: 700, fontSize: '0.9rem',
                        fontFamily: "'Inter', sans-serif",
                        flexShrink: 0,
                      }}
                    >
                      {r.initial}
                    </div>
                    <div>
                      <p style={{ ...inter, fontWeight: 600, fontSize: '0.875rem', color: CHARCOAL, marginBottom: 2 }} className="dark:text-white">
                        {r.name}
                      </p>
                      <p style={{ ...inter, fontSize: '0.72rem', color: '#9a9a9a' }}>{r.date}</p>
                    </div>
                  </div>
                  <GoogleG />
                </div>

                {/* Stars */}
                <div style={{ display: 'flex', gap: 2 }}>
                  {Array.from({ length: r.stars }).map((_, s) => (
                    <Star key={s} size={13} fill="#FBBF24" stroke="none" />
                  ))}
                </div>

                {/* Text */}
                <p style={{ ...inter, fontSize: '0.85rem', color: '#555', lineHeight: 1.65 }} className="dark:text-gray-400">
                  "{r.text}"
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <a
              href="https://www.google.com/search?q=Dallas+Grill+Kiambu+reviews"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...inter, fontSize: '0.8rem', color: '#888', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              See all reviews on Google <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════
          9. FIND US
      ══════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CHARCOAL, padding: '7rem 1.5rem' }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 24 }}>
              Location
            </p>
            <h2 style={{ ...bebas, fontSize: 'clamp(3rem, 7vw, 6rem)', lineHeight: 0.88, color: '#ffffff', marginBottom: 52 }}>
              FIND US
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              {[
                { Icon: MapPin, title: 'Address', body: 'Kiambu CBD, Opposite Governor\'s Office\nKiambu Town, Kenya' },
                { Icon: Clock,  title: 'Hours',   body: 'Monday – Sunday\nOpen Daily · Closes 11 PM' },
                { Icon: Phone,  title: 'Phone',   body: '0117 623326', href: 'tel:0117623326' },
              ].map(({ Icon, title, body, href }) => (
                <div key={title} style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
                  <div style={{ width: 44, height: 44, border: '1px solid rgba(255,91,34,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={18} style={{ color: ORANGE }} />
                  </div>
                  <div>
                    <p style={{ ...inter, fontWeight: 600, fontSize: '0.8rem', color: '#ffffff', marginBottom: 6 }}>{title}</p>
                    {href
                      ? <a href={href} style={{ ...inter, fontSize: '0.9rem', color: ORANGE, textDecoration: 'none', display: 'block', whiteSpace: 'pre-line' }}>{body}</a>
                      : <p style={{ ...inter, fontSize: '0.9rem', color: 'rgba(255,255,255,0.45)', whiteSpace: 'pre-line' }}>{body}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 48 }}>
              <button
                onClick={openWhatsApp}
                style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', backgroundColor: '#25D366', color: '#ffffff', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s' }}
              >
                <MessageCircle size={15} />
                Order on WhatsApp
              </button>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Dallas+Grill+Kiambu+CBD"
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', border: '1px solid rgba(255,255,255,0.2)', color: '#ffffff', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', transition: 'border-color 0.2s' }}
              >
                <MapPin size={15} />
                Get Directions
              </a>
            </div>
          </div>

          {/* Right — interior photo */}
          <div className="dg-photo-hover overflow-hidden" style={{ aspectRatio: '1/1' }}>
            <img
              src={interiorImg}
              alt="Dallas Grill dining space — Kiambu CBD"
              className="w-full h-full object-cover dg-zoom-img"
            />
          </div>
        </div>
      </section>


      {/* ── Micro-animation styles ── */}
      <style>{`
        /* Scroll line pulse */
        .dg-scroll-line {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 50%;
          background: rgba(255,255,255,0.5);
          animation: dgScrollLine 2s ease-in-out infinite;
        }
        @keyframes dgScrollLine {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }

        /* Photo hover zoom */
        .dg-zoom-img { transition: transform 0.8s ease; }
        .dg-photo-hover:hover .dg-zoom-img { transform: scale(1.06); }

        /* Category card hover */
        .dg-category-card:hover {
          background-color: ${CHARCOAL} !important;
          border-color: ${CHARCOAL} !important;
        }
        .dg-category-card:hover .dg-category-label {
          color: #ffffff !important;
        }

        /* Menu link hover */
        .dg-menu-link:hover {
          color: ${ORANGE} !important;
          border-color: ${ORANGE} !important;
        }

        /* Seller card hover */
        .dg-seller-card:hover .dg-zoom-img { opacity: 1 !important; }
        .dg-seller-card:hover .dg-add-label {
          border-color: ${ORANGE} !important;
          color: ${ORANGE} !important;
        }

        /* Order button glow */
        .dg-order-btn:hover {
          background-color: #E04E1B !important;
          box-shadow: 0 0 40px rgba(255,91,34,0.45) !important;
        }
      `}</style>
    </div>
  );
}
