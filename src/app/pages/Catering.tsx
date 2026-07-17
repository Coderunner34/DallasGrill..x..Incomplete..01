import { useState } from 'react';
import { 
  Calendar, Clock, Users, Phone, MapPin, Check, ChevronRight, 
  Star, MessageCircle, Flame, Sparkles, Truck, Instagram, Music, Facebook,
  ArrowRight, Gift, Crown, Trophy, Shield
} from 'lucide-react';
import { Link } from 'react-router';

/* ─── Brand colours — matching Home page ─────────────────────── */
const ORANGE   = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const CREAM    = '#F8F6F3';

/* ─── Font helpers ─────────────────────────────────────────────── */
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

/* ─── Real Dallas Grill Platters ───────────────────────────────── */
const platters = [
  {
    id: 'platter-two',
    name: 'Platter for Two',
    price: '1,800',
    tagline: 'The perfect date night or casual catch-up.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
    includes: ['½ Kg Choma (Beef or Pork)', '½ Chicken (Choma or Fried)', '2 Ugalis', 'Kachumbari', 'Greens', '2 Sodas'],
    serves: 'Serves 2',
  },
  {
    id: 'vuruga',
    name: 'The Vuruga Platter',
    price: '2,200',
    tagline: 'The one that went viral. The one everyone talks about.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    includes: ['Nyama Choma', 'Grilled Chicken', 'Fries', 'Ugali', 'Kachumbari', 'Sauces'],
    serves: 'Serves 4',
    badge: 'Most Popular',
  },
  {
    id: 'platter-four',
    name: 'Platter for Four',
    price: '2,200',
    tagline: 'Built for the squad. Zero leftovers guaranteed.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpBTEQntO3RpR17GwdN0tW1avJbj7Ro9I-ULG9GPF2-Q&s=10',
    includes: ['½ Mbuzi Choma or Fried', '½ Chicken Choma or Fried', 'Ugali', '2 Chapatis', 'Mukimo', 'Pilau', 'Greens', 'Kachumbari', 'Chips', '1 Ltr Soda'],
    serves: 'Serves 4',
  },
  {
    id: 'biggie',
    name: 'Biggie Platter',
    price: '2,500',
    tagline: 'Go big or go home. This is the statement platter.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDyl3ANpOdHrFKK4K1FKdkgM_b2cJgGoEJKgiv_RjBvg&s=10',
    includes: ['Mbuzi Choma', 'Kuku Kienyeji', 'Fries', 'Kachumbari', 'Ugali', 'Drinks'],
    serves: 'Serves 3–4',
  },
  {
    id: 'family',
    name: 'Family Platter',
    price: '4,500',
    tagline: 'The full Dallas experience. Feed the whole family.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnK_Oy39IuJFWkiHwTF3-bIEluBg_-5RCvFCr30NHyHw&s=10',
    includes: ['1 Kg Mbuzi or Pork', '½ Chicken', '2 Chips + Masala Chips', 'Ugali', '4 Samosas', 'Kachumbari', '4 Sausages', '3 Chapatis', '2 Ltr Soda'],
    serves: 'Serves 4–6',
    badge: 'Best Value',
  },
  {
    id: 'sufuria',
    name: 'Sufuria Special',
    price: '3,000',
    tagline: 'Mixed meats slow-cooked in a sufuria. Weekend legend.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmav-xNxIyaR7qE5c5Ec8uKogkeqFRhf8eBqeRM7oqCg&s=10',
    includes: ['Mixed Meats (Goat, Beef, Chicken)', 'Potatoes & Carrots', 'Secret Spice Blend', 'Kachumbari', 'Ugali or Chapati'],
    serves: 'Serves 4–5',
    badge: 'Weekend Special',
  },
];

const deliveryZones = [
  { zone: 'Kiambu CBD', distance: '0–2 km', fee: 'FREE' },
  { zone: 'Town Outskirts', distance: '2–5 km', fee: 'KES 50' },
  { zone: 'Extended Area', distance: '5–10 km', fee: 'KES 100' },
  { zone: 'Outer Kiambu', distance: '10–15 km', fee: 'KES 150' },
];

export function Catering() {
  const [activePlatter, setActivePlatter] = useState<string | null>(null);

  const openWhatsApp = (platter?: any) => {
    let msg = "Hello Dallas Grill! I'd like to order a platter.";
    if (platter) {
      msg = `Hello Dallas Grill! I'd like to order:\n\n${platter.name} — KES ${platter.price}\n\nPlease share details.`;
    }
    window.open(`https://wa.me/254117623326?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleJoinClub = () => {
    window.open(`https://wa.me/254117623326?text=${encodeURIComponent("Hello! I'd like to join the Choma Club. Please sign me up!")}`, '_blank');
  };

  return (
    <div style={{ backgroundColor: CREAM }} className="dark:bg-[#0A0A0A]">

      {/* ════════════════════════════════════════════════════════════
          HERO
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CHARCOAL, padding: 'clamp(5rem, 10vw, 9rem) 1.5rem clamp(4rem, 8vw, 7rem) 1.5rem', textAlign: 'center' }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8" style={inter}>
            <Flame className="w-3.5 h-3.5 text-[#FF5B22]" />
            <span className="text-xs text-white/50 font-semibold uppercase tracking-wider">Built for Sharing</span>
          </div>
          <h1 style={{ ...bebas, fontSize: 'clamp(2.8rem, 8vw, 7rem)', lineHeight: 0.9, color: '#ffffff', marginBottom: 'clamp(12px, 2vw, 20px)' }}>
            PLATTERS FOR<br /><span style={{ color: ORANGE }}>EVERY TABLE.</span>
          </h1>
          <p style={{ ...inter, color: 'rgba(255,255,255,0.5)', fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)', maxWidth: 500, margin: '0 auto', lineHeight: 1.7, marginBottom: 'clamp(32px, 4vw, 44px)' }}>
            From Sunday lunch with the family to birthday celebrations with the crew. Every platter is charcoal-grilled fresh and built for sharing.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#platters-grid" onClick={e => { e.preventDefault(); document.getElementById('platters-grid')?.scrollIntoView({ behavior: 'smooth' }); }} style={{ ...inter, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 'clamp(14px, 2vw, 18px) clamp(28px, 4vw, 44px)', backgroundColor: ORANGE, color: '#ffffff', fontWeight: 600, fontSize: 'clamp(0.72rem, 1.3vw, 0.82rem)', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', transition: 'background-color 0.2s ease', cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#E04E1B')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = ORANGE)}>
              View Platters
            </a>
            <button onClick={() => openWhatsApp()} style={{ ...inter, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 'clamp(14px, 2vw, 18px) clamp(28px, 4vw, 44px)', border: '1px solid rgba(255,255,255,0.3)', color: '#ffffff', fontWeight: 600, fontSize: 'clamp(0.72rem, 1.3vw, 0.82rem)', letterSpacing: '0.1em', textTransform: 'uppercase', background: 'transparent', cursor: 'pointer', transition: 'border-color 0.2s ease' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = ORANGE; e.currentTarget.style.color = ORANGE; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#ffffff'; }}>
              <MessageCircle size={16} />Order Now
            </button>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          PLATTERS GRID
          ════════════════════════════════════════════════════════════ */}
      <section id="platters-grid" style={{ backgroundColor: CREAM, padding: 'clamp(3rem, 6vw, 6rem) 1.5rem' }} className="dark:bg-[#111111]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 12 }}>Our Platters</p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2rem, 5vw, 4.5rem)', lineHeight: 0.9, color: CHARCOAL }} className="dark:text-white">
              CHOOSE YOUR<br /><span style={{ color: ORANGE }}>FEAST.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {platters.map((platter) => (
              <div
                key={platter.id}
                className={`rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                  activePlatter === platter.id
                    ? 'border-[#FF5B22]/50 bg-[#FF5B22]/5'
                    : 'border-gray-100 dark:border-white/5 bg-white dark:bg-[#1A1A1A] hover:border-gray-300 dark:hover:border-white/10'
                }`}
                onClick={() => setActivePlatter(activePlatter === platter.id ? null : platter.id)}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-200 dark:bg-gray-800">
                  <img src={platter.image} alt={platter.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
                  {platter.badge && (
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1.5 bg-[#FF5B22] text-white rounded-full text-xs font-bold shadow-lg" style={inter}>{platter.badge}</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold" style={{ ...bebas, color: CHARCOAL }} className="dark:text-white">{platter.name}</h3>
                    <span className="text-lg font-bold text-[#FF5B22]" style={bebas}>KES {platter.price}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-white/40 mb-3" style={inter}>{platter.tagline}</p>
                  
                  {activePlatter === platter.id && (
                    <div className="mb-4 pt-4 border-t border-gray-100 dark:border-white/5">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2" style={inter}>What's Included</p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {platter.includes.map((item, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                            <span className="text-xs text-gray-500 dark:text-white/50" style={inter}>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 dark:text-white/25" style={inter}>{platter.serves}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); openWhatsApp(platter); }}
                      className="text-xs font-semibold text-[#FF5B22] hover:text-[#E04E1B] transition-colors flex items-center gap-1"
                      style={inter}
                    >
                      Order This <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          DELIVERY INFO
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#0D0D0D', padding: 'clamp(3rem, 6vw, 6rem) 1.5rem' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 12 }}>Delivery</p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2rem, 4.5vw, 4rem)', lineHeight: 0.9, color: '#ffffff' }}>
              WE DELIVER<br /><span style={{ color: ORANGE }}>ACROSS KIAMBU.</span>
            </h2>
            <p className="text-white/30 text-sm mt-3" style={inter}>Free delivery on orders above KES 2,000 — no matter the zone.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {deliveryZones.map((zone) => (
              <div key={zone.zone} className={`p-5 text-center border ${zone.fee === 'FREE' ? 'border-[#FF5B22]/30 bg-[#FF5B22]/5' : 'border-white/5 bg-[#1A1A1A]'}`}>
                <p className="text-xs font-bold text-[#FF5B22] uppercase tracking-wider mb-2" style={inter}>{zone.zone}</p>
                <p className="text-xl font-black text-white mb-1" style={bebas}>{zone.fee}</p>
                <p className="text-xs text-white/30" style={inter}>{zone.distance}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          CHOMA CLUB — Loyalty
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CHARCOAL, padding: 'clamp(4rem, 7vw, 7rem) 1.5rem', textAlign: 'center' }}>
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF5B22]/10 border border-[#FF5B22]/20 rounded-full mb-8" style={inter}>
            <Crown className="w-4 h-4 text-[#FF5B22]" />
            <span className="text-xs text-[#FF5B22] font-bold uppercase tracking-wider">Loyalty Program</span>
          </div>
          <h2 style={{ ...bebas, fontSize: 'clamp(2.2rem, 5vw, 4.5rem)', lineHeight: 0.9, color: '#ffffff', marginBottom: 12 }}>
            THE CHOMA<br /><span style={{ color: ORANGE }}>CLUB.</span>
          </h2>
          <p style={{ ...inter, color: 'rgba(255,255,255,0.4)', fontSize: 'clamp(0.85rem, 1.2vw, 1rem)', maxWidth: 500, margin: '0 auto', lineHeight: 1.7, marginBottom: 40 }}>
            Order platters. Earn rewards. It's that simple. Join the club and every platter brings you closer to free food.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {[
              { orders: '5', reward: '6th Platter Free', icon: Trophy },
              { orders: '10', reward: 'Free Drinks + 11th Free', icon: Crown },
              { orders: '20', reward: 'VIP Priority + Free Delivery', icon: Shield },
            ].map((tier, i) => {
              const Icon = tier.icon;
              return (
                <div key={i} className="p-6 border border-white/5 bg-[#1A1A1A]">
                  <Icon className="w-7 h-7 text-[#FF5B22] mx-auto mb-3" />
                  <p className="text-white font-black text-lg mb-1" style={bebas}>{tier.orders} Platters</p>
                  <p className="text-white/30 text-xs mb-2" style={inter}>Ordered</p>
                  <p className="text-[#FF5B22] font-bold text-sm" style={inter}>{tier.reward}</p>
                </div>
              );
            })}
          </div>

          <button onClick={handleJoinClub} style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, padding: 'clamp(14px, 2vw, 18px) clamp(28px, 4vw, 44px)', backgroundColor: '#25D366', color: '#ffffff', fontWeight: 700, fontSize: 'clamp(0.75rem, 1.3vw, 0.85rem)', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s ease' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1da85c')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#25D366')}>
            <MessageCircle size={16} />Join the Choma Club
          </button>
          <p className="text-white/15 text-xs mt-4" style={inter}>Send "JOIN CLUB" on WhatsApp. We'll track your orders and notify you of rewards.</p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          ORDER CTA
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#0D0D0D', padding: 'clamp(3rem, 6vw, 5rem) 1.5rem', textAlign: 'center' }}>
        <div className="max-w-xl mx-auto">
         
          <h2 style={{ ...bebas, fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 0.9, color: '#ffffff', marginBottom: 12 }}>READY TO FEED THE CREW?</h2>
          <p style={{ ...inter, color: 'rgba(255,255,255,0.4)', fontSize: 'clamp(0.85rem, 1.1vw, 0.95rem)', marginBottom: 28 }}>The grill is on. Your platter is waiting.</p>
          <button onClick={() => openWhatsApp()} style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 10, padding: 'clamp(14px, 2vw, 18px) clamp(32px, 5vw, 48px)', backgroundColor: '#25D366', color: '#ffffff', fontWeight: 700, fontSize: 'clamp(0.75rem, 1.3vw, 0.85rem)', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s ease' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1da85c')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#25D366')}>
            <MessageCircle size={18} />Order on WhatsApp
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
            <a href="https://www.facebook.com/p/Dallas-Grill-Kiambu-61576084894770/" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-[#FF5B22] transition-colors"><Facebook className="w-4 h-4" /></a>
          </div>
        </div>
        <p style={{ ...inter, fontSize: '0.65rem', color: 'rgba(255,255,255,0.1)', textAlign: 'center', marginTop: 20 }}>&copy; {new Date().getFullYear()} Dallas Grill Kiambu. Made with fire in Kiambu, Kenya.</p>
      </footer>

      <style>{`
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}