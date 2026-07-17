import { Link } from 'react-router';
import { 
  MapPin, Clock, Phone, MessageCircle, Star, 
  Instagram, Music, Users, Flame, Heart, DollarSign,
  ArrowRight, Sparkles, Truck
} from 'lucide-react';

/* ─── Brand colours — matching Home page ─────────────────────── */
const ORANGE   = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const CREAM    = '#F8F6F3';

/* ─── Font helpers ─────────────────────────────────────────────── */
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

/* ─── Real reviews ─────────────────────────────────────────────── */
const reviews = [
  {
    name: 'Sam Irungu',
    text: 'This is a great place, I love their choma swoori. Now if I want to come with my family, where is the menu so I can check it out, what you have and what you sell.',
    food: 5, service: 4, atmosphere: 5,
  },
  {
    name: 'Kevo Njihia',
    text: 'Good food, soft tender meat. I would like to order from my office, provide a menu and delivery options.',
    food: 4, service: 3, atmosphere: 2,
  },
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

export function About() {
  const openWhatsApp = () => {
    window.open(`https://wa.me/254117623326?text=${encodeURIComponent("Hello Dallas Grill! I'd like to place an order.")}`, '_blank');
  };

  return (
    <div style={{ backgroundColor: CREAM }} className="dark:bg-[#0A0A0A]">

      {/* ════════════════════════════════════════════════════════════
          HERO — Split layout. Matching Home page.
          ════════════════════════════════════════════════════════════ */}
      <section className="min-h-[70vh] flex flex-col lg:flex-row">
        <div className="lg:w-3/5 h-[40vh] lg:h-auto lg:min-h-[70vh] overflow-hidden bg-gray-800">
         
          <img
            src="src/imports/dallas_big_ig_-2.jpg"
            alt="Dallas Grill Kiambu — the grill and atmosphere"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:w-2/5 flex items-center px-6 sm:px-10 lg:px-14 py-14 lg:py-20" style={{ backgroundColor: CHARCOAL }}>
          <div className="w-full max-w-md">
            <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 24 }}>
              About Dallas Grill
            </p>
            <h1 style={{ ...bebas, fontSize: 'clamp(2.5rem, 6vw, 6rem)', lineHeight: 0.9, color: '#ffffff', marginBottom: 20 }}>
              Kiambu's Grill<br />House.
            </h1>
            <p style={{ ...inter, color: 'rgba(255,255,255,0.5)', fontSize: 'clamp(0.9rem, 1.3vw, 1.05rem)', lineHeight: 1.7, marginBottom: 32 }}>
              Fresh meat. Real fire. A hidden gem in the heart of Kiambu CBD, opposite the Governor's Office. This is where choma becomes a celebration.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={openWhatsApp} style={{ ...inter, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px 28px', backgroundColor: ORANGE, color: '#ffffff', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s' }}>
                <MessageCircle size={15} />Order on WhatsApp
              </button>
              <Link to="/menu" style={{ ...inter, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px 28px', border: '1px solid rgba(255,255,255,0.25)', color: '#ffffff', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', transition: 'border-color 0.2s' }}>View Menu</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          THE STORY
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CREAM, padding: 'clamp(4rem, 7vw, 8rem) 1.5rem' }} className="dark:bg-[#111111]">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>The Story</p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 0.88, color: CHARCOAL, marginBottom: 24 }} className="dark:text-white">
              FROM KIAMBU,<br />FOR KIAMBU.
            </h2>
            <p style={{ ...inter, color: '#666', fontSize: 'clamp(0.9rem, 1.2vw, 1rem)', lineHeight: 1.8, marginBottom: 16 }} className="dark:text-gray-400">
              Dallas Grill sits in the heart of Kiambu CBD, directly opposite the Governor's Office. We started with a simple belief: fresh meat, real charcoal, no shortcuts.
            </p>
            <p style={{ ...inter, color: '#666', fontSize: 'clamp(0.9rem, 1.2vw, 1rem)', lineHeight: 1.8, marginBottom: 16 }} className="dark:text-gray-400">
              Every cut goes on the grill when you order. Our choma sufuria is slow-cooked with a secret blend of spices. Our vuruga platters went viral on TikTok for a reason. And our chips loaded with mbuzi wet fry? People drive from Nairobi just for that.
            </p>
            <p style={{ ...inter, color: '#999', fontSize: 'clamp(0.85rem, 1.1vw, 0.95rem)', lineHeight: 1.8 }} className="dark:text-gray-500">
              We're open from 6 AM to 11 PM, every single day. Dine in, takeaway, or delivery. Everyone is welcome.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl dg-photo-hover" style={{ aspectRatio: '1/1' }}>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbJeed9EYA8UGzR1azyVOSi7RubGeZ3CI58TyWIGJ7Meox4BYr14M0KX2v&s=10" />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          WHAT WE STAND FOR
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#0D0D0D', padding: 'clamp(4rem, 7vw, 8rem) 1.5rem' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>What We Stand For</p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 0.88, color: '#ffffff' }}>THE DALLAS<br />DIFFERENCE.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
            {[
              { icon: Flame, title: 'Freshly Grilled', desc: 'Real charcoal. Real fire. Every cut goes on the grill when you order.' },
              { icon: Users, title: 'Generous Portions', desc: 'You will not leave hungry. Our portions are built for sharing and coming back for more.' },
              { icon: DollarSign, title: 'Affordable Prices', desc: 'Eat like a king. Spend like a local. The best value for grilled food in Kiambu.' },
              { icon: Clock, title: 'Open Daily', desc: '6 AM to 11 PM, every day. Breakfast choma through to late-night grill sessions.' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{ backgroundColor: '#1A1A1A', padding: 'clamp(1.5rem, 3vw, 2.5rem)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ width: 44, height: 44, border: '1px solid rgba(255,91,34,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                    <Icon size={20} style={{ color: ORANGE }} />
                  </div>
                  <h3 style={{ ...bebas, fontSize: '1.2rem', letterSpacing: '0.05em', color: '#ffffff', marginBottom: 10 }}>{item.title}</h3>
                  <p style={{ ...inter, fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          REVIEWS
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CREAM, padding: 'clamp(4rem, 7vw, 8rem) 1.5rem' }} className="dark:bg-[#111111]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (<Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />))}
            </div>
            <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>Reviews</p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2.5rem, 5vw, 5rem)', lineHeight: 0.88, color: CHARCOAL }} className="dark:text-white">WHAT PEOPLE SAY.</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {reviews.map((r, i) => (
              <div key={i} style={{ backgroundColor: '#ffffff', borderRadius: 16, padding: 'clamp(1.5rem, 2.5vw, 2rem)', border: '1px solid #ece9e4', display: 'flex', flexDirection: 'column', gap: 14 }} className="dark:bg-[#1A1A1A] dark:border-gray-800">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: i === 0 ? ORANGE : CHARCOAL, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 700, fontSize: '0.9rem', fontFamily: "'Inter', sans-serif" }}>{r.name.charAt(0)}</div>
                    <div>
                      <p style={{ ...inter, fontWeight: 600, fontSize: '0.9rem', color: CHARCOAL, marginBottom: 2 }} className="dark:text-white">{r.name}</p>
                      <p style={{ ...inter, fontSize: '0.72rem', color: '#999' }}>Google Review</p>
                    </div>
                  </div>
                  <GoogleG />
                </div>
                <div style={{ display: 'flex', gap: 2 }}>{Array.from({ length: 5 }).map((_, s) => (<Star key={s} size={13} fill="#FBBF24" stroke="none" />))}</div>
                <p style={{ ...inter, fontSize: '0.9rem', color: '#555', lineHeight: 1.7 }} className="dark:text-gray-400">"{r.text}"</p>
                <div style={{ display: 'flex', gap: 20, paddingTop: 8, borderTop: '1px solid #ece9e4' }} className="dark:border-gray-800">
                  <span style={{ ...inter, fontSize: '0.7rem', color: '#999' }}>Food {r.food}/5</span>
                  <span style={{ ...inter, fontSize: '0.7rem', color: '#999' }}>Service {r.service}/5</span>
                  <span style={{ ...inter, fontSize: '0.7rem', color: '#999' }}>Atmosphere {r.atmosphere}/5</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          VISIT US
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CHARCOAL, padding: 'clamp(4rem, 7vw, 8rem) 1.5rem' }}>
        <div className="max-w-4xl mx-auto text-center">
          
          <h2 style={{ ...bebas, fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', lineHeight: 0.88, color: '#ffffff', marginBottom: 16 }}>VISIT US.</h2>
          <p style={{ ...inter, color: 'rgba(255,255,255,0.4)', fontSize: 'clamp(0.9rem, 1.2vw, 1rem)', marginBottom: 48 }}>Kiambu CBD, opposite the Governor's Office. Follow the smoke.</p>
          
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {[
              { icon: MapPin, label: 'Address', value: 'Kiambu CBD\nOpposite Governor\'s Office' },
              { icon: Clock, label: 'Hours', value: '6 AM – 11 PM\nEvery Day' },
              { icon: Phone, label: 'Contact', value: '0117 623326' },
            ].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.label} style={{ backgroundColor: '#1A1A1A', padding: 'clamp(1.5rem, 2vw, 2rem)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ width: 44, height: 44, border: '1px solid rgba(255,91,34,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <Icon size={18} style={{ color: ORANGE }} />
                  </div>
                  <h4 style={{ ...inter, fontSize: '0.65rem', fontWeight: 600, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8 }}>{item.label}</h4>
                  <p style={{ ...inter, fontSize: '0.9rem', color: '#ffffff', fontWeight: 600, whiteSpace: 'pre-line' }}>{item.value}</p>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 20px', backgroundColor: 'rgba(255,91,34,0.1)', border: '1px solid rgba(255,91,34,0.2)', marginBottom: 32 }}>
            <Truck className="w-4 h-4 text-[#FF5B22]" />
            <span style={{ ...inter, fontSize: '0.85rem', color: ORANGE, fontWeight: 600 }}>Free delivery on orders above KES 2,000 within Kiambu</span>
          </div>

          <button onClick={openWhatsApp} style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 10, padding: '16px 40px', backgroundColor: '#25D366', color: '#ffffff', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s' }}>
            <MessageCircle size={16} />Order on WhatsApp
          </button>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          FOOTER
          ════════════════════════════════════════════════════════════ */}
      <footer style={{ backgroundColor: '#0A0A0A', padding: 'clamp(2rem, 4vw, 3rem) 1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span style={{ ...bebas, fontSize: '1.3rem', color: '#ffffff', letterSpacing: '0.1em' }}>DALLAS GRILL</span>
            <span style={{ ...inter, fontSize: '0.6rem', color: ORANGE, letterSpacing: '0.3em', textTransform: 'uppercase' }}>#homeofresh</span>
          </div>
          <span style={{ ...inter, fontSize: '0.72rem', color: 'rgba(255,255,255,0.25)' }}>Kiambu CBD · 6 AM – 11 PM · Daily</span>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/dallasgrill_kiambu/" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-[#FF5B22] transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="https://www.tiktok.com/@_dallasgrill" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-[#FF5B22] transition-colors"><Music className="w-4 h-4" /></a>
            <a href="https://www.facebook.com/p/Dallas-Grill-Kiambu-61576084894770/" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-[#FF5B22] transition-colors"><Users className="w-4 h-4" /></a>
          </div>
        </div>
        <p style={{ ...inter, fontSize: '0.65rem', color: 'rgba(255,255,255,0.1)', textAlign: 'center', marginTop: 20 }}>&copy; {new Date().getFullYear()} Dallas Grill Kiambu. Made with fire in Kiambu, Kenya.</p>
      </footer>

      <style>{`
        .dg-zoom-img { transition: transform 0.8s ease; }
        .dg-photo-hover:hover .dg-zoom-img { transform: scale(1.06); }
      `}</style>
    </div>
  );
}