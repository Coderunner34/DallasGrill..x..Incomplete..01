import { useState, useEffect, useMemo, useCallback, memo, useRef } from 'react';import { Link } from 'react-router'; // <--- THIS IS THE ONLY ONE YOU NEED

import {
  Plus, Search, X, ChevronRight, Check, Flame, UtensilsCrossed,
  ShoppingBag, Coffee, IceCream, Clock, ArrowUp, Info, Star
} from 'lucide-react';
import Fuse from 'fuse.js';
import { getMenuItems } from '../../utils/storage';
import { useCart } from '../../context/CartContext';
import { useOrderMode } from '../../context/OrderModeContext';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';

import promoImg1 from '../../imports/WhatsApp_Image_2026-07-05_at_13.13.37-2.jpeg';
import promoImg2 from '../../imports/Chipofish.jpg';
import promoImg3 from '../../imports/dallas_big_ig_-2.jpg';
import promoImg4 from '../../imports/goatmeat.AD.png';

const ORANGE = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

// ─── 1. DATA STRUCTURES ───────────────────────────────────────────────────────
const CATEGORIES = [
  { id: 'beef',      label: 'Beef',          icon: Flame },
  { id: 'goat',      label: 'Goat (Mbuzi)',  icon: Flame },
  { id: 'chicken',   label: 'Chicken',       icon: Flame },
  { id: 'pork',      label: 'Pork',          icon: Flame },
  { id: 'fish',      label: 'Fish',          icon: Flame },
  { id: 'bites',     label: 'Bites',         icon: ShoppingBag },
  { id: 'sweets',    label: 'Sweets',        icon: IceCream },
  { id: 'coffee',    label: 'Coffee',        icon: Coffee },
  { id: 'platters',  label: 'Platters',      icon: UtensilsCrossed },
  { id: 'combos',    label: 'Combos',        icon: ShoppingBag },
  { id: 'breakfast', label: 'Breakfast',     icon: Clock },
  { id: 'plains',    label: 'Plain Dishes',  icon: UtensilsCrossed },
  { id: 'beverages', label: 'Beverages',     icon: Flame },
];

const QUICK_FILTERS = ['All', 'Under KES 300', 'Top 10%', 'Fast Prep'];

// ─── 2. HOOKS ─────────────────────────────────────────────────────────────────
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

// ─── 3. UI COMPONENTS ────────────────────────────────────────────────────────

// Auto-scrolling Promo Carousel

const PromoCarousel = () => {
  const [current, setCurrent] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // You can change these to your own images or keep the Unsplash links
  const slides = [
    { 
      title: "Lunch Rush Deal", 
      desc: "10% off all Combos. 12 PM - 3 PM.", 
      bg: "bg-[#1EA55B]", // Green
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80",
      link: "/menu?category=combos" 
    },
    { 
      title: "Dine In With Us", 
      desc: "Book a table for the family. Great vibes.", 
      bg: "bg-[#FF5B22]", // Orange
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiVsNCFl0NpAVECPlrlONqh4RYbsr74gjYQ9wikU82wQ&s=10",
      link: "/" // Assuming your home page has the Dine-In gate
    },
    { 
      title: "Fast Delivery", 
      desc: "Hot food at your door in no time.", 
      bg: "bg-[#1A1A1A]", // Charcoal
      img: "https://img.magnific.com/free-vector/delivery-staff-ride-motorcycles-shopping-concept_1150-34879.jpg?semt=ais_hybrid&w=740&q=80",
      link: "/cart"
    },
    { 
      title: "Build Your Feast", 
      desc: "Grill + Side + Drink = Free Soda.", 
      bg: "bg-[#C62828]", // Deep Red
      img: promoImg4, // Your local image
      link: "/menu?category=platters"
    },
    { 
      title: "Weekend Special", 
      desc: "Family Platters from 3500.", 
      bg: "bg-[#2D5A27]", // Dark Green
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPq0-hNu-VT7ET3XRvxEfOz5fWaB2xLJsJkQYa3vc6rw&s=10",
      link: "/menu?category=beef"
    },
  ];

  // Auto-scroll logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      
      // Physically scroll the container
      if (scrollRef.current) {
        const cardWidth = scrollRef.current.children[0]?.clientWidth || 0;
        const gap = 16; // The gap-4 class is 16px
        const nextIndex = (current + 1) % slides.length;
        
        // If we reached the end, scroll back to 0
        if (nextIndex === 0) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollTo({ left: (cardWidth + gap) * nextIndex, behavior: 'smooth' });
        }
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [current, slides.length]);

  return (
    <div className="w-full mb-8 relative">
      <div 
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
      >
        {slides.map((slide, idx) => (
          <Link 
            key={idx} 
            to={slide.link}
            className={`snap-start shrink-0 w-[300px] sm:w-[400px] h-[160px] rounded-xl overflow-hidden flex shadow-sm relative group cursor-pointer transition-transform hover:scale-[1.02] ${slide.bg}`}
          >
            {/* Left Side: Text */}
            <div className="flex-1 p-5 flex flex-col justify-between z-10">
              <div>
                <h3 className="text-2xl font-bold text-white leading-tight mb-1" style={bebas}>
                  {slide.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/90 font-medium line-clamp-2" style={inter}>
                  {slide.desc}
                </p>
              </div>
              <button className="bg-white text-[#1A1A1A] text-xs font-bold px-4 py-2 rounded-full w-max mt-4 shadow-sm group-hover:bg-gray-100 transition-colors" style={inter}>
                View Menu
              </button>
            </div>

            {/* Right Side: Image */}
            <div className="w-[40%] relative">
              <img 
                src={slide.img} 
                alt={slide.title} 
                className="absolute inset-0 w-full h-full object-cover object-center"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80'; }}
              />
              {/* Subtle gradient to blend the image into the solid background color */}
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg.replace('bg-', 'from-')} to-transparent w-16 opacity-80`} />
            </div>
          </Link>
        ))}
      </div>
      
      {/* Dots Indicator */}
      <div className="flex justify-center gap-1.5 mt-2">
        {slides.map((_, idx) => (
          <button 
            key={idx} 
            onClick={() => {
              setCurrent(idx);
              if (scrollRef.current) {
                const cardWidth = scrollRef.current.children[0]?.clientWidth || 0;
                scrollRef.current.scrollTo({ left: (cardWidth + 16) * idx, behavior: 'smooth' });
              }
            }} 
            className={`w-2 h-2 rounded-full transition-all ${idx === current ? 'bg-[#FF5B22] w-6' : 'bg-gray-300'}`} 
          />
        ))}
      </div>
    </div>
  );
};

// ─── Horizontal Card Rail (Uber Eats Style) ──────────────────────────────────
const HorizontalRail = ({ title, items, onOpen, badgeText = "Popular" }: any) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="mb-8 w-full">
      <div className="flex items-center justify-between mb-3">
        <h2 style={bebas} className="text-2xl text-gray-900 dark:text-white">{title}</h2>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
        {items.map((item: any) => (
          <div 
            key={item.id} 
            onClick={() => onOpen(item)}
            className="snap-start shrink-0 w-[240px] sm:w-[280px] cursor-pointer group flex flex-col"
          >
            {/* Image Container */}
            <div className="relative w-full h-[140px] sm:h-[160px] rounded-xl overflow-hidden mb-2 bg-gray-100 dark:bg-gray-900">
              <img 
                src={item.image} 
                alt={item.name} 
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'; }}
              />
              {/* Marketing Badge */}
              {badgeText && (
                <div className="absolute top-2 left-2 bg-[#FF5B22] text-white text-[0.6rem] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-sm" style={bebas}>
                  {badgeText}
                </div>
              )}
              {item.labels?.includes('Popular') && badgeText !== "Popular" && (
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[0.6rem] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-sm flex items-center gap-1" style={inter}>
                  <Star size={10} className="fill-white" /> Top 10%
                </div>
              )}
            </div>
            
            {/* Text Below Image */}
            <h3 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-[#FF5B22] transition-colors" style={inter}>
              {item.name}
            </h3>
            <p className="text-xs text-gray-500 line-clamp-1" style={inter}>
              KES {item.price.toLocaleString()} • {item.prepTime || '15-20 min'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};


// Hero Card (Chef's Special)
const HeroCard = ({ item, onOpen }: { item: any; onOpen: (i: any) => void }) => {
  if (!item) return null;
  return (
    <div onClick={() => onOpen(item)} className="relative w-full rounded-xl overflow-hidden mb-8 cursor-pointer group shadow-md h-[200px]">
      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute top-4 left-4 flex gap-2">
        <span className="bg-[#FF5B22] text-white text-[0.65rem] font-bold px-2 py-1 rounded uppercase tracking-wider" style={bebas}>Chef's Special</span>
        <span className="bg-black/50 backdrop-blur-sm text-white text-[0.65rem] font-bold px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1" style={inter}><Star size={10} className="fill-[#FF5B22] text-[#FF5B22]" /> Top 10%</span>
      </div>
      <div className="absolute bottom-0 left-0 p-5 w-full flex justify-between items-end">
        <div>
          <h2 className="text-3xl text-white mb-1" style={bebas}>{item.name}</h2>
          <p className="text-white/80 text-sm line-clamp-1" style={inter}>{item.description}</p>
        </div>
        <div className="bg-white text-[#1A1A1A] px-4 py-2 rounded-lg font-bold shadow-lg" style={bebas}>
          KES {item.price.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

// Individual Menu Card
const MenuCard = memo(({ item, onOpen, onQuickAdd, added }: any) => {
  const isSoldOut = item.available === false;
  const hasCustomization = item.hasSpiceLevel || (item.addOns && item.addOns.length > 0);

  return (
    <div onClick={() => !isSoldOut && onOpen(item)} className={`relative flex flex-col bg-white dark:bg-[#111] border border-gray-100 dark:border-gray-900 rounded-xl overflow-hidden transition-all duration-200 ${isSoldOut ? 'grayscale opacity-60' : 'cursor-pointer hover:shadow-lg hover:-translate-y-0.5'}`}>
      {/* Sold Out Overlay */}
      {isSoldOut && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/40 dark:bg-black/40 backdrop-blur-[1px]">
          <span className="bg-[#1A1A1A] text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-widest" style={inter}>Sold Out</span>
        </div>
      )}

      <div className="relative aspect-[4/3] bg-gray-50 dark:bg-gray-900 overflow-hidden">
        <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'; }} />
        {item.labels?.includes('Popular') && (
          <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
            <span className="bg-[#FF5B22] text-white text-[0.6rem] font-bold px-2 py-1 rounded-sm uppercase tracking-wider w-max shadow-sm" style={bebas}>Top 10%</span>
          </div>
        )}
        {item.prepTime && parseInt(item.prepTime) <= 15 && (
          <div className="absolute top-2 right-2 z-10">
            <span className="bg-white/90 backdrop-blur text-[#1A1A1A] text-[0.6rem] font-bold px-1.5 py-1 rounded-sm flex items-center gap-1 shadow-sm" style={inter}><Clock size={10} /> {item.prepTime}</span>
          </div>
        )}
      </div>

      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-1 mb-1" style={inter}>{item.name}</h3>
        <p className="text-xs text-gray-500 line-clamp-2 mb-3 flex-1" style={inter}>{item.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-base font-bold text-gray-900 dark:text-white" style={bebas}>KES {item.price.toLocaleString()}</span>
          <button
            onClick={(e) => { e.stopPropagation(); if (!isSoldOut) hasCustomization ? onOpen(item) : onQuickAdd(item); }}
            disabled={isSoldOut}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${added ? 'bg-green-500 text-white scale-105' : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-[#FF5B22] dark:hover:bg-[#FF5B22] hover:text-white'}`}
          >
            {added ? <><Check size={12} /> Added</> : <><Plus size={12} /> Add</>}
          </button>
        </div>
      </div>
    </div>
  );
});

// ─── 4. MAIN PAGE COMPONENT ──────────────────────────────────────────────────
export function Menu() {
  const [menuItems, setMenuItems] = useState(getMenuItems());
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 200);
  const [quickFilter, setQuickFilter] = useState('All');
  
  // Accordion State (Which categories are expanded?)
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({});
  
  // Modal State
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [spiceLevel, setSpiceLevel] = useState<'Mild' | 'Medium' | 'Hot' | 'Extra Hot'>('Medium');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set());
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { addToCart, total: cartTotal, count: cartCount } = useCart();
  const { orderData, clearOrderMode } = useOrderMode();

  // Sync data
  useEffect(() => {
    const handleStorage = () => setMenuItems(getMenuItems());
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Scroll listener for "Back to Top"
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ─── FUZZY SEARCH & FILTERING ───
  const fuse = useMemo(() => new Fuse(menuItems, { keys: ['name', 'description', 'category'], threshold: 0.35 }), [menuItems]);

  const filteredItems = useMemo(() => {
    let items = menuItems.filter(i => i.available !== false);
    
    if (debouncedQuery.trim()) {
      items = fuse.search(debouncedQuery).map(r => r.item);
    }

    if (quickFilter === 'Under KES 300') items = items.filter(i => i.price <= 300);
    if (quickFilter === 'Top 10%') items = items.filter(i => i.labels?.includes('Popular'));
    if (quickFilter === 'Fast Prep') items = items.filter(i => i.prepTime && parseInt(i.prepTime) <= 15);

    return items;
  }, [menuItems, debouncedQuery, fuse, quickFilter]);

  // Find the Chef's Special (First popular item)
  const chefSpecial = useMemo(() => menuItems.find(i => i.labels?.includes('Popular')), [menuItems]);

  // Group items by category for the Accordion
  const groupedItems = useMemo(() => {
    const groups: Record<string, any[]> = {};
    filteredItems.forEach(item => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredItems]);

  // ─── HANDLERS ───
  const handleQuickAdd = (item: any, e?: React.MouseEvent) => {
    e?.stopPropagation();
    
    // Open modal if it has customizations
    if (item.hasSpiceLevel || (item.addOns && item.addOns.length > 0)) {
      setSelectedItem(item);
      setSpiceLevel('Medium');
      setSelectedAddOns([]);
      setQuantity(1);
      return;
    }

    addToCart({ ...item, quantity: 1, cartId: item.id });
    
    // Haptic & Visual feedback
    if (navigator.vibrate) navigator.vibrate(50);
    setAddedItems(prev => new Set(prev).add(item.id));
    setTimeout(() => setAddedItems(prev => { const n = new Set(prev); n.delete(item.id); return n; }), 1500);
  };

  const handleModalAdd = () => {
    if (!selectedItem) return;
    const addOnTotal = selectedAddOns.reduce((sum, name) => sum + (selectedItem.addOns?.find((a: any) => a.name === name)?.price || 0), 0);
    
    addToCart({ 
      ...selectedItem, 
      price: selectedItem.price + addOnTotal, 
      basePrice: selectedItem.price, 
      quantity, 
      selectedSpice: selectedItem.hasSpiceLevel ? spiceLevel : null, 
      selectedAddOns, 
      cartId: `${selectedItem.id}-${spiceLevel}-${selectedAddOns.sort().join('-')}` 
    });

    if (navigator.vibrate) navigator.vibrate(50);
    toast.success(`${quantity}x ${selectedItem.name} added to cart`, { duration: 2000, position: 'bottom-center' });
    
    setSelectedItem(null);
    setSelectedAddOns([]);
    setSpiceLevel('Medium');
    setQuantity(1);
  };

  const openItem = useCallback((item: any) => {
    setSelectedItem(item);
    setSpiceLevel('Medium');
    setSelectedAddOns([]);
    setQuantity(1);
  }, []);

  const toggleCategory = (catId: string) => {
    setExpandedCats(prev => ({ ...prev, [catId]: !prev[catId] }));
  };

  // ─── RENDER ───
  return (
    <div className="min-h-screen bg-[#F8F6F3] dark:bg-[#0A0A0A] pb-24">
      <Toaster position="bottom-center" />

      {/* ─── STICKY HEADER ─── */}
<div className="sticky top-[72px] z-40 bg-white/95 dark:bg-[#111]/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-900 shadow-sm">        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
          
          {/* Top Row: Mode Chip & Search */}
          <div className="flex items-center gap-3 mb-3">
            {orderData && (
              <button onClick={clearOrderMode} className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-[#F8F6F3] dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full text-xs font-semibold whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-gray-900 dark:text-white">
                  {orderData.mode === 'dine-in' ? `Dine In${orderData.tableNumber ? ` · T${orderData.tableNumber}` : ''}` : 
                   orderData.mode === 'takeaway' ? `Takeaway · ${orderData.pickupTime}` : 'Delivery'}
                </span>
                <span className="text-[#FF5B22] ml-1 hover:underline">Change</span>
              </button>
            )}
            
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search Mbuzi, Chips, Platter..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{ ...inter, fontSize: '0.85rem' }}
                className="w-full pl-10 pr-10 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full focus:outline-none focus:ring-1 focus:ring-[#FF5B22] text-gray-900 dark:text-white placeholder:text-gray-400 transition-all"
              />
              {searchQuery && <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2"><X className="w-4 h-4 text-gray-400" /></button>}
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {QUICK_FILTERS.map(qf => (
              <button
                key={qf}
                onClick={() => setQuickFilter(qf)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${quickFilter === qf ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] dark:bg-white dark:text-[#1A1A1A]' : 'bg-white dark:bg-[#111] text-gray-600 border-gray-200 dark:border-gray-800 hover:border-gray-300'}`}
              >
                {qf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── MAIN CONTENT ─── */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        
               {/* Show Carousel & Hero Only on Default View */}
        {!searchQuery && quickFilter === 'All' && (
          <>
            <PromoCarousel />

          

                      {/* Horizontal Rails */}
            <HorizontalRail 
              title="Top 10% in Kiambu" 
              items={menuItems.filter(i => i.labels?.includes('Popular')).slice(0, 6)} 
              onOpen={openItem} 
              badgeText="Top 10%" 
            />
            
            <HorizontalRail 
              title="under KES 300" 
              items={menuItems.filter(i => ['beverages', 'coffee', 'bites'].includes(i.category) && i.price <= 300).slice(0, 7)} 
              onOpen={openItem} 
              badgeText="Under 300" 
            />
            
            <HorizontalRail 
              title="Quick Bites & Chips" 
              items={menuItems.filter(i => i.category === 'bites' || i.category === 'beverages').slice(0, 6)} 
              onOpen={openItem} 
              badgeText="Fast" 
            />

            {chefSpecial && <HeroCard item={chefSpecial} onOpen={openItem} />}
          </>
        )}

        {/* Results Header */}
        <div className="flex items-center justify-between mb-4 mt-6">
          <h2 style={bebas} className="text-2xl text-gray-900 dark:text-white">
            {searchQuery ? `Search Results (${filteredItems.length})` : quickFilter !== 'All' ? `${quickFilter} (${filteredItems.length})` : 'Explore Menu'}
          </h2>
        </div>

        {/* ─── FEED LAYOUT ─── */}
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-900 rounded-full flex items-center justify-center mb-4"><Search className="w-6 h-6 text-gray-300" /></div>
            <h3 style={bebas} className="text-xl text-gray-900 dark:text-white mb-2">No results found</h3>
            <p className="text-sm text-gray-500 mb-4" style={inter}>Try our famous Mbuzi Choma instead.</p>
            <button onClick={() => { setSearchQuery(''); setQuickFilter('All'); }} className="text-[#FF5B22] font-semibold text-sm hover:underline">Clear search</button>
          </div>
        ) : searchQuery || quickFilter !== 'All' ? (
          
          // Flat Grid for Search / Quick Filters
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredItems.map(item => (
              <MenuCard key={item.id} item={item} onOpen={openItem} onQuickAdd={handleQuickAdd} added={addedItems.has(item.id)} />
            ))}
          </div>

        ) : (
          
          // Accordion Layout for Default "All" View
          <div className="flex flex-col gap-6">
            {CATEGORIES.map(cat => {
              const items = groupedItems[cat.id] || [];
              if (items.length === 0) return null;
              
              const isExpanded = expandedCats[cat.id];
              const displayed = isExpanded ? items : items.slice(0, 4); // Show 4 by default
              
                            return (
                <div key={cat.id} id={`category-${cat.id}`} className="bg-transparent scroll-mt-36">
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-3 cursor-pointer" onClick={() => toggleCategory(cat.id)}>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#FF5B22]/10 flex items-center justify-center text-[#FF5B22]"><cat.icon size={16} /></div>
                      <h3 className="text-xl text-gray-900 dark:text-white font-bold" style={bebas}>{cat.label} <span className="text-sm font-sans font-normal text-gray-400 ml-1">({items.length})</span></h3>
                    </div>
                    <button className="text-xs font-semibold text-[#FF5B22] flex items-center gap-1">
                      {isExpanded ? 'Show Less' : `View All (${items.length})`} <ChevronRight size={14} className={`transition-transform ${isExpanded ? '-rotate-90' : ''}`} />
                    </button>
                  </div>
                  
                                   {/* Category Items Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5">
                    {displayed.map(item => (
                      <MenuCard key={item.id} item={item} onOpen={openItem} onQuickAdd={handleQuickAdd} added={addedItems.has(item.id)} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ─── FLOATING CART PILL (Uber Eats Standard) ─── */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-0 right-0 z-50 pointer-events-none flex justify-center px-4">
          <Link
            to="/cart"
            className="pointer-events-auto flex items-center gap-4 bg-[#1A1A1A] hover:bg-black text-white px-5 py-3 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all transform hover:scale-105"
          >
            <div className="flex items-center justify-center bg-[#FF5B22] w-6 h-6 rounded-full text-xs font-bold">{cartCount}</div>
            <span className="font-semibold text-sm" style={inter}>View Cart</span>
            <span className="w-px h-5 bg-white/20"></span>
            <span className="font-bold" style={bebas}>KES {cartTotal.toLocaleString()}</span>
          </Link>
        </div>
      )}

      {/* ─── BACK TO TOP BUTTON ─── */}
      {showScrollTop && cartCount === 0 && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-white dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-700 rounded-full flex items-center justify-center text-gray-900 dark:text-white hover:bg-gray-50 transition-all"
        >
          <ArrowUp size={20} />
        </button>
      )}

      {/* ─── ITEM MODAL (BOTTOM SHEET) ─── */}
      {selectedItem && (
        <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center" onClick={() => setSelectedItem(null)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" />
          <div
            className="relative bg-white dark:bg-[#111] w-full md:max-w-lg md:rounded-2xl rounded-t-2xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto transform transition-transform animate-slide-up"
            onClick={e => e.stopPropagation()}
          >
            <button onClick={() => setSelectedItem(null)} className="absolute top-4 right-4 z-10 p-2 bg-white/90 dark:bg-black/90 rounded-full shadow-sm"><X className="w-5 h-5 text-gray-900 dark:text-white" /></button>
            
            <div className="aspect-[16/9] bg-gray-100 dark:bg-gray-900 overflow-hidden">
              <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
            </div>

            <div className="p-6">
              <h2 style={{ ...bebas, fontSize: '2.5rem', lineHeight: 1, color: CHARCOAL, marginBottom: 8 }} className="dark:text-white">{selectedItem.name}</h2>
              <p style={{ ...inter, fontSize: '0.875rem', color: '#666', lineHeight: 1.65, marginBottom: 24 }} className="dark:text-gray-400">{selectedItem.description}</p>
              
              {/* Dietary Tags */}
              {selectedItem.dietary && selectedItem.dietary.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedItem.dietary.map((d: string) => (
                    <span key={d} className="px-2 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-md border border-green-200">{d}</span>
                  ))}
                </div>
              )}

              {/* Spice Level */}
              {selectedItem.hasSpiceLevel && (
                <div className="mb-6">
                  <p style={{ ...inter, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888', marginBottom: 10 }}>Spice Level</p>
                  <div className="flex flex-wrap gap-2">
                    {['Mild', 'Medium', 'Hot', 'Extra Hot'].map(level => (
                      <button key={level} onClick={() => setSpiceLevel(level as any)} style={{ ...inter, padding: '8px 16px', fontSize: '0.78rem', fontWeight: 600, border: `1.5px solid ${spiceLevel === level ? ORANGE : '#e5e5e5'}`, backgroundColor: spiceLevel === level ? ORANGE : 'transparent', color: spiceLevel === level ? '#fff' : '#555', cursor: 'pointer', borderRadius: '8px' }} className="dark:border-gray-800 dark:text-gray-400">{level}</button>
                    ))}
                  </div>
                </div>
              )}

              {/* Add-ons */}
              {selectedItem.addOns && selectedItem.addOns.length > 0 && (
                <div className="mb-6">
                   <p style={{ ...inter, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888', marginBottom: 10 }}>Complete your meal</p>
                   <div className="flex flex-col gap-2">
                     {selectedItem.addOns.map((addon: any) => (
                       <label key={addon.name} style={{ ...inter, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', fontSize: '0.85rem', border: `1px solid ${selectedAddOns.includes(addon.name) ? ORANGE : '#e5e5e5'}`, backgroundColor: selectedAddOns.includes(addon.name) ? '#FFF8F5' : 'transparent', cursor: 'pointer', borderRadius: '8px' }} className="dark:border-gray-800 dark:bg-transparent">
                         <span className="flex items-center gap-3"><input type="checkbox" checked={selectedAddOns.includes(addon.name)} onChange={() => setSelectedAddOns(prev => prev.includes(addon.name) ? prev.filter(x => x !== addon.name) : [...prev, addon.name])} style={{ accentColor: ORANGE, width: '16px', height: '16px' }} /><span style={{ color: '#333', fontWeight: 500 }} className="dark:text-gray-300">{addon.name}</span></span>
                         <span style={{ ...bebas, fontSize: '1rem', color: addon.price === 0 ? '#22c55e' : CHARCOAL }} className="dark:text-white">{addon.price === 0 ? 'FREE' : `+KES ${addon.price}`}</span>
                       </label>
                     ))}
                   </div>
                </div>
              )}

              {/* Nutrition Accordion */}
              {selectedItem.nutrition && selectedItem.nutrition.calories > 0 && (
                <details className="mb-6 group">
                  <summary className="text-xs font-semibold text-gray-500 cursor-pointer flex items-center gap-1 list-none">
                    <Info size={14} /> View Nutrition Info
                  </summary>
                  <div className="grid grid-cols-4 gap-4 mt-3 bg-gray-50 dark:bg-gray-900 p-3 rounded-lg">
                    {[
                      { label: 'Calories', value: selectedItem.nutrition.calories },
                      { label: 'Protein',  value: selectedItem.nutrition.protein + 'g' },
                      { label: 'Carbs',    value: selectedItem.nutrition.carbs + 'g' },
                      { label: 'Fats',     value: selectedItem.nutrition.fats + 'g' },
                    ].map(n => (
                      <div key={n.label} className="text-center">
                        <p style={{ ...bebas, fontSize: '1.1rem', color: CHARCOAL }} className="dark:text-white">{n.value}</p>
                        <p style={{ ...inter, fontSize: '0.65rem', color: '#aaa' }}>{n.label}</p>
                      </div>
                    ))}
                  </div>
                </details>
              )}

              {/* Quantity & Add Button */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-900 rounded-lg p-1">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ ...bebas, width: 36, height: 36, border: 'none', backgroundColor: 'white', cursor: 'pointer', fontSize: '1.2rem', borderRadius: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }} className="dark:bg-gray-800 dark:text-white">−</button>
                  <span style={{ ...inter, fontSize: '1rem', fontWeight: 600, color: CHARCOAL, width: '20px', textAlign: 'center' }} className="dark:text-white">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} style={{ ...bebas, width: 36, height: 36, border: 'none', backgroundColor: 'white', cursor: 'pointer', fontSize: '1.2rem', borderRadius: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }} className="dark:bg-gray-800 dark:text-white">+</button>
                </div>
                <button onClick={handleModalAdd} style={{ ...inter, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '16px 24px', backgroundColor: ORANGE, color: '#fff', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.05em', border: 'none', cursor: 'pointer', borderRadius: '12px', flex: 1, marginLeft: '16px', justifyContent: 'space-between' }}>
                  <span>Add to Cart</span>
                  <span>KES {((selectedItem.price + selectedAddOns.reduce((sum: number, name: string) => { const addon = selectedItem.addOns?.find((a: any) => a.name === name); return sum + (addon?.price || 0); }, 0)) * quantity).toLocaleString()}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Styles */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes slide-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .animate-slide-up { animation: slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
}