import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, ArrowRight } from 'lucide-react';
import { MenuItem } from '../../../utils/storage';

const ORANGE = '#FF5B22';
const formatKES = (amount: number) =>
  new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(amount);

type Tokens = {
  surface: string;
  surfaceAlt: string;
  card: string;
  border: string;
  text: string;
  textMuted: string;
  textFaint: string;
};

const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

const LAST_ORDER_KEY = 'dg_last_order_v1';

export function ReorderStrip({
  menuItems,
  onReorder,
  T,
}: {
  menuItems: MenuItem[];
  onReorder: (item: MenuItem) => void;
  T: Tokens;
}) {
  const [lastOrderId, setLastOrderId] = useState<string | null>(() => {
    try { return localStorage.getItem(LAST_ORDER_KEY); } catch { return null; }
  });

  const lastItem = useMemo(
    () => menuItems.find((i) => i.id === lastOrderId && i.available !== false) ?? null,
    [menuItems, lastOrderId]
  );

  // If the last item was removed from the menu, drop the strip
  useEffect(() => {
    if (lastOrderId && !lastItem) {
      try { localStorage.removeItem(LAST_ORDER_KEY); } catch {}
      setLastOrderId(null);
    }
  }, [lastOrderId, lastItem]);

  if (!lastItem) return null;

  return (
    <section style={{ backgroundColor: T.surface, padding: '0 1.25rem' }}>
      <div
        className="max-w-7xl mx-auto flex items-center gap-3 sm:gap-4 rounded-xl border px-3 sm:px-4 py-3"
        style={{ backgroundColor: T.card, borderColor: T.border }}
      >
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
          <img src={lastItem.image} alt={lastItem.name} className="w-full h-full object-cover" loading="lazy" />
        </div>

        <div className="flex-1 min-w-0">
          <p style={{ ...inter, fontSize: '0.58rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: ORANGE, marginBottom: 2 }}>
            Order your usual
          </p>
          <p style={{ ...inter, fontSize: '0.85rem', fontWeight: 600, color: T.text }} className="truncate">
            {lastItem.name} · {formatKES(lastItem.price)}
          </p>
        </div>

        <button
          onClick={() => onReorder(lastItem)}
          className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg font-semibold text-xs whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5B22]/40"
          style={{ ...inter, backgroundColor: ORANGE, color: '#fff' }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#E04E1B'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = ORANGE; }}
          aria-label={`Reorder ${lastItem.name}`}
        >
          <RotateCcw size={12} />
          Reorder
          <ArrowRight size={12} className="hidden sm:inline" />
        </button>
      </div>
    </section>
  );
}

/** Called from OrderModal's handleOrder — remember the last item ordered. */
export function rememberLastOrder(item: MenuItem) {
  try { localStorage.setItem(LAST_ORDER_KEY, item.id); } catch {}
}