import { useState, useEffect } from 'react';
import {
  Plus, Search, Grid, List, X, Clock, Flame, ChevronRight, Check,
  Truck, UtensilsCrossed, ShoppingBag, Send, Info, ChevronDown, ChevronUp,
} from 'lucide-react';
import { getMenuItems } from '../../utils/storage';
import { useCart } from '../../context/CartContext';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';

const ORANGE   = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

const DELIVERY_ZONES = [
  { zone: '0 – 2 km',   fee: 'FREE',     note: 'Kiambu CBD area' },
  { zone: '2 – 5 km',   fee: 'KES 50',   note: '' },
  { zone: '5 – 10 km',  fee: 'KES 100',  note: '' },
  { zone: '10 – 15 km', fee: 'KES 150',  note: '' },
  { zone: '15 – 20 km', fee: 'KES 200',  note: '' },
];

const CATEGORIES = [
  { id: 'all',       label: 'All Items',     icon: UtensilsCrossed },
  { id: 'breakfast', label: 'Breakfast',     icon: Clock           },
  { id: 'beverages', label: 'Beverages',     icon: Flame           },
  { id: 'plains',    label: 'Plain Dishes',  icon: UtensilsCrossed },
  { id: 'beef',      label: 'Beef',          icon: Flame           },
  { id: 'goat',      label: 'Goat (Mbuzi)',  icon: Flame           },
  { id: 'pork',      label: 'Pork',          icon: Flame           },
  { id: 'chicken',   label: 'Chicken',       icon: Flame           },
  { id: 'fish',      label: 'Fish',          icon: Flame           },
  { id: 'combos',    label: 'Combos',        icon: ShoppingBag     },
  { id: 'platters',  label: 'Platters',      icon: UtensilsCrossed },
];

const ORDER_TYPES = [
  { id: 'dine-in',   label: 'Dine In',   icon: UtensilsCrossed },
  { id: 'takeaway',  label: 'Takeaway',  icon: ShoppingBag     },
  { id: 'delivery',  label: 'Delivery',  icon: Truck           },
  { id: 'messenger', label: 'Messenger', icon: Send            },
];

export function Menu() {
  const [menuItems, setMenuItems] = useState(getMenuItems());
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
 const [selectedItem, setSelectedItem] = useState<any>(null);
const [spiceLevel, setSpiceLevel] = useState<'Mild' | 'Medium' | 'Hot' | 'Extra Hot'>('Medium');
const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
const [quantity, setQuantity] = useState(1);
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set());
  const [orderType, setOrderType] = useState('dine-in');
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const handleStorageChange = () => setMenuItems(getMenuItems());
    window.addEventListener('storage', handleStorageChange);
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const filteredItems = menuItems.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    return matchesSearch && matchesCategory && item.available !== false;
  });

  const handleAddToCart = (item: any, e?: React.MouseEvent) => {
  e?.stopPropagation();

  // Calculate total with add-ons
  const addOnTotal = selectedAddOns.reduce((sum, name) => {
    const addon = item.addOns?.find((a: any) => a.name === name);
    return sum + (addon?.price || 0);
  }, 0);

  const finalUnitPrice = item.price + addOnTotal;

  const customizedItem = {
    ...item,
    price: finalUnitPrice,
    basePrice: item.price,
    quantity: quantity,
    selectedSpice: item.hasSpiceLevel ? spiceLevel : null,
    selectedAddOns: selectedAddOns,
    cartId: `${item.id}-${spiceLevel}-${selectedAddOns.sort().join('-')}`, // unique per customization
  };

  addToCart(customizedItem);

  // Reset modal state
  setSelectedItem(null);
  setSelectedAddOns([]);
  setSpiceLevel('Medium');
  setQuantity(1);

  toast.success(`${quantity}x ${item.name} added to cart`, { duration: 2000, position: 'bottom-center' });
};

// Reset state when opening a new item
const openItem = (item: any) => {
  setSelectedItem(item);
  setSpiceLevel('Medium');
  setSelectedAddOns([]);
  setQuantity(1);
};

  const categoryLabel = CATEGORIES.find(c => c.id === activeCategory)?.label ?? 'All Items';

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0A0A]">
      <Toaster position="bottom-center" />

      {/* ─── Page Header ─── */}
      <div className="bg-white dark:bg-[#0A0A0A] border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-10 pb-6">
          <p style={{ ...inter, fontSize: '0.6rem', letterSpacing: '0.5em', textTransform: 'uppercase', color: ORANGE, marginBottom: 10 }}>
            Dallas Grill and Butchery
          </p>
          <h1 style={{ ...bebas, fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 0.9, color: CHARCOAL }} className="dark:text-white mb-1">
            THE MENU
          </h1>
          <p style={{ ...inter, fontSize: '0.85rem', color: '#888' }}>
            {filteredItems.length} items — Freshly Prepared Every Time
          </p>
        </div>
      </div>

      {/* ─── Order Type Selector ─── */}
      <div className="bg-white dark:bg-[#0A0A0A] border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <p style={{ ...inter, fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#aaa', marginBottom: 10 }}>
            Order Type
          </p>
          <div className="flex flex-wrap gap-2">
            {ORDER_TYPES.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => {
                  setOrderType(id);
                  if (id === 'delivery') setDeliveryOpen(true);
                }}
                style={{
                  ...inter,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 18px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  border: `1.5px solid ${orderType === id ? ORANGE : '#e5e5e5'}`,
                  backgroundColor: orderType === id ? ORANGE : 'transparent',
                  color: orderType === id ? '#fff' : '#555',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  borderRadius: 0,
                }}
                className="dark:border-gray-800 dark:text-gray-400"
              >
                <Icon size={13} />
                {label}
              </button>
            ))}
          </div>

          {/* Delivery info banner */}
          {orderType === 'delivery' && (
            <div style={{ marginTop: 12 }}>
              <button
                onClick={() => setDeliveryOpen(!deliveryOpen)}
                style={{
                  ...inter,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.75rem',
                  color: ORANGE,
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                <Info size={13} />
                Delivery Zones &amp; Fees
                {deliveryOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>

              {deliveryOpen && (
                <div className="mt-3 p-4 bg-[#FFF8F5] dark:bg-[#1A1A1A] border border-[#FFD8C8] dark:border-orange-900 rounded-lg max-w-md">
                  <p style={{ ...inter, fontSize: '0.7rem', color: ORANGE, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 10 }}>
                    Delivery Zones
                  </p>
                  {DELIVERY_ZONES.map(z => (
                    <div key={z.zone} className="flex justify-between items-center py-1.5 border-b border-orange-100 dark:border-gray-800 last:border-0">
                      <span style={{ ...inter, fontSize: '0.8rem', color: '#555' }} className="dark:text-gray-400">{z.zone}</span>
                      <span style={{ ...bebas, fontSize: '1rem', color: z.fee === 'FREE' ? '#22c55e' : CHARCOAL }} className="dark:text-white">
                        {z.fee}
                      </span>
                    </div>
                  ))}
                  <p style={{ ...inter, fontSize: '0.7rem', color: '#22c55e', marginTop: 10, fontWeight: 600 }}>
                    Orders over KES 2,000 — FREE delivery anywhere
                  </p>
                </div>
              )}
            </div>
          )}

          {orderType === 'messenger' && (
            <div style={{ ...inter, fontSize: '0.78rem', color: '#555', marginTop: 10 }} className="dark:text-gray-400">
              Order via Facebook Messenger:
              <a
                href="https://www.facebook.com/DallasGrillKiambu"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: ORANGE, marginLeft: 6, textDecoration: 'none', fontWeight: 600 }}
              >
                Dallas Grill Kiambu
              </a>
            </div>
          )}

          {orderType === 'takeaway' && (
            <p style={{ ...inter, fontSize: '0.78rem', color: '#555', marginTop: 10 }} className="dark:text-gray-400">
              Add items to your order, then complete checkout. Your order will be ready for pickup at Kiambu CBD.
            </p>
          )}
        </div>
      </div>

      {/* ─── Sticky Controls ─── */}
      <div className="sticky top-[73px] z-40 bg-white/90 dark:bg-[#0A0A0A]/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
          <div className="flex gap-3 items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search the menu..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{ ...inter, fontSize: '0.82rem' }}
                className="w-full pl-8 pr-8 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:ring-1 text-gray-900 dark:text-white placeholder:text-gray-400"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>

            {/* View toggle */}
            <div className="flex items-center gap-0.5 p-1 bg-gray-100 dark:bg-gray-900 rounded-lg">
              {(['grid', 'list'] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`p-1.5 rounded-md transition-all ${
                    viewMode === mode
                      ? 'bg-white dark:bg-gray-800 shadow-sm text-gray-900 dark:text-white'
                      : 'text-gray-400 hover:text-gray-700 dark:hover:text-white'
                  }`}
                >
                  {mode === 'grid' ? <Grid className="w-3.5 h-3.5" /> : <List className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Category tabs */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide mt-3 pb-1">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  ...bebas,
                  fontSize: '0.85rem',
                  letterSpacing: '0.08em',
                  padding: '6px 14px',
                  whiteSpace: 'nowrap',
                  backgroundColor: activeCategory === cat.id ? ORANGE : 'transparent',
                  color: activeCategory === cat.id ? '#fff' : '#888',
                  border: `1.5px solid ${activeCategory === cat.id ? ORANGE : '#e5e5e5'}`,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                className="dark:border-gray-800 dark:text-gray-500"
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Items ─── */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-900 rounded-full flex items-center justify-center mb-3">
              <Search className="w-5 h-5 text-gray-300" />
            </div>
            <h3 style={{ ...bebas, fontSize: '1.5rem', color: CHARCOAL }} className="dark:text-white mb-1">No items found</h3>
            <p style={{ ...inter, fontSize: '0.85rem', color: '#aaa' }}>Try a different search or category</p>
          </div>
        ) : (
          <>
            {/* Section label */}
            <div className="flex items-center justify-between mb-6">
              <h2 style={{ ...bebas, fontSize: '1.8rem', color: CHARCOAL, letterSpacing: '0.05em' }} className="dark:text-white">
                {categoryLabel}
              </h2>
              <p style={{ ...inter, fontSize: '0.75rem', color: '#aaa' }}>
                {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
              </p>
            </div>

            <div className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
                : 'space-y-2'
            }>
              {filteredItems.map(item => (
                <div
                  key={item.id}
                  className={`group bg-white dark:bg-[#111] border border-gray-100 dark:border-gray-900 hover:border-gray-300 dark:hover:border-gray-700 transition-all cursor-pointer ${
                    viewMode === 'grid' ? 'rounded-none overflow-hidden' : 'flex gap-4 p-3 rounded-none'
                  }`}
                  onClick={() => openItem(item)}
                  style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
                >
                  {/* Image */}
                  <div className={`relative overflow-hidden bg-gray-50 dark:bg-gray-900 ${
                    viewMode === 'grid' ? 'aspect-[4/3]' : 'w-24 h-24 flex-shrink-0 rounded-sm'
                  }`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.labels?.includes('Popular') && (
                      <div className="absolute top-2 left-2">
                        <span
                          style={{ ...bebas, fontSize: '0.7rem', letterSpacing: '0.08em', padding: '2px 7px', backgroundColor: ORANGE, color: '#fff' }}
                        >
                          Popular
                        </span>
                      </div>
                    )}
                    {item.labels?.includes('New') && (
                      <div className="absolute top-2 right-2">
                        <span
                          style={{ ...bebas, fontSize: '0.7rem', letterSpacing: '0.08em', padding: '2px 7px', backgroundColor: '#22c55e', color: '#fff' }}
                        >
                          New
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className={viewMode === 'grid' ? 'p-4' : 'flex-1 flex flex-col justify-center'}>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3
                        style={{ ...inter, fontWeight: 600, fontSize: '0.875rem', color: CHARCOAL, lineHeight: 1.3 }}
                        className="dark:text-white line-clamp-2"
                      >
                        {item.name}
                      </h3>
                    </div>
                    <p style={{ ...inter, fontSize: '0.75rem', color: '#888', lineHeight: 1.5 }} className="line-clamp-2 mb-3">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span style={{ ...bebas, fontSize: '1.3rem', color: CHARCOAL, letterSpacing: '0.03em' }} className="dark:text-white">
                        KES {item.price.toLocaleString()}
                      </span>
                      <button
                        onClick={e => {
  e.stopPropagation();
  if (item.hasSpiceLevel || (item.addOns && item.addOns.length > 0)) {
    openItem(item);
  } else {
    // Simple item, add directly
    addToCart({ ...item, quantity: 1, cartId: item.id });
    toast.success(`${item.name} added to cart`, { duration: 2000, position: 'bottom-center' });
  }
}}
                        style={{
                          ...inter,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          padding: '6px 14px',
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          backgroundColor: addedItems.has(item.id) ? '#22c55e' : CHARCOAL,
                          color: '#fff',
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'background-color 0.2s',
                        }}
                        className="dark:bg-white dark:text-[#1A1A1A]"
                      >
                        {addedItems.has(item.id) ? (
                          <><Check className="w-3 h-3" /> Added</>
                        ) : (
                          <><Plus className="w-3 h-3" /> Add</>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* ─── Item Detail Modal ─── */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center" onClick={() => setSelectedItem(null)}>
          <div className="absolute inset-0 bg-black/50" />
          <div
            className="relative bg-white dark:bg-[#111] w-full md:max-w-lg md:rounded-none rounded-t-xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 p-1.5 bg-white/90 dark:bg-black/90 rounded-full"
            >
              <X className="w-4 h-4 text-gray-900 dark:text-white" />
            </button>

            {/* Image */}
            <div className="aspect-[16/9] bg-gray-100 dark:bg-gray-900 overflow-hidden">
              <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
            </div>

            <div className="p-6">
              {/* Labels */}
              {selectedItem.labels?.length > 0 && (
                <div className="flex gap-2 mb-3">
                  {selectedItem.labels.slice(0, 3).map((l: string) => (
                    <span key={l} style={{ ...bebas, fontSize: '0.7rem', letterSpacing: '0.08em', padding: '2px 8px', backgroundColor: l === 'Popular' ? ORANGE : l === 'New' ? '#22c55e' : '#f1f1f1', color: (l === 'Popular' || l === 'New') ? '#fff' : '#555' }}>
                      {l}
                    </span>
                  ))}
                </div>
              )}

              <h2 style={{ ...bebas, fontSize: '2rem', lineHeight: 1, color: CHARCOAL, marginBottom: 8 }} className="dark:text-white">
                {selectedItem.name}
              </h2>
              <p style={{ ...inter, fontSize: '0.875rem', color: '#666', lineHeight: 1.65, marginBottom: 20 }} className="dark:text-gray-400">
                {selectedItem.description}
              </p>


{/* Spice Level */}
{selectedItem.hasSpiceLevel && (
  <div className="mb-5">
    <p style={{ ...inter, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888', marginBottom: 8 }}>
      Spice Level
    </p>
    <div className="flex flex-wrap gap-2">
      {(['Mild', 'Medium', 'Hot', 'Extra Hot'] as const).map(level => (
        <button
          key={level}
          onClick={() => setSpiceLevel(level)}
          style={{
            ...inter,
            padding: '8px 16px',
            fontSize: '0.78rem',
            fontWeight: 600,
            border: `1.5px solid ${spiceLevel === level ? ORANGE : '#e5e5e5'}`,
            backgroundColor: spiceLevel === level ? ORANGE : 'transparent',
            color: spiceLevel === level ? '#fff' : '#555',
            cursor: 'pointer',
            borderRadius: 0,
            transition: 'all 0.15s',
          }}
        >
          {level}
        </button>
      ))}
    </div>
  </div>
)}

{/* Add-ons */}
{selectedItem.addOns && selectedItem.addOns.length > 0 && (
  <div className="mb-5">
    <p style={{ ...inter, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888', marginBottom: 8 }}>
      Add to your order
    </p>
    <div className="flex flex-col gap-2">
      {selectedItem.addOns.map((addon: any) => (
        <label
          key={addon.name}
          style={{
            ...inter,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 14px',
            fontSize: '0.85rem',
            border: `1px solid ${selectedAddOns.includes(addon.name) ? ORANGE : '#e5e5e5'}`,
            backgroundColor: selectedAddOns.includes(addon.name) ? '#FFF8F5' : 'transparent',
            cursor: 'pointer',
            transition: 'all 0.15s',
          }}
          className="dark:bg-transparent dark:border-gray-800"
        >
          <span className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={selectedAddOns.includes(addon.name)}
              onChange={() => {
                setSelectedAddOns(prev =>
                  prev.includes(addon.name)
                    ? prev.filter(x => x !== addon.name)
                    : [...prev, addon.name]
                );
              }}
              style={{ accentColor: ORANGE }}
            />
            <span style={{ color: '#333' }} className="dark:text-gray-300">{addon.name}</span>
          </span>
          <span style={{ ...bebas, fontSize: '0.95rem', color: addon.price === 0 ? '#22c55e' : CHARCOAL }} className="dark:text-white">
            {addon.price === 0 ? 'FREE' : `+KES ${addon.price}`}
          </span>
        </label>
      ))}
    </div>
  </div>
)}

{/* Quantity Selector */}
<div className="mb-5">
  <p style={{ ...inter, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#888', marginBottom: 8 }}>
    Quantity
  </p>
  <div className="flex items-center gap-4">
    <button
      onClick={() => setQuantity(Math.max(1, quantity - 1))}
      style={{ ...bebas, width: 36, height: 36, border: '1px solid #e5e5e5', backgroundColor: 'transparent', cursor: 'pointer', fontSize: '1.2rem' }}
      className="dark:border-gray-800 dark:text-white"
    >
      −
    </button>
    <span style={{ ...bebas, fontSize: '1.2rem', color: CHARCOAL }} className="dark:text-white">{quantity}</span>
    <button
      onClick={() => setQuantity(quantity + 1)}
      style={{ ...bebas, width: 36, height: 36, border: '1px solid #e5e5e5', backgroundColor: 'transparent', cursor: 'pointer', fontSize: '1.2rem' }}
      className="dark:border-gray-800 dark:text-white"
    >
      +
    </button>
  </div>
</div>


              {/* Prep time */}
              {selectedItem.prepTime && (
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span style={{ ...inter, fontSize: '0.8rem', color: '#888' }}>{selectedItem.prepTime}</span>
                </div>
              )}

              {/* Nutrition */}
              {selectedItem.nutrition && selectedItem.nutrition.calories > 0 && (
                <div className="bg-gray-50 dark:bg-gray-900 p-4 mb-4">
                  <p style={{ ...inter, fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#aaa', marginBottom: 12 }}>
                    Nutritional Info
                  </p>
                  <div className="grid grid-cols-4 gap-4">
                    {[
                      { label: 'Calories', value: selectedItem.nutrition.calories, unit: '' },
                      { label: 'Protein',  value: selectedItem.nutrition.protein,  unit: 'g' },
                      { label: 'Carbs',    value: selectedItem.nutrition.carbs,    unit: 'g' },
                      { label: 'Fats',     value: selectedItem.nutrition.fats,     unit: 'g' },
                    ].map(n => (
                      <div key={n.label} className="text-center">
                        <p style={{ ...bebas, fontSize: '1.2rem', color: CHARCOAL }} className="dark:text-white">{n.value}{n.unit}</p>
                        <p style={{ ...inter, fontSize: '0.65rem', color: '#aaa' }}>{n.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Price + CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                <div>
                  <p style={{ ...inter, fontSize: '0.65rem', color: '#aaa', marginBottom: 2, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Price</p>
                  <p style={{ ...bebas, fontSize: '2rem', color: CHARCOAL }} className="dark:text-white">
  KES {(
    (selectedItem.price + selectedAddOns.reduce((sum: number, name: string) => {
      const addon = selectedItem.addOns?.find((a: any) => a.name === name);
      return sum + (addon?.price || 0);
    }, 0)) * quantity
  ).toLocaleString()}
</p>
                </div>
                <button
                  onClick={e => handleAddToCart(selectedItem, e)}
                  style={{
                    ...inter,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '14px 28px',
                    backgroundColor: ORANGE,
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.78rem',
                    letterSpacing: '0.1em',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {`Add ${quantity} to Cart`}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}