// import { Link } from 'react-router';
// import { useState, useEffect } from 'react';
// import {
//   MessageCircle, ArrowRight, Flame, Star, MapPin, Clock, Phone,
//   Waves, UtensilsCrossed, GlassWater, Users, Utensils, Layers,
//   Heart, DollarSign,
// } from 'lucide-react';
// import { getMenuItems } from '../../utils/storage';

// import heroImg from '@/imports/WhatsApp_Image_2026-07-05_at_13.13.37__1_-2.jpeg';
// import igGridImg from '@/imports/dallas_big_ig_-2.jpg';
// import interiorImg from '@/imports/WhatsApp_Image_2026-07-05_at_13.13.37-2.jpeg';

// /* ─── Brand colours ────────────────────────────────────────────── */
// const ORANGE  = '#FF5B22';
// const CHARCOAL = '#1A1A1A';
// const CREAM   = '#F8F6F3';

// /* ─── Font helpers ─────────────────────────────────────────────── */
// const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };
// const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

// /* ─── Static data ──────────────────────────────────────────────── */
// const menuCategories = [
//   { name: 'GRILLS',   icon: Flame,           id: 'choma'   },
//   { name: 'FISH',     icon: Waves,           id: 'fish'    },
//   { name: 'CHICKEN',  icon: Utensils,        id: 'kuku'    },
//   { name: 'PLATTERS', icon: UtensilsCrossed, id: 'platters'},
//   { name: 'FRIES',    icon: Layers,          id: 'sides'   },
//   { name: 'DRINKS',   icon: GlassWater,      id: 'drinks'  },
// ];

// const whyReasons = [
//   { icon: Flame,       title: 'Freshly Grilled',   desc: 'Real charcoal, real fire. Every cut goes on the grill when you order — never reheated.' },
//   { icon: Users,       title: 'Generous Portions',  desc: 'You will not leave hungry. Dallas portions are built for sharing and coming back.' },
//   { icon: Heart,       title: 'Friendly Service',   desc: 'A warm, welcoming space where families, friends, and groups all feel at home.' },
//   { icon: DollarSign,  title: 'Affordable Prices',  desc: 'Eat like a king. Spend like a local. The best value for grilled food in Kiambu.' },
//   { icon: Clock,       title: 'Fast Preparation',   desc: 'Pre-order by phone to skip the wait. Fresh grilling takes time — we move fast.' },
// ];

// const reviews = [
//   { initial: 'J', bg: CHARCOAL,  name: 'James M.',  date: '2 weeks ago',  stars: 5, text: 'Great service and outstanding food. Finally a proper grill spot on our side of town. The nyama choma is something else.' },
//   { initial: 'A', bg: '#C62828', name: 'Amara K.',  date: '1 month ago',  stars: 5, text: 'Best grilled fish in Kiambu. Huge portions, fresh ingredients, and the staff are genuinely welcoming. A hidden gem.' },
//   { initial: 'G', bg: ORANGE,    name: 'Grace W.',  date: '3 weeks ago',  stars: 4, text: 'Dallas Grill is where you eat like a king without spending a fortune. The vuruga platter feeds a whole family.' },
//   { initial: 'K', bg: '#2D5A27', name: 'Kevin O.',  date: '1 month ago',  stars: 5, text: 'Real charcoal, fresh meat, and the atmosphere is amazing. Families, couples, groups — everyone feels welcome here.' },
// ];

// /* ─── Google "G" icon ──────────────────────────────────────────── */
// function GoogleG() {
//   return (
//     <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
//       <path d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.77h5.4a4.6 4.6 0 01-2 3.03v2.5h3.24C18.43 15.8 19.6 13.2 19.6 10.23z" fill="#4285F4"/>
//       <path d="M10 20c2.7 0 4.97-.9 6.63-2.43l-3.24-2.5c-.9.6-2.05.96-3.39.96-2.6 0-4.8-1.76-5.59-4.12H1.07v2.57A10 10 0 0010 20z" fill="#34A853"/>
//       <path d="M4.41 11.91A6 6 0 014.1 10c0-.67.11-1.32.31-1.91V5.52H1.07A10 10 0 000 10c0 1.61.38 3.14 1.07 4.48l3.34-2.57z" fill="#FBBC05"/>
//       <path d="M10 3.98c1.47 0 2.79.5 3.83 1.5l2.86-2.86A10 10 0 001.07 5.52l3.34 2.57C5.2 5.73 7.4 3.98 10 3.98z" fill="#EA4335"/>
//     </svg>
//   );
// }

// /* ═══════════════════════════════════════════════════════════════ */
// export function Home() {
//   const [menuItems, setMenuItems] = useState(getMenuItems());

//   useEffect(() => {
//     const id = setInterval(() => setMenuItems(getMenuItems()), 3000);
//     return () => clearInterval(id);
//   }, []);

//   const popularItems = menuItems
//     .filter(item => item.labels?.includes('Popular') && item.available !== false)
//     .slice(0, 3);

//   const openWhatsApp = () => {
//     const msg = encodeURIComponent("Hello Dallas Grill! I'd like to place an order. Please share the menu.");
//     window.open(`https://wa.me/254117623326?text=${msg}`, '_blank');
//   };

//   return (
//     <div style={{ backgroundColor: CREAM }} className="dark:bg-[#0A0A0A]">

//       {/* ══════════════════════════════════════════════
//           1. HERO
//       ══════════════════════════════════════════════ */}
//       <section className="relative flex flex-col justify-end overflow-hidden" style={{ height: '100svh', minHeight: 680 }}>
//         {/* Background photo — real Dallas Grill grill */}
//         <img
//           src={heroImg}
//           alt="Nyama choma sizzling on the charcoal grill — Dallas Grill Kiambu"
//           className="absolute inset-0 w-full h-full object-cover"
//           style={{ objectPosition: 'center 30%' }}
//         />
//         {/* Cinematic gradient overlay */}
//         <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #1A1A1A 0%, rgba(26,26,26,0.55) 50%, rgba(26,26,26,0.15) 100%)' }} />

//         {/* Content */}
//         <div className="relative z-10 w-full">
//           <div className="max-w-7xl mx-auto px-6 pb-16 md:pb-24">
//             {/* Location label */}
//             <p style={{ ...inter, color: ORANGE, fontSize: '0.65rem', letterSpacing: '0.45em', textTransform: 'uppercase', marginBottom: 20 }}>
//               Kiambu CBD — Opposite Governor's Office
//             </p>

//             {/* Main headline */}
//             <h1
//               style={{
//                 ...bebas,
//                 fontSize: 'clamp(3.2rem, 11vw, 9.5rem)',
//                 lineHeight: 0.9,
//                 color: '#ffffff',
//                 marginBottom: 28,
//               }}
//             >
//               THE GRILL<br />
//               THAT KEEPS<br />
//               KIAMBU<br />
//               <span style={{ color: ORANGE }}>COMING BACK.</span>
//             </h1>

//             {/* Sub copy */}
//             <p
//               style={{ ...inter, color: 'rgba(255,255,255,0.62)', fontSize: '1.1rem', maxWidth: 440, lineHeight: 1.65, marginBottom: 36 }}
//             >
//               Fresh charcoal grills, legendary platters, grilled fish, and unforgettable meals — shared with the people you love.
//             </p>

//             {/* CTAs */}
//             <div className="flex flex-col sm:flex-row gap-4">
//               <Link
//                 to="/menu"
//                 style={{
//                   ...inter,
//                   display: 'inline-flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   gap: 8,
//                   padding: '16px 36px',
//                   backgroundColor: ORANGE,
//                   color: '#ffffff',
//                   fontWeight: 600,
//                   fontSize: '0.78rem',
//                   letterSpacing: '0.28em',
//                   textTransform: 'uppercase',
//                   textDecoration: 'none',
//                   transition: 'background-color 0.2s',
//                 }}
//                 onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#E04E1B')}
//                 onMouseLeave={e => (e.currentTarget.style.backgroundColor = ORANGE)}
//               >
//                 Explore Menu
//               </Link>
//               <button
//                 onClick={openWhatsApp}
//                 style={{
//                   ...inter,
//                   display: 'inline-flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   gap: 8,
//                   padding: '16px 36px',
//                   border: '1px solid rgba(255,255,255,0.3)',
//                   color: '#ffffff',
//                   fontWeight: 600,
//                   fontSize: '0.78rem',
//                   letterSpacing: '0.28em',
//                   textTransform: 'uppercase',
//                   background: 'transparent',
//                   cursor: 'pointer',
//                   transition: 'border-color 0.2s',
//                 }}
//               >
//                 <MessageCircle size={15} />
//                 Order Online
//               </button>
//             </div>
//           </div>

//           {/* Info strip */}
//           <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
//             <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap gap-5" style={{ ...inter, fontSize: '0.65rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}>
//               <span>Open Daily</span><span>·</span>
//               <span>Dine In</span><span>·</span>
//               <span>Takeaway</span><span>·</span>
//               <span>Delivery</span><span>·</span>
//               <span>Reservations</span>
//             </div>
//           </div>
//         </div>

//         {/* Scroll line */}
//         <div className="absolute bottom-20 right-7 z-10 flex flex-col items-center gap-2" style={{ ...inter, fontSize: '0.55rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>
//           <div style={{ width: 1, height: 48, backgroundColor: 'rgba(255,255,255,0.15)', overflow: 'hidden', position: 'relative' }}>
//             <div className="dg-scroll-line" />
//           </div>
//           Scroll
//         </div>
//       </section>


//       {/* ══════════════════════════════════════════════
//           2. BRAND PROMISE — Good Food Is Better When Shared
//       ══════════════════════════════════════════════ */}
//       <section style={{ backgroundColor: CREAM, padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
//         <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
//           <div>
//             <h2
//               style={{
//                 ...bebas,
//                 fontSize: 'clamp(3.5rem, 8vw, 7.5rem)',
//                 lineHeight: 0.88,
//                 color: CHARCOAL,
//               }}
//               className="dark:text-white"
//             >
//               GOOD FOOD<br />
//               IS BETTER<br />
//               WHEN<br />
//               <span style={{ color: ORANGE }}>SHARED.</span>
//             </h2>
//             <p style={{ ...inter, color: '#666', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 400, marginTop: 28 }} className="dark:text-gray-400">
//               From family platters to birthday celebrations — every table at Dallas Grill creates a memory worth coming back for.
//             </p>
//             <Link
//               to="/catering"
//               style={{
//                 ...inter,
//                 display: 'inline-flex',
//                 alignItems: 'center',
//                 gap: 8,
//                 marginTop: 36,
//                 color: ORANGE,
//                 fontWeight: 600,
//                 fontSize: '0.75rem',
//                 letterSpacing: '0.25em',
//                 textTransform: 'uppercase',
//                 textDecoration: 'none',
//                 borderBottom: `1px solid rgba(255,91,34,0.4)`,
//                 paddingBottom: 2,
//               }}
//             >
//               Explore Platters <ArrowRight size={14} />
//             </Link>
//           </div>

//           <div className="aspect-[3/4] lg:aspect-auto overflow-hidden dg-photo-hover" style={{ height: 580 }}>
//             <img
//               src={igGridImg}
//               alt="Families and friends sharing meals at Dallas Grill Kiambu"
//               className="w-full h-full object-cover dg-zoom-img"
//             />
//           </div>
//         </div>
//       </section>


//       {/* ══════════════════════════════════════════════
//           3. THE VURUGA PLATTER — Signature Hero
//       ══════════════════════════════════════════════ */}
//       <section
//         style={{ backgroundColor: '#0D0D0D', padding: '10rem 1.5rem', position: 'relative', overflow: 'hidden' }}
//       >
//         {/* Ambient glow */}
//         <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,91,34,0.12) 0%, transparent 70%)`, pointerEvents: 'none' }} />

//         <div className="relative z-10 max-w-3xl mx-auto text-center">
//           <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.65em', textTransform: 'uppercase', marginBottom: 24 }}>
//             Signature
//           </p>
//           <h2
//             style={{
//               ...bebas,
//               fontSize: 'clamp(3rem, 11vw, 9rem)',
//               lineHeight: 0.88,
//               color: '#ffffff',
//               marginBottom: 24,
//             }}
//           >
//             THE VURUGA<br />PLATTER
//           </h2>
//           <p style={{ ...inter, color: 'rgba(255,255,255,0.45)', fontSize: '1.05rem', marginBottom: 8 }}>
//             Feeds Four &nbsp;·&nbsp; KES 2,200
//           </p>
//           <p style={{ ...inter, color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: 52 }}>
//             Nyama Choma &nbsp;·&nbsp; Grilled Chicken &nbsp;·&nbsp; Fries &nbsp;·&nbsp; Ugali &nbsp;·&nbsp; Kachumbari &nbsp;·&nbsp; Sauces
//           </p>
//           <button
//             onClick={openWhatsApp}
//             className="dg-order-btn"
//             style={{
//               ...inter,
//               padding: '18px 52px',
//               backgroundColor: ORANGE,
//               color: '#ffffff',
//               fontWeight: 700,
//               fontSize: '0.78rem',
//               letterSpacing: '0.35em',
//               textTransform: 'uppercase',
//               border: 'none',
//               cursor: 'pointer',
//               transition: 'background-color 0.2s, box-shadow 0.2s',
//             }}
//           >
//             Order Now
//           </button>
//           <p style={{ ...inter, color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', letterSpacing: '0.2em', marginTop: 20, textTransform: 'uppercase' }}>
//             Available for dine in, takeaway &amp; delivery
//           </p>
//         </div>
//       </section>


//       {/* ══════════════════════════════════════════════
//           4. WHAT ARE YOU CRAVING — Categories
//       ══════════════════════════════════════════════ */}
//       <section style={{ backgroundColor: CREAM, padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
//         <div className="max-w-7xl mx-auto">
//           <div style={{ marginBottom: 60 }}>
//             <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>
//               Our Menu
//             </p>
//             <h2
//               style={{
//                 ...bebas,
//                 fontSize: 'clamp(2.5rem, 7vw, 6.5rem)',
//                 lineHeight: 0.88,
//                 color: CHARCOAL,
//               }}
//               className="dark:text-white"
//             >
//               WHAT ARE YOU<br />CRAVING TODAY?
//             </h2>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
//             {menuCategories.map((cat) => (
//               <Link
//                 key={cat.id}
//                 to="/menu"
//                 className="dg-category-card group flex flex-col items-center gap-4 py-10 px-4 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-gray-800 transition-all duration-300"
//                 style={{ textDecoration: 'none' }}
//               >
//                 <cat.icon size={26} style={{ color: ORANGE }} />
//                 <span
//                   style={{ ...bebas, letterSpacing: '0.1em', fontSize: '1.1rem', color: CHARCOAL }}
//                   className="dark:text-white dg-category-label"
//                 >
//                   {cat.name}
//                 </span>
//               </Link>
//             ))}
//           </div>

//           <div style={{ textAlign: 'center', marginTop: 48 }}>
//             <Link
//               to="/menu"
//               style={{
//                 ...inter,
//                 display: 'inline-flex',
//                 alignItems: 'center',
//                 gap: 8,
//                 color: CHARCOAL,
//                 fontWeight: 600,
//                 fontSize: '0.75rem',
//                 letterSpacing: '0.25em',
//                 textTransform: 'uppercase',
//                 textDecoration: 'none',
//                 borderBottom: `1px solid ${CHARCOAL}`,
//                 paddingBottom: 2,
//               }}
//               className="dark:text-white dark:border-white dg-menu-link"
//             >
//               View Full Menu <ArrowRight size={14} />
//             </Link>
//           </div>
//         </div>
//       </section>


//       {/* ══════════════════════════════════════════════
//           5. BEST SELLERS
//       ══════════════════════════════════════════════ */}
//       {popularItems.length > 0 && (
//         <section style={{ backgroundColor: '#F0EDE8', padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
//           <div className="max-w-7xl mx-auto">
//             <div style={{ marginBottom: 56 }}>
//               <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>
//                 Fan Favorites
//               </p>
//               <h2 style={{ ...bebas, fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 0.88, color: CHARCOAL }} className="dark:text-white">
//                 EVERYONE'S<br />ORDERING THIS
//               </h2>
//             </div>

//             <div className="grid md:grid-cols-3" style={{ gap: 2 }}>
//               {popularItems.map((item) => (
//                 <Link
//                   key={item.id}
//                   to="/menu"
//                   style={{ textDecoration: 'none', position: 'relative', display: 'block' }}
//                   className="group dg-seller-card overflow-hidden"
//                 >
//                   <div style={{ aspectRatio: '4/5', overflow: 'hidden', position: 'relative' }}>
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                       className="w-full h-full object-cover dg-zoom-img"
//                       style={{ opacity: 0.82, transition: 'transform 0.7s ease, opacity 0.3s' }}
//                     />
//                     <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #1A1A1A 0%, transparent 55%)' }} />
//                   </div>
//                   <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem' }}>
//                     <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: 6 }}>
//                       {item.labels?.[0] ?? 'Popular'}
//                     </p>
//                     <h3 style={{ ...bebas, fontSize: '2rem', color: '#ffffff', lineHeight: 1, marginBottom: 12 }}>
//                       {item.name}
//                     </h3>
//                     <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                       <span style={{ ...bebas, fontSize: '1.6rem', color: '#ffffff' }}>
//                         KES {item.price.toLocaleString()}
//                       </span>
//                       <span
//                         style={{ ...inter, fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.15)', padding: '5px 12px', letterSpacing: '0.15em', textTransform: 'uppercase', transition: 'border-color 0.2s, color 0.2s' }}
//                         className="dg-add-label"
//                       >
//                         View
//                       </span>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}


//       {/* ══════════════════════════════════════════════
//           6. WHY DALLAS GRILL
//       ══════════════════════════════════════════════ */}
//       <section style={{ backgroundColor: CREAM, padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
//         <div className="max-w-7xl mx-auto">
//           <div style={{ marginBottom: 56 }}>
//             <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>
//               Why Dallas
//             </p>
//             <h2 style={{ ...bebas, fontSize: 'clamp(2.5rem, 7vw, 6rem)', lineHeight: 0.88, color: CHARCOAL }} className="dark:text-white">
//               WHY PEOPLE<br />KEEP COMING BACK
//             </h2>
//           </div>

//           <div className="grid md:grid-cols-5" style={{ gap: 1, background: '#e5e5e5' }} id="why-grid">
//             {whyReasons.map((r, i) => (
//               <div
//                 key={i}
//                 style={{ backgroundColor: CREAM, padding: '2.5rem 2rem' }}
//                 className="dark:bg-[#111111]"
//               >
//                 <div
//                   style={{ width: 44, height: 44, border: `1px solid rgba(255,91,34,0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}
//                 >
//                   <r.icon size={20} style={{ color: ORANGE }} />
//                 </div>
//                 <h3 style={{ ...bebas, fontSize: '1.3rem', letterSpacing: '0.05em', color: CHARCOAL, marginBottom: 12 }} className="dark:text-white">
//                   {r.title}
//                 </h3>
//                 <p style={{ ...inter, fontSize: '0.85rem', color: '#6b6b6b', lineHeight: 1.65 }} className="dark:text-gray-400">
//                   {r.desc}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>


//       {/* ══════════════════════════════════════════════
//           7. CUSTOMER MOMENTS
//       ══════════════════════════════════════════════ */}
//       <section style={{ backgroundColor: CREAM, padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
//         <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
//           <div>
//             <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 24 }}>
//               Real Moments
//             </p>
//             <h2 style={{ ...bebas, fontSize: 'clamp(3rem, 7vw, 6.5rem)', lineHeight: 0.88, color: CHARCOAL }} className="dark:text-white">
//               FAMILIES.<br />FRIENDS.<br /><span style={{ color: ORANGE }}>MEMORIES.</span>
//             </h2>
//             <p style={{ ...inter, color: '#666', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 400, marginTop: 28, marginBottom: 36 }} className="dark:text-gray-400">
//               Dallas Grill isn't just about the food. It's about the people around the table — the celebrations, the ordinary Tuesdays, the long lunches.
//             </p>
//             <a
//               href="https://www.instagram.com/dallasgrill_kiambu/"
//               target="_blank"
//               rel="noopener noreferrer"
//               style={{
//                 ...inter,
//                 display: 'inline-flex',
//                 alignItems: 'center',
//                 gap: 8,
//                 color: ORANGE,
//                 fontWeight: 600,
//                 fontSize: '0.75rem',
//                 letterSpacing: '0.25em',
//                 textTransform: 'uppercase',
//                 textDecoration: 'none',
//                 borderBottom: `1px solid rgba(255,91,34,0.4)`,
//                 paddingBottom: 2,
//               }}
//             >
//               @dallasgrill_kiambu <ArrowRight size={13} />
//             </a>
//             <div style={{ marginTop: 8 }}>
//               <a
//                 href="https://www.tiktok.com/@_dallasgrill"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 style={{
//                   ...inter,
//                   display: 'inline-flex',
//                   alignItems: 'center',
//                   gap: 8,
//                   color: '#888',
//                   fontWeight: 600,
//                   fontSize: '0.75rem',
//                   letterSpacing: '0.25em',
//                   textTransform: 'uppercase',
//                   textDecoration: 'none',
//                   marginTop: 12,
//                 }}
//               >
//                 86K+ TikTok views &amp; counting <ArrowRight size={13} />
//               </a>
//             </div>
//           </div>

//           <div className="dg-photo-hover overflow-hidden" style={{ aspectRatio: '1/1' }}>
//             <img
//               src={igGridImg}
//               alt="Dallas Grill customers — families, friends, and celebrations"
//               className="w-full h-full object-cover dg-zoom-img"
//             />
//           </div>
//         </div>
//       </section>


//       {/* ══════════════════════════════════════════════
//           8. GOOGLE REVIEWS
//       ══════════════════════════════════════════════ */}
//       <section style={{ backgroundColor: CREAM, padding: '7rem 1.5rem' }} className="dark:bg-[#111111]">
//         <div className="max-w-7xl mx-auto">
//           <div style={{ marginBottom: 56 }}>
//             <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 16 }}>
//               Reviews
//             </p>
//             <h2 style={{ ...bebas, fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 0.88, color: CHARCOAL }} className="dark:text-white">
//               WHAT OUR<br />CUSTOMERS SAY
//             </h2>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
//             {reviews.map((r, i) => (
//               <div
//                 key={i}
//                 style={{
//                   backgroundColor: '#ffffff',
//                   borderRadius: 16,
//                   padding: '1.5rem',
//                   border: '1px solid #ece9e4',
//                   display: 'flex',
//                   flexDirection: 'column',
//                   gap: 16,
//                 }}
//                 className="dark:bg-[#1A1A1A] dark:border-gray-800"
//               >
//                 {/* Header */}
//                 <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                   <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//                     <div
//                       style={{
//                         width: 40, height: 40, borderRadius: '50%',
//                         backgroundColor: r.bg,
//                         display: 'flex', alignItems: 'center', justifyContent: 'center',
//                         color: '#ffffff', fontWeight: 700, fontSize: '0.9rem',
//                         fontFamily: "'Inter', sans-serif",
//                         flexShrink: 0,
//                       }}
//                     >
//                       {r.initial}
//                     </div>
//                     <div>
//                       <p style={{ ...inter, fontWeight: 600, fontSize: '0.875rem', color: CHARCOAL, marginBottom: 2 }} className="dark:text-white">
//                         {r.name}
//                       </p>
//                       <p style={{ ...inter, fontSize: '0.72rem', color: '#9a9a9a' }}>{r.date}</p>
//                     </div>
//                   </div>
//                   <GoogleG />
//                 </div>

//                 {/* Stars */}
//                 <div style={{ display: 'flex', gap: 2 }}>
//                   {Array.from({ length: r.stars }).map((_, s) => (
//                     <Star key={s} size={13} fill="#FBBF24" stroke="none" />
//                   ))}
//                 </div>

//                 {/* Text */}
//                 <p style={{ ...inter, fontSize: '0.85rem', color: '#555', lineHeight: 1.65 }} className="dark:text-gray-400">
//                   "{r.text}"
//                 </p>
//               </div>
//             ))}
//           </div>

//           <div style={{ textAlign: 'center', marginTop: 36 }}>
//             <a
//               href="https://www.google.com/search?q=Dallas+Grill+Kiambu+reviews"
//               target="_blank"
//               rel="noopener noreferrer"
//               style={{ ...inter, fontSize: '0.8rem', color: '#888', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
//             >
//               See all reviews on Google <ArrowRight size={13} />
//             </a>
//           </div>
//         </div>
//       </section>


//       {/* ══════════════════════════════════════════════
//           9. FIND US
//       ══════════════════════════════════════════════ */}
//       <section style={{ backgroundColor: CHARCOAL, padding: '7rem 1.5rem' }}>
//         <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
//           {/* Left */}
//           <div>
//             <p style={{ ...inter, color: ORANGE, fontSize: '0.6rem', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 24 }}>
//               Location
//             </p>
//             <h2 style={{ ...bebas, fontSize: 'clamp(3rem, 7vw, 6rem)', lineHeight: 0.88, color: '#ffffff', marginBottom: 52 }}>
//               FIND US
//             </h2>

//             <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
//               {[
//                 { Icon: MapPin, title: 'Address', body: 'Kiambu CBD, Opposite Governor\'s Office\nKiambu Town, Kenya' },
//                 { Icon: Clock,  title: 'Hours',   body: 'Monday – Sunday\nOpen Daily · Closes 11 PM' },
//                 { Icon: Phone,  title: 'Phone',   body: '0117 623326', href: 'tel:0117623326' },
//               ].map(({ Icon, title, body, href }) => (
//                 <div key={title} style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
//                   <div style={{ width: 44, height: 44, border: '1px solid rgba(255,91,34,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
//                     <Icon size={18} style={{ color: ORANGE }} />
//                   </div>
//                   <div>
//                     <p style={{ ...inter, fontWeight: 600, fontSize: '0.8rem', color: '#ffffff', marginBottom: 6 }}>{title}</p>
//                     {href
//                       ? <a href={href} style={{ ...inter, fontSize: '0.9rem', color: ORANGE, textDecoration: 'none', display: 'block', whiteSpace: 'pre-line' }}>{body}</a>
//                       : <p style={{ ...inter, fontSize: '0.9rem', color: 'rgba(255,255,255,0.45)', whiteSpace: 'pre-line' }}>{body}</p>
//                     }
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 48 }}>
//               <button
//                 onClick={openWhatsApp}
//                 style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', backgroundColor: '#25D366', color: '#ffffff', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s' }}
//               >
//                 <MessageCircle size={15} />
//                 Order on WhatsApp
//               </button>
//               <a
//                 href="https://www.google.com/maps/search/?api=1&query=Dallas+Grill+Kiambu+CBD"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', border: '1px solid rgba(255,255,255,0.2)', color: '#ffffff', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', transition: 'border-color 0.2s' }}
//               >
//                 <MapPin size={15} />
//                 Get Directions
//               </a>
//             </div>
//           </div>

//           {/* Right — interior photo */}
//           <div className="dg-photo-hover overflow-hidden" style={{ aspectRatio: '1/1' }}>
//             <img
//               src={interiorImg}
//               alt="Dallas Grill dining space — Kiambu CBD"
//               className="w-full h-full object-cover dg-zoom-img"
//             />
//           </div>
//         </div>
//       </section>


//       {/* ── Micro-animation styles ── */}
//       <style>{`
//         /* Scroll line pulse */
//         .dg-scroll-line {
//           position: absolute;
//           top: 0; left: 0;
//           width: 100%; height: 50%;
//           background: rgba(255,255,255,0.5);
//           animation: dgScrollLine 2s ease-in-out infinite;
//         }
//         @keyframes dgScrollLine {
//           0%   { transform: translateY(-100%); }
//           100% { transform: translateY(300%); }
//         }

//         /* Photo hover zoom */
//         .dg-zoom-img { transition: transform 0.8s ease; }
//         .dg-photo-hover:hover .dg-zoom-img { transform: scale(1.06); }

//         /* Category card hover */
//         .dg-category-card:hover {
//           background-color: ${CHARCOAL} !important;
//           border-color: ${CHARCOAL} !important;
//         }
//         .dg-category-card:hover .dg-category-label {
//           color: #ffffff !important;
//         }

//         /* Menu link hover */
//         .dg-menu-link:hover {
//           color: ${ORANGE} !important;
//           border-color: ${ORANGE} !important;
//         }

//         /* Seller card hover */
//         .dg-seller-card:hover .dg-zoom-img { opacity: 1 !important; }
//         .dg-seller-card:hover .dg-add-label {
//           border-color: ${ORANGE} !important;
//           color: ${ORANGE} !important;
//         }

//         /* Order button glow */
//         .dg-order-btn:hover {
//           background-color: #E04E1B !important;
//           box-shadow: 0 0 40px rgba(255,91,34,0.45) !important;
//         }
//       `}</style>
//     </div>
//   );
// }













import { Link } from 'react-router';
import { useState, useEffect, useRef, useCallback } from 'react';
import {
  MessageCircle, ArrowRight, Flame, Star, MapPin, Clock, Phone,
  Waves, UtensilsCrossed, GlassWater, Users, Utensils, Layers,
  Heart, DollarSign, Play, Pause, X, ExternalLink, Eye, ThumbsUp,
  Music, Instagram, Facebook, Plus, Minus, Sparkles, Truck, Sun, Moon,
} from 'lucide-react';
import { getMenuItems } from '../../utils/storage';

import heroImg from '@/imports/Chipofish.jpg';
import igGridImg from '@/imports/dallas_big_ig_-2.jpg';
import interiorImg from '@/imports/WhatsApp_Image_2026-07-05_at_13.13.37-2.jpeg';
/* ─── Brand colours ────────────────────────────────────────────── */
const ORANGE   = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const CREAM    = '#F8F6F3';

/* ─── Font helpers ─────────────────────────────────────────────── */
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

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
/*  DATA                                                            */
/* ═══════════════════════════════════════════════════════════════ */

const menuCategories = [
  { name: 'GRILLS',   icon: Flame,           id: 'choma'    },
  { name: 'FISH',     icon: Waves,           id: 'fish'     },
  { name: 'CHICKEN',  icon: Utensils,        id: 'kuku'     },
  { name: 'PLATTERS', icon: UtensilsCrossed, id: 'platters' },
  { name: 'FRIES',    icon: Layers,          id: 'sides'    },
  { name: 'DRINKS',   icon: GlassWater,      id: 'drinks'   },
];

const whyReasons = [
  { icon: Flame,      title: 'Freshly Grilled',   desc: 'Real charcoal, real fire. Every cut goes on the grill when you order — never reheated.' },
  { icon: Users,      title: 'Generous Portions',  desc: 'You will not leave hungry. Dallas portions are built for sharing and coming back.' },
  { icon: Heart,      title: 'Friendly Service',   desc: 'A warm, welcoming space where families, friends, and groups all feel at home.' },
  { icon: DollarSign, title: 'Affordable Prices',  desc: 'Eat like a king. Spend like a local. The best value for grilled food in Kiambu.' },
  { icon: Clock,      title: 'Fast Preparation',   desc: 'Pre-order by phone to skip the wait. Fresh grilling takes time — we move fast.' },
];

const reviews = [
  { initial: 'J', bg: CHARCOAL,  name: 'James M.', date: '2 weeks ago',  stars: 5, text: 'Great service and outstanding food. Finally a proper grill spot on our side of town. The nyama choma is something else.' },
  { initial: 'A', bg: '#C62828', name: 'Amara K.', date: '1 month ago',  stars: 5, text: 'Best grilled fish in Kiambu. Huge portions, fresh ingredients, and the staff are genuinely welcoming. A hidden gem.' },
  { initial: 'G', bg: ORANGE,    name: 'Grace W.', date: '3 weeks ago',  stars: 4, text: 'Dallas Grill is where you eat like a king without spending a fortune. The vuruga platter feeds a whole family.' },
  { initial: 'K', bg: '#2D5A27', name: 'Kevin O.', date: '1 month ago',  stars: 5, text: 'Real charcoal, fresh meat, and the atmosphere is amazing. Families, couples, groups — everyone feels welcome here.' },
];

const chomaSufuria = {
  name: 'Choma Sufuria',
  price: 'KES 1,800',
  description: 'Tender goat meat slow-cooked in a traditional sufuria with a secret blend of spices, then finished over an open charcoal fire. Served with fresh kachumbari and your choice of ugali, rice, or chapati. The dish that built Dallas Grill.',
  serves: 'Serves 2–3',
  image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
};

const vurugaPlatter = {
  name: 'The Vuruga Platter',
  price: 'KES 2,200',
  description: 'The platter that went viral. Nyama Choma, Grilled Chicken, Fries, Ugali, Kachumbari, and Sauces — all on one tray. Built for sharing. Designed for memories.',
  serves: 'Serves 4',
  includes: ['Nyama Choma', 'Grilled Chicken', 'Fries', 'Ugali', 'Kachumbari', 'Sauces'],
};

const socialVideos = [
  { id: 's1', thumbnail: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80', title: 'Chef Kamau on the Grill', views: '86.8K', likes: '2.4K', platform: 'TikTok', url: 'https://www.tiktok.com/@_dallasgrill/video/7646381006659865863', tiktokId: '7646381006659865863' },
  { id: 's2', thumbnail: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80', title: 'The Dallas Grill Experience', views: '33.3K', likes: '1.8K', platform: 'TikTok', url: 'https://www.tiktok.com/@_dallasgrill/video/7651593540010659080', tiktokId: '7651593540010659080' },
  { id: 's3', thumbnail: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a3f58?auto=format&fit=crop&w=400&q=80', title: 'Vuruga Platter Madness', views: '22.4K', likes: '1.2K', platform: 'TikTok', url: 'https://www.tiktok.com/@_dallasgrill', tiktokId: '' },
  { id: 's4', thumbnail: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=400&q=80', title: 'Family Feast at Dallas', views: '15K', likes: '980', platform: 'Instagram', url: 'https://www.instagram.com/dallasgrill_kiambu/', tiktokId: '' },
  { id: 's5', thumbnail: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80', title: 'Hidden Gem in Kiambu', views: '11.8K', likes: '756', platform: 'TikTok', url: 'https://www.tiktok.com/@_dallasgrill', tiktokId: '' },
  { id: 's6', thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=400&q=80', title: 'Good Vibes Only', views: '9.2K', likes: '620', platform: 'Instagram', url: 'https://www.instagram.com/dallasgrill_kiambu/', tiktokId: '' },
];

// const grillStatuses = [
//   'Choma Sufuria — slow-cooking now',
//   'Kuku Kienyeji — wet fry ready to order',
//   'Beef choma — ready to order',
//   'Vuruga Platters — available all day',
//   'Chips Loaded — made fresh to order',
//   'Family Platters — serving 4-6 people',

// ];



const grillStatuses = [
  // Early morning (6 AM – 10 AM)
  'Breakfast choma — on the grill since 6 AM',
  'Mandazi fresh out. Chai brewing. Morning is here.',
  'Choma sufuria prep — spices being measured, fire being lit',
  
  // Mid-morning (10 AM – 12 PM)
  'Lunch prep underway. First orders coming in.',
  'Kachumbari — chopping fresh right now',
  'The charcoal is waking up. Lunch is close.',
  
  // Lunch rush (12 PM – 4 PM)
  'Choma Sufuria — going out to tables as we speak',
  'Kuku Kienyeji — just came off the grill. Still sizzling.',
  'Vuruga Platters — flying out the kitchen. Lunch rush is on.',
  'Beef choma — tender. Juicy. Ready when you are.',
  'Chips Loaded with mbuzi wet fry — Kiambu\'s favorite lunch',
  'Tilapia fry — crispy. Golden. Being plated right now.',
  
  // Evening (4 PM – 8 PM)
  'The charcoal is at peak heat. Dinner choma incoming.',
  'Family Platters — being built for tonight\'s dinner crowd',
  'Goat meat — marinated 12 hours. Hitting the grill now.',
  
  // Late night (8 PM – 11 PM)
  'Last orders coming in. The grill is still hot.',
  'Late night choma — because hunger doesn\'t have a curfew',
  'The fire is dying down. Last chance to order tonight.',
  
  // General / All-day
  'Tembea Ukule. Your table is waiting.',
  'Good food. Real fire. Cold drinks. Today at Dallas.',
  'Someone just ordered a Vuruga Platter. Good choice.',
  'The secret spice blend? We\'ll never tell.',
  'Smoke in the air. Choma on the fire. Kiambu in the house.',
];

/* ═══════════════════════════════════════════════════════════════ */
/*  HOOKS                                                           */
/* ═══════════════════════════════════════════════════════════════ */

function useGrillTicker() {
  const [status, setStatus] = useState(grillStatuses[0]);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        index = (index + 1) % grillStatuses.length;
        setStatus(grillStatuses[index]);
        setFade(true);
      }, 500);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return { status, fade };
}

function useTimeGreeting() {
  const [greeting, setGreeting] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const hour = new Date().getHours();
      if (hour >= 6 && hour < 12) {
        setGreeting("Good morning. Breakfast choma is on the grill.");
        setIsOpen(true);
      } else if (hour >= 12 && hour < 16) {
        setGreeting("Good afternoon. Lunch is hitting the grill right now.");
        setIsOpen(true);
      } else if (hour >= 16 && hour < 23) {
        setGreeting("Good evening. The charcoal is at its peak.");
        setIsOpen(true);
      } else {
        setGreeting("We're closed. Back at 6 AM tomorrow.");
        setIsOpen(false);
      }
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);

  return { greeting, isOpen };
}

function useDarkMode() {
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem('dallasDarkMode') === 'true'; }
    catch { return false; }
  });

  useEffect(() => {
    try { localStorage.setItem('dallasDarkMode', darkMode.toString()); }
    catch {}
  }, [darkMode]);

  return { darkMode, setDarkMode };
}

function useMobileScroll(heroRef: React.RefObject<HTMLDivElement | null>) {
  const [showMobileBar, setShowMobileBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const heroHeight = heroRef.current.offsetHeight;
        setShowMobileBar(window.scrollY > heroHeight * 0.6);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [heroRef]);

  return showMobileBar;
}

/* ═══════════════════════════════════════════════════════════════ */
/*  MODALS                                                          */
/* ═══════════════════════════════════════════════════════════════ */

function OrderModal({ item, darkMode, onClose }: { item: any; darkMode: boolean; onClose: () => void }) {
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState('');
  if (!item) return null;

  const handleOrder = () => {
    let msg = `Hello Dallas Grill! I'd like to order:\n\n${quantity}x ${item.name} — ${item.price}`;
    if (instructions.trim()) msg += `\n\nSpecial instructions: ${instructions}`;
    msg += `\n\nTotal: ${item.price} x ${quantity}`;
    window.open(`https://wa.me/254117623326?text=${encodeURIComponent(msg)}`, '_blank');
    onClose();
  };

  const bg   = darkMode ? 'bg-[#1A1A1A]' : 'bg-white';
  const text = darkMode ? 'text-white' : 'text-gray-900';
  const sub  = darkMode ? 'text-white/50' : 'text-gray-500';
  const btn  = darkMode ? 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10' : 'border-gray-200 hover:bg-gray-50 text-gray-500';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <div className={`${bg} rounded-3xl max-w-md w-full shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto`} onClick={e => e.stopPropagation()}>
        {item.image && (
          <div className="aspect-[16/10] overflow-hidden bg-gray-800">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className={`text-xl font-bold ${text}`} style={bebas}>{item.name}</h3>
              {item.serves && <p className="text-xs text-gray-400 mt-1" style={inter}>{item.serves}</p>}
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <p className={`text-sm mb-4 leading-relaxed ${sub}`} style={inter}>{item.description}</p>

          {item.includes && (
            <div className={`${darkMode ? 'bg-white/5' : 'bg-gray-50'} rounded-xl p-4 mb-6`}>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2" style={inter}>Includes</p>
              <div className="flex flex-wrap gap-2">
                {item.includes.map((inc: string) => (
                  <span key={inc} className={`px-3 py-1 ${darkMode ? 'bg-[#2A2A2A] text-gray-300' : 'bg-white text-gray-600'} rounded-full text-xs`} style={inter}>{inc}</span>
                ))}
              </div>
            </div>
          )}

          <div className="mb-4">
            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block" style={inter}>Special Instructions</label>
            <textarea
              value={instructions}
              onChange={e => setInstructions(e.target.value)}
              placeholder='e.g. "Extra spicy", "Well done", "No onions"...'
              rows={2}
              className={`w-full px-4 py-3 rounded-xl text-sm border ${darkMode ? 'border-white/10 bg-white/5 text-white placeholder-white/20' : 'border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400'} resize-none focus:outline-none focus:border-[#FF5B22] transition-colors`}
              style={inter}
            />
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors ${btn}`}>
                <Minus className="w-4 h-4" />
              </button>
              <span className={`text-lg font-bold w-6 text-center ${text}`} style={inter}>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors ${btn}`}>
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className={`text-2xl font-bold ${text}`} style={bebas}>{item.price}</span>
          </div>

          <button onClick={handleOrder} className="w-full py-4 bg-[#25D366] hover:bg-[#1da85c] text-white rounded-2xl font-bold text-base transition-all flex items-center justify-center gap-2.5 active:scale-[0.98]" style={inter}>
            <MessageCircle className="w-5 h-5" />
            Order on WhatsApp
          </button>
          <p className="text-center text-xs text-gray-400 mt-4" style={inter}>
            Or call <span className="text-gray-600 dark:text-gray-300 font-medium">0117 623326</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function VideoModal({ video, onClose }: { video: any; onClose: () => void }) {
  if (!video) return null;

  useEffect(() => {
    if (video.tiktokId && !document.querySelector('script[src="https://www.tiktok.com/embed.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.tiktok.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, [video]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={onClose}>
      <div className="relative max-w-lg w-full" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-12 right-0 p-2 text-white/60 hover:text-white transition-colors">
          <X className="w-6 h-6" />
        </button>
        <div className="aspect-[9/16] bg-black rounded-2xl overflow-hidden relative">
          {video.tiktokId ? (
            <blockquote className="tiktok-embed w-full h-full" cite={video.url} data-video-id={video.tiktokId}>
              <section>
                <a href={video.url} target="_blank" rel="noopener noreferrer">@{video.platform === 'TikTok' ? '_dallasgrill' : 'dallasgrill_kiambu'}</a>
              </section>
            </blockquote>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4">
              <Play className="w-16 h-16 text-white/30" />
              <p className="text-white/50 text-sm" style={inter}>Watch on {video.platform}</p>
            </div>
          )}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-semibold" style={inter}>{video.title}</p>
            <p className="text-white/40 text-xs mt-1" style={inter}>
              <Eye className="w-3 h-3 inline mr-1" />{video.views} views · <ThumbsUp className="w-3 h-3 inline mr-1" />{video.likes}
            </p>
          </div>
          <a href={video.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-semibold transition-colors" style={inter}>
            <ExternalLink className="w-3.5 h-3.5" />
            Watch on {video.platform}
          </a>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
/*  MAIN COMPONENT                                                  */
/* ═══════════════════════════════════════════════════════════════ */

export function Home() {
  const [menuItems, setMenuItems] = useState(getMenuItems());
  const [orderModalItem, setOrderModalItem] = useState<any>(null);
  const [videoModalItem, setVideoModalItem] = useState<any>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const { status: grillStatus, fade } = useGrillTicker();
  const { greeting, isOpen } = useTimeGreeting();
  const { darkMode, setDarkMode } = useDarkMode();
  const showMobileBar = useMobileScroll(heroRef);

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

  /* ── Dynamic colour helpers ─────────────────────────────────── */
  const creamBg = darkMode ? '#111111' : CREAM;
  const textColor = darkMode ? '#ffffff' : CHARCOAL;
  const subColor  = darkMode ? 'rgba(255,255,255,0.5)' : '#666';
  const mutedColor = darkMode ? 'rgba(255,255,255,0.35)' : '#888';

  return (
    <div style={{ backgroundColor: CREAM, transition: 'background-color 0.5s' }} className="dark:bg-[#0A0A0A]">

      {/* ════════════════════════════════════════════════════════════
          HERO
          ════════════════════════════════════════════════════════════ */}
      {/* ════════════════════════════════════════════════════════════
    HERO — Full-bleed image. Animated text. F-pattern layout.
    ════════════════════════════════════════════════════════════ */}
<section 
  ref={heroRef}
  className="relative flex flex-col justify-end overflow-hidden"
  style={{ height: '100svh', minHeight: 680 }}
>
  {/* Full-bleed image */}
  <img
    src={heroImg}
    alt="Choma Sufuria — slow-cooked goat meat over open fire at Dallas Grill Kiambu"
    className="absolute inset-0 w-full h-full object-cover"
    style={{ objectPosition: 'center 30%' }}
  />
  
  {/* Dark gradient — just enough to make text readable */}
  <div 
    className="absolute inset-0"
    style={{ 
      background: 'linear-gradient(to top, #1A1A1A 0%, rgba(26,26,26,0.55) 50%, rgba(26,26,26,0.1) 100%)' 
    }} 
  />

  {/* Content — minimal, left-aligned, F-pattern */}
<div className="relative z-10 w-full">
  <div className="max-w-7xl mx-auto px-5 sm:px-6 pb-12 sm:pb-16 md:pb-24">
    
    {/* Headline */}
    <h1 
      className="hero-headline"
      style={{
        ...bebas,
        fontSize: 'clamp(2.5rem, 8vw, 8rem)',
        lineHeight: 0.9,
        color: '#ffffff',
        marginBottom: 'clamp(4px, 1vw, 8px)',
      }}
    >
      Kiambu's Grill House.
    </h1>

    {/* Sub-headline — orange */}
    <p 
      className="hero-subtitle"
      style={{
        ...bebas,
        fontSize: 'clamp(2rem, 5.5vw, 5.5rem)',
        lineHeight: 0.9,
        color: ORANGE,
        marginBottom: 'clamp(20px, 3vw, 28px)',
      }}
    >
      Choma Zone &amp; More.
    </p>

    {/* Bold statement */}
    <p 
      className="hero-bold"
      style={{
        ...inter,
        fontWeight: 700,
        fontSize: 'clamp(0.95rem, 1.8vw, 1.2rem)',
        color: '#ffffff',
        maxWidth: 440,
        lineHeight: 1.4,
        marginBottom: 'clamp(28px, 4vw, 40px)',
      }}
    >
      Freshly grilled. Good Vibes. Always satisfying.
    </p>

    {/* Buttons */}
    <div className="hero-buttons flex flex-col sm:flex-row gap-3 sm:gap-4">
      <Link
        to="/menu"
        style={{
          ...inter,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          padding: 'clamp(14px, 2vw, 18px) clamp(28px, 4vw, 48px)',
          backgroundColor: ORANGE,
          color: '#ffffff',
          fontWeight: 600,
          fontSize: 'clamp(0.72rem, 1.3vw, 0.82rem)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          transition: 'background-color 0.2s ease, transform 0.2s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.backgroundColor = '#E04E1B';
          e.currentTarget.style.transform = 'scale(1.02)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.backgroundColor = ORANGE;
          e.currentTarget.style.transform = 'scale(1)';
        }}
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
          padding: 'clamp(14px, 2vw, 18px) clamp(28px, 4vw, 48px)',
          border: '1px solid rgba(255,255,255,0.3)',
          color: '#ffffff',
          fontWeight: 600,
          fontSize: 'clamp(0.72rem, 1.3vw, 0.82rem)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          background: 'transparent',
          cursor: 'pointer',
          transition: 'border-color 0.2s ease, color 0.2s ease, transform 0.2s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = ORANGE;
          e.currentTarget.style.color = ORANGE;
          e.currentTarget.style.transform = 'scale(1.02)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
          e.currentTarget.style.color = '#ffffff';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        <MessageCircle size={16} />
        Order Online
      </button>
    </div>

  </div>

  {/* Info strip — at the very bottom */}
  <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
    <div 
      className="max-w-7xl mx-auto px-5 sm:px-6 py-3 sm:py-4 flex flex-wrap gap-x-5 gap-y-1" 
      style={{ 
        ...inter, 
        fontSize: 'clamp(0.55rem, 1.2vw, 0.65rem)', 
        letterSpacing: '0.28em', 
        textTransform: 'uppercase', 
        color: 'rgba(255,255,255,0.35)' 
      }}
    >
      <span>Open Daily</span><span className="hidden sm:inline">·</span>
      <span>Dine In</span><span className="hidden sm:inline">·</span>
      <span>Takeaway</span><span className="hidden sm:inline">·</span>
      <span>Delivery</span><span className="hidden sm:inline">·</span>
      <span>Reservations</span>
    </div>
  </div>
</div>
</section>

{/* ════════════════════════════════════════════════════════════
    LIVE GRILL TICKER — After hero, before Brand Promise
    ════════════════════════════════════════════════════════════ */}
<section 
  style={{ 
    backgroundColor: darkMode ? '#111111' : '#F0EDE8',
    padding: '10px 1.5rem',
    borderTop: darkMode ? '1px solid rgba(255,255,255,0.05)' : '1px solid #e5e0d8',
    borderBottom: darkMode ? '1px solid rgba(255,255,255,0.05)' : '1px solid #e5e0d8',
    transition: 'background-color 0.5s',
  }}
>
  <div className="max-w-7xl mx-auto flex items-center justify-center gap-2.5">
    <span className="relative flex h-2 w-2 flex-shrink-0">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5B22] opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5B22]"></span>
    </span>
    <span 
      className={`text-xs sm:text-sm font-medium transition-all duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}
      style={{ 
        ...inter, 
        color: darkMode ? 'rgba(255,255,255,0.5)' : '#666',
      }}
    >
      {grillStatus}
    </span>
  </div>
</section>


      {/* ════════════════════════════════════════════════════════════
          BRAND PROMISE
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: creamBg, padding: 'clamp(3rem, 6vw, 7rem) 1.5rem', transition: 'background-color 0.5s' }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <div>
            <h2 style={{ ...bebas, fontSize: 'clamp(2.8rem, 7vw, 7.5rem)', lineHeight: 0.88, color: textColor }}>
              GOOD FOOD<br />
              IS BETTER<br />
              WHEN<br />
              <span style={{ color: ORANGE }}>SHARED.</span>
            </h2>
            <p style={{ ...inter, color: subColor, fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)', lineHeight: 1.7, maxWidth: 400, marginTop: 'clamp(16px, 3vw, 28px)' }}>
              From family platters to birthday celebrations — every table at Dallas Grill creates a memory worth coming back for.
            </p>
            <Link
              to="/menu"
              style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 'clamp(24px, 4vw, 36px)', color: ORANGE, fontWeight: 600, fontSize: 'clamp(0.68rem, 1.2vw, 0.75rem)', letterSpacing: '0.25em', textTransform: 'uppercase', textDecoration: 'none', borderBottom: `1px solid rgba(255,91,34,0.4)`, paddingBottom: 2 }}
            >
              Explore Platters <ArrowRight size={14} />
            </Link>
          </div>
          <div className="aspect-[3/4] lg:aspect-auto overflow-hidden dg-photo-hover" style={{ height: 'clamp(280px, 50vw, 580px)' }}>
            <img src={igGridImg} alt="Families and friends sharing meals at Dallas Grill Kiambu" className="w-full h-full object-cover dg-zoom-img" />
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          CHOMA SUFURIA — THE KING
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#eee4e4', padding: 'clamp(4rem, 8vw, 10rem) 1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 'clamp(300px, 60vw, 600px)', height: 'clamp(300px, 60vw, 600px)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255, 89, 34, 0.8) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="relative z-10 max-w-3xl mx-auto text-center px-2 sm:px-4">
          <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.65em', textTransform: 'uppercase', marginBottom: 'clamp(16px, 3vw, 24px)' }}>
            The King of Kiambu
          </p>
          <h2 style={{ ...bebas, fontSize: 'clamp(2.8rem, 10vw, 9rem)', lineHeight: 0.88, color: '#1a1818e7', marginBottom: 'clamp(16px, 2vw, 24px)' }}>
            CHOMA<br />SUFURIA
          </h2>
          <p style={{ ...inter, color: 'rgba(27, 25, 25, 0.75)', fontSize: 'clamp(0.85rem, 1.5vw, 1.05rem)', marginBottom: 8 }}>
            {chomaSufuria.serves} · {chomaSufuria.price}
          </p>
          <p style={{ ...inter, color: 'rgba(30, 28, 28, 0.88)', fontSize: 'clamp(0.7rem, 1.2vw, 0.8rem)', letterSpacing: '0.15em', marginBottom: 'clamp(32px, 5vw, 52px)', maxWidth: 500, marginLeft: 'auto', marginRight: 'auto' }}>
            Tender goat meat slow-cooked in a traditional sufuria with secret spices, finished over open charcoal fire. Served with fresh kachumbari.
          </p>
          <button
            onClick={() => setOrderModalItem(chomaSufuria)}
            className="dg-order-btn"
            style={{ ...inter, padding: 'clamp(14px, 2.5vw, 18px) clamp(32px, 5vw, 52px)', backgroundColor: ORANGE, color: '#ffffff', fontWeight: 700, fontSize: 'clamp(0.68rem, 1.2vw, 0.78rem)', letterSpacing: '0.35em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s, box-shadow 0.2s' }}
          >
            Order Choma Sufuria
          </button>
          <p style={{ ...inter, color: 'rgba(255,255,255,0.2)', fontSize: 'clamp(0.6rem, 1vw, 0.7rem)', letterSpacing: '0.2em', marginTop: 'clamp(14px, 2vw, 20px)', textTransform: 'uppercase' }}>
            Available for dine in, takeaway & delivery
          </p>
        </div>
      </section>


     


      {/* ════════════════════════════════════════════════════════════
          VURUGA PLATTER
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#e7e1e1', padding: 'clamp(4rem, 8vw, 10rem) 1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 'clamp(300px, 60vw, 600px)', height: 'clamp(300px, 60vw, 600px)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(233, 87, 14, 0.88) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="relative z-10 max-w-3xl mx-auto text-center px-2 sm:px-4">
          <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.65em', textTransform: 'uppercase', marginBottom: 'clamp(16px, 3vw, 24px)' }}>
            Signature Platter
          </p>
          <h2 style={{ ...bebas, fontSize: 'clamp(2.8rem, 9vw, 8rem)', lineHeight: 0.88, color: '#1f1e1e', marginBottom: 'clamp(16px, 2vw, 24px)' }}>
            THE VURUGA<br />PLATTER
          </h2>
          <p style={{ ...inter, color: 'rgba(0, 0, 0, 0.45)', fontSize: 'clamp(0.85rem, 1.5vw, 1.05rem)', marginBottom: 8 }}>
            {vurugaPlatter.serves} · {vurugaPlatter.price}
          </p>
          <p style={{ ...inter, color: 'rgba(11, 11, 11, 0.65)', fontSize: 'clamp(0.7rem, 1.2vw, 0.8rem)', letterSpacing: '0.15em', marginBottom: 'clamp(32px, 5vw, 52px)' }}>
            Nyama Choma · Grilled Chicken · Fries · Ugali · Kachumbari · Sauces
          </p>
          <button
            onClick={() => setOrderModalItem(vurugaPlatter)}
            className="dg-order-btn"
            style={{ ...inter, padding: 'clamp(14px, 2.5vw, 18px) clamp(32px, 5vw, 52px)', backgroundColor: ORANGE, color: '#ffffff', fontWeight: 700, fontSize: 'clamp(0.68rem, 1.2vw, 0.78rem)', letterSpacing: '0.35em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s, box-shadow 0.2s' }}
          >
            Order Now
          </button>
          <p style={{ ...inter, color: 'rgba(15, 14, 14, 0.92)', fontSize: 'clamp(0.6rem, 1vw, 0.7rem)', letterSpacing: '0.2em', marginTop: 'clamp(14px, 2vw, 20px)', textTransform: 'uppercase' }}>
            Available for dine in, takeaway & delivery
          </p>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          CATEGORIES
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: creamBg, padding: 'clamp(3rem, 6vw, 7rem) 1.5rem', transition: 'background-color 0.5s' }}>
        <div className="max-w-7xl mx-auto">
          <div style={{ marginBottom: 'clamp(32px, 5vw, 60px)' }}>
            <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 12 }}>Our Menu</p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2.2rem, 6vw, 6.5rem)', lineHeight: 0.88, color: textColor }}>WHAT ARE YOU<br />CRAVING TODAY?</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 sm:gap-2">
            {menuCategories.map(cat => (
              <Link
                key={cat.id}
                to="/menu"
                className="dg-category-card group flex flex-col items-center gap-3 sm:gap-4 py-8 sm:py-10 px-3 sm:px-4 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-gray-800 transition-all duration-300"
                style={{ textDecoration: 'none' }}
              >
                <cat.icon size={clampVal(22, 26)} style={{ color: ORANGE }} />
                <span style={{ ...bebas, letterSpacing: '0.1em', fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)', color: textColor }} className="dg-category-label">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'clamp(32px, 5vw, 48px)' }}>
            <Link
              to="/menu"
              className="dg-menu-link"
              style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, color: textColor, fontWeight: 600, fontSize: 'clamp(0.68rem, 1.2vw, 0.75rem)', letterSpacing: '0.25em', textTransform: 'uppercase', textDecoration: 'none', borderBottom: `1px solid ${darkMode ? 'rgba(255,255,255,0.4)' : CHARCOAL}`, paddingBottom: 2 }}
            >
              View Full Menu <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          BEST SELLERS
          ════════════════════════════════════════════════════════════ */}
      {popularItems.length > 0 && (
        <section style={{ backgroundColor: '#ffffff', padding: 'clamp(3rem, 6vw, 7rem) 1.5rem' }}>
          <div className="max-w-7xl mx-auto">
            <div style={{ marginBottom: 'clamp(32px, 5vw, 56px)' }}>
              <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 12 }}>Fan Favorites</p>
              <h2 style={{ ...bebas, fontSize: 'clamp(2.2rem, 5vw, 5.5rem)', lineHeight: 0.88, color: '#0b0b0b' }}>EVERYONE'S<br />ORDERING THIS</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5 sm:gap-2">
              {popularItems.map(item => (
                <Link key={item.id} to="/menu" style={{ textDecoration: 'none', position: 'relative', display: 'block' }} className="group dg-seller-card overflow-hidden">
                  <div style={{ aspectRatio: '4/5', overflow: 'hidden', position: 'relative' }}>
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover dg-zoom-img" style={{ opacity: 0.82, transition: 'transform 0.7s ease, opacity 0.3s' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #1A1A1A 0%, transparent 55%)' }} />
                  </div>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 'clamp(1rem, 2vw, 1.5rem)' }}>
                    <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.5rem, 1vw, 0.6rem)', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: 4 }}>
                      {item.labels?.[0] ?? 'Popular'}
                    </p>
                    <h3 style={{ ...bebas, fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#ffffff', lineHeight: 1, marginBottom: 8 }}>{item.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ ...bebas, fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)', color: '#ffffff' }}>KES {item.price.toLocaleString()}</span>
                      <span style={{ ...inter, fontSize: 'clamp(0.55rem, 1vw, 0.65rem)', color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.15)', padding: '4px 10px', letterSpacing: '0.15em', textTransform: 'uppercase', transition: 'border-color 0.2s, color 0.2s' }} className="dg-add-label">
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


      {/* ════════════════════════════════════════════════════════════
          WHY DALLAS GRILL
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: creamBg, padding: 'clamp(3rem, 6vw, 7rem) 1.5rem', transition: 'background-color 0.5s' }}>
        <div className="max-w-7xl mx-auto">
          <div style={{ marginBottom: 'clamp(32px, 5vw, 56px)' }}>
            <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 12 }}>Why Dallas</p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2.2rem, 6vw, 6rem)', lineHeight: 0.88, color: textColor }}>WHY PEOPLE<br />KEEP COMING BACK</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0.5 sm:gap-1" style={{ background: '#e5e5e5' }}>
            {whyReasons.map((r, i) => (
              <div key={i} style={{ backgroundColor: creamBg, padding: 'clamp(1.5rem, 3vw, 2.5rem) clamp(1.2rem, 2vw, 2rem)', transition: 'background-color 0.5s' }}>
                <div style={{ width: 44, height: 44, border: '1px solid rgba(255,91,34,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'clamp(16px, 2vw, 24px)' }}>
                  <r.icon size={20} style={{ color: ORANGE }} />
                </div>
                <h3 style={{ ...bebas, fontSize: 'clamp(1.1rem, 1.5vw, 1.3rem)', letterSpacing: '0.05em', color: textColor, marginBottom: 8 }}>{r.title}</h3>
                <p style={{ ...inter, fontSize: 'clamp(0.75rem, 1.2vw, 0.85rem)', color: subColor, lineHeight: 1.65 }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          GOOGLE REVIEWS
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: creamBg, padding: 'clamp(3rem, 6vw, 7rem) 1.5rem', transition: 'background-color 0.5s' }}>
        <div className="max-w-7xl mx-auto">
          <div style={{ marginBottom: 'clamp(32px, 5vw, 56px)' }}>
            <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 12 }}>Reviews</p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2.2rem, 5vw, 5.5rem)', lineHeight: 0.88, color: textColor }}>WHAT OUR<br />CUSTOMERS SAY</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {reviews.map((r, i) => (
              <div key={i} style={{ backgroundColor: darkMode ? '#1A1A1A' : '#ffffff', borderRadius: 16, padding: 'clamp(1.2rem, 2vw, 1.5rem)', border: darkMode ? '1px solid #2a2a2a' : '1px solid #ece9e4', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: r.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 700, fontSize: '0.85rem', fontFamily: "'Inter', sans-serif", flexShrink: 0 }}>
                      {r.initial}
                    </div>
                    <div>
                      <p style={{ ...inter, fontWeight: 600, fontSize: 'clamp(0.78rem, 1.2vw, 0.875rem)', color: textColor, marginBottom: 2 }}>{r.name}</p>
                      <p style={{ ...inter, fontSize: 'clamp(0.65rem, 1vw, 0.72rem)', color: '#9a9a9a' }}>{r.date}</p>
                    </div>
                  </div>
                  <GoogleG />
                </div>
                <div style={{ display: 'flex', gap: 2 }}>
                  {Array.from({ length: r.stars }).map((_, s) => (
                    <Star key={s} size={13} fill="#FBBF24" stroke="none" />
                  ))}
                </div>
                <p style={{ ...inter, fontSize: 'clamp(0.78rem, 1.1vw, 0.85rem)', color: subColor, lineHeight: 1.65 }}>"{r.text}"</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'clamp(24px, 4vw, 36px)' }}>
            <a href="https://www.google.com/search?q=Dallas+Grill+Kiambu+reviews" target="_blank" rel="noopener noreferrer" style={{ ...inter, fontSize: '0.8rem', color: mutedColor, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              See all reviews on Google <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          FIND US
          ════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: CHARCOAL, padding: 'clamp(3rem, 6vw, 7rem) 1.5rem' }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 sm:gap-16 items-start">
          <div>
            <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 'clamp(16px, 3vw, 24px)' }}>Location</p>
            <h2 style={{ ...bebas, fontSize: 'clamp(2.8rem, 6vw, 6rem)', lineHeight: 0.88, color: '#ffffff', marginBottom: 'clamp(32px, 5vw, 52px)' }}>FIND US</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(20px, 3vw, 32px)' }}>
              {[
                { Icon: MapPin, title: 'Address', body: 'Kiambu CBD, Opposite Governor\'s Office\nKiambu Town, Kenya' },
                { Icon: Clock,  title: 'Hours',   body: 'Monday – Sunday\nOpen Daily · Closes 11 PM' },
                { Icon: Phone,  title: 'Phone',   body: '0117 623326', href: 'tel:0117623326' },
              ].map(({ Icon, title, body, href }) => (
                <div key={title} style={{ display: 'flex', alignItems: 'flex-start', gap: 'clamp(14px, 2vw, 20px)' }}>
                  <div style={{ width: 44, height: 44, border: '1px solid rgba(255,91,34,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={18} style={{ color: ORANGE }} />
                  </div>
                  <div>
                    <p style={{ ...inter, fontWeight: 600, fontSize: 'clamp(0.72rem, 1.2vw, 0.8rem)', color: '#ffffff', marginBottom: 4 }}>{title}</p>
                    {href
                      ? <a href={href} style={{ ...inter, fontSize: 'clamp(0.8rem, 1.3vw, 0.9rem)', color: ORANGE, textDecoration: 'none', display: 'block', whiteSpace: 'pre-line' }}>{body}</a>
                      : <p style={{ ...inter, fontSize: 'clamp(0.8rem, 1.3vw, 0.9rem)', color: 'rgba(255,255,255,0.45)', whiteSpace: 'pre-line' }}>{body}</p>
                    }
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'clamp(32px, 5vw, 48px)' }}>
              <button
                onClick={openWhatsApp}
                className="dg-btn-whatsapp"
                style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, padding: 'clamp(12px, 2vw, 14px) clamp(20px, 3vw, 28px)', backgroundColor: '#25D366', color: '#ffffff', fontWeight: 600, fontSize: 'clamp(0.68rem, 1.2vw, 0.78rem)', letterSpacing: '0.15em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s', flex: '1 1 auto', justifyContent: 'center' }}
              >
                <MessageCircle size={15} /> Order on WhatsApp
              </button>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Dallas+Grill+Kiambu+CBD"
                target="_blank" rel="noopener noreferrer"
                style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, padding: 'clamp(12px, 2vw, 14px) clamp(20px, 3vw, 28px)', border: '1px solid rgba(255,255,255,0.2)', color: '#ffffff', fontWeight: 600, fontSize: 'clamp(0.68rem, 1.2vw, 0.78rem)', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', transition: 'border-color 0.2s', flex: '1 1 auto', justifyContent: 'center' }}
              >
                <MapPin size={15} /> Get Directions
              </a>
            </div>
          </div>
          <div className="dg-photo-hover overflow-hidden" style={{ aspectRatio: '1/1', maxHeight: 'clamp(280px, 50vw, 580px)' }}>
            <img src={interiorImg} alt="Dallas Grill dining space — Kiambu CBD" className="w-full h-full object-cover dg-zoom-img" />
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════
          FOOTER
          ════════════════════════════════════════════════════════════ */}
      <footer style={{ backgroundColor: '#0A0A0A', padding: 'clamp(2rem, 4vw, 3rem) 1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-3">
            <span style={{ ...bebas, fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', color: '#ffffff', letterSpacing: '0.1em' }}>DALLAS GRILL</span>
            <span style={{ ...inter, fontSize: '0.6rem', color: ORANGE, letterSpacing: '0.3em', textTransform: 'uppercase' }}>#homeofresh</span>
          </div>
          <span style={{ ...inter, fontSize: 'clamp(0.65rem, 1vw, 0.72rem)', color: 'rgba(255,255,255,0.25)', textAlign: 'center' }}>
            Kiambu CBD · 6 AM – 11 PM · Daily
          </span>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/dallasgrill_kiambu/" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-[#FF5B22] transition-colors">
              <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a href="https://www.tiktok.com/@_dallasgrill" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-[#FF5B22] transition-colors">
              <Music className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a href="https://www.facebook.com/p/Dallas-Grill-Kiambu-61576084894770/" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-[#FF5B22] transition-colors">
              <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>
        <p style={{ ...inter, fontSize: 'clamp(0.6rem, 0.9vw, 0.65rem)', color: 'rgba(255,255,255,0.12)', textAlign: 'center', marginTop: 'clamp(16px, 2vw, 24px)' }}>
          &copy; {new Date().getFullYear()} Dallas Grill Kiambu. Made with fire in Kiambu, Kenya.
        </p>
      </footer>


      {/* ════════════════════════════════════════════════════════════
          MOBILE STICKY ORDER BAR
          ════════════════════════════════════════════════════════════ */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 sm:hidden transition-transform duration-300 ${
          showMobileBar ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{ backgroundColor: CHARCOAL, borderTop: '1px solid rgba(255,255,255,0.08)', padding: '12px 16px', paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
      >
        <button
          onClick={openWhatsApp}
          style={{ ...inter, width: '100%', padding: '14px', backgroundColor: '#25D366', color: '#ffffff', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
        >
          <MessageCircle size={16} /> Order on WhatsApp
        </button>
      </div>


      {/* ════════════════════════════════════════════════════════════
          FLOATING WHATSAPP (Desktop)
          ════════════════════════════════════════════════════════════ */}
      <button
        onClick={openWhatsApp}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] hover:bg-[#1da85c] text-white rounded-full shadow-2xl shadow-green-500/30 hidden sm:flex items-center justify-center transition-all hover:scale-110 active:scale-95"
        aria-label="Order on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </button>


      {/* ════════════════════════════════════════════════════════════
          MODALS
          ════════════════════════════════════════════════════════════ */}
      {orderModalItem && <OrderModal item={orderModalItem} darkMode={darkMode} onClose={() => setOrderModalItem(null)} />}
      {videoModalItem && <VideoModal video={videoModalItem} onClose={() => setVideoModalItem(null)} />}


      {/* ════════════════════════════════════════════════════════════
          STYLES
          ════════════════════════════════════════════════════════════ */}
      <style>{`
        .dg-scroll-line {
          position: absolute; top: 0; left: 0;
          width: 100%; height: 50%;
          background: rgba(255,255,255,0.5);
          animation: dgScrollLine 2s ease-in-out infinite;
        }
        @keyframes dgScrollLine {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }

        .dg-hero-img {
          animation: dgBreathe 20s ease-in-out infinite;
        }
        @keyframes dgBreathe {
          0%   { transform: scale(1); }
          50%  { transform: scale(1.04); }
          100% { transform: scale(1); }
        }

        .dg-zoom-img { transition: transform 0.8s ease; }
        .dg-photo-hover:hover .dg-zoom-img { transform: scale(1.06); }

        .dg-category-card:hover {
          background-color: ${CHARCOAL} !important;
          border-color: ${CHARCOAL} !important;
        }
        .dg-category-card:hover .dg-category-label {
          color: #ffffff !important;
        }

        .dg-menu-link:hover {
          color: ${ORANGE} !important;
          border-color: ${ORANGE} !important;
        }

        .dg-seller-card:hover .dg-zoom-img { opacity: 1 !important; }
        .dg-seller-card:hover .dg-add-label {
          border-color: ${ORANGE} !important;
          color: ${ORANGE} !important;
        }

        .dg-order-btn:hover {
          background-color: #E04E1B !important;
          box-shadow: 0 0 40px rgba(255,91,34,0.45) !important;
        }

        .dg-btn-whatsapp:hover {
          background-color: #1da85c !important;
        }

        /* Conveyor belt */
        .dg-conveyor {
          position: relative; width: 100%; overflow: hidden;
        }
        .dg-conveyor-track {
          display: flex; gap: 0.75rem; width: max-content;
        }
        @media (min-width: 640px) {
          .dg-conveyor-track { gap: 1rem; }
        }
        .dg-conveyor-left .dg-conveyor-track {
          animation: dgScrollLeft 60s linear infinite;
        }
        .dg-conveyor-right .dg-conveyor-track {
          animation: dgScrollRight 60s linear infinite;
        }
        .dg-conveyor:hover .dg-conveyor-track {
          animation-play-state: paused;
        }
        @keyframes dgScrollLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes dgScrollRight {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .dg-conveyor-card {
          flex-shrink: 0; width: 180px; cursor: pointer;
        }
        @media (min-width: 640px) {
          .dg-conveyor-card { width: 240px; }
        }
        @media (min-width: 1024px) {
          .dg-conveyor-card { width: 280px; }
        }

        @media (max-width: 639px) {
          .dg-btn-primary,
          .dg-btn-outline {
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}

/* ─── Helper ──────────────────────────────────────────────────── */
function clampVal(min: number, max: number): number {
  if (typeof window === 'undefined') return max;
  const vw = window.innerWidth;
  if (vw < 640) return min;
  if (vw > 1200) return max;
  return min + ((max - min) * (vw - 640)) / (1200 - 640);
}




//  {/* ════════════════════════════════════════════════════════════
//           SOCIAL CONVEYOR BELT
//           ════════════════════════════════════════════════════════════ */}
//       <section style={{ backgroundColor: CHARCOAL, padding: 'clamp(3rem, 6vw, 6rem) 0', overflow: 'hidden' }}>
//         <div className="max-w-7xl mx-auto px-5 sm:px-6 mb-8 sm:mb-12">
//           <p style={{ ...inter, color: ORANGE, fontSize: 'clamp(0.55rem, 1.2vw, 0.6rem)', letterSpacing: '0.55em', textTransform: 'uppercase', marginBottom: 12 }}>Social</p>
//           <h2 style={{ ...bebas, fontSize: 'clamp(2rem, 5vw, 4.5rem)', lineHeight: 0.9, color: '#ffffff' }}>
//             AS SEEN ON<br /><span style={{ color: ORANGE }}>TIKTOK & INSTAGRAM</span>
//           </h2>
//         </div>

//         {/* Row 1 — Right to Left */}
//         <div className="dg-conveyor dg-conveyor-left mb-3 sm:mb-4">
//           <div className="dg-conveyor-track">
//             {[...socialVideos, ...socialVideos].map((vid, i) => (
//               <div key={`r1-${i}`} className="dg-conveyor-card" onClick={() => setVideoModalItem(vid)}>
//                 <div className="aspect-[9/16] sm:aspect-square overflow-hidden relative group cursor-pointer">
//                   <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover dg-zoom-img" loading="lazy" />
//                   <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
//                     <Play className="w-10 h-10 sm:w-12 sm:h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                   </div>
//                   <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-full text-[10px] sm:text-xs text-white font-semibold" style={inter}>{vid.platform}</div>
//                 </div>
//                 <p className="text-white/60 text-[10px] sm:text-xs mt-2 px-1 truncate" style={inter}>{vid.title}</p>
//                 <p className="text-white/30 text-[9px] sm:text-[10px] px-1" style={inter}><Eye className="w-2.5 h-2.5 inline mr-1" />{vid.views}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Row 2 — Left to Right */}
//         <div className="dg-conveyor dg-conveyor-right">
//           <div className="dg-conveyor-track">
//             {[...socialVideos.slice().reverse(), ...socialVideos.slice().reverse()].map((vid, i) => (
//               <div key={`r2-${i}`} className="dg-conveyor-card" onClick={() => setVideoModalItem(vid)}>
//                 <div className="aspect-[9/16] sm:aspect-square overflow-hidden relative group cursor-pointer">
//                   <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover dg-zoom-img" loading="lazy" />
//                   <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
//                     <Play className="w-10 h-10 sm:w-12 sm:h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                   </div>
//                   <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-full text-[10px] sm:text-xs text-white font-semibold" style={inter}>{vid.platform}</div>
//                 </div>
//                 <p className="text-white/60 text-[10px] sm:text-xs mt-2 px-1 truncate" style={inter}>{vid.title}</p>
//                 <p className="text-white/30 text-[9px] sm:text-[10px] px-1" style={inter}><Eye className="w-2.5 h-2.5 inline mr-1" />{vid.views}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="text-center mt-8 sm:mt-12 px-5">
//           <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
//             <a href="https://www.tiktok.com/@_dallasgrill" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors" style={inter}>
//               <Music className="w-4 h-4" /><span className="text-xs sm:text-sm font-semibold">86K+ TikTok</span>
//             </a>
//             <a href="https://www.instagram.com/dallasgrill_kiambu/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors" style={inter}>
//               <Instagram className="w-4 h-4" /><span className="text-xs sm:text-sm font-semibold">1.8K+ Instagram</span>
//             </a>
//             <a href="https://www.facebook.com/p/Dallas-Grill-Kiambu-61576084894770/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors" style={inter}>
//               <Facebook className="w-4 h-4" /><span className="text-xs sm:text-sm font-semibold">4.7K+ Facebook</span>
//             </a>
//           </div>
//         </div>
//       </section>