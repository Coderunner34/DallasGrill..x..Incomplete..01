import { Plus, Check } from 'lucide-react';
import { MenuItem } from '../../../utils/storage';
import { formatKES } from './format';

const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };
const ORANGE = '#FF5B22';

type Tokens = {
  surface: string;
  surfaceAlt: string;
  card: string;
  border: string;
  text: string;
  textMuted: string;
  textFaint: string;
};

/** Map a menu item to 2–3 contextual add-ons. Keep it small and honest. */
function getUpsells(item: MenuItem): { label: string; price: number }[] {
  const cat = item.category;
  const isGrill = ['beef', 'goat', 'chicken', 'fish'].includes(cat);
  const isPlatter = cat === 'platters';
  const isBites = cat === 'bites' || cat === 'sweets';

  if (isPlatter) {
    return [
      { label: 'Extra plates', price: 0 },
      { label: 'Soft drink', price: 150 },
      { label: 'Kachumbari', price: 100 },
    ];
  }
  if (isGrill) {
    return [
      { label: 'Kachumbari', price: 100 },
      { label: 'Chapati (1)', price: 50 },
      { label: 'Ugali', price: 80 },
    ];
  }
  if (isBites) {
    return [
      { label: 'Extra sauce', price: 50 },
      { label: 'Soft drink', price: 150 },
    ];
  }
  return [
    { label: 'Soft drink', price: 150 },
    { label: 'Bottled water', price: 80 },
  ];
}

export function UpsellChips({
  item,
  selected,
  onToggle,
  darkMode,
  T,
}: {
  item: MenuItem;
  selected: string[];
  onToggle: (label: string) => void;
  darkMode: boolean;
  T: Tokens;
}) {
  const upsells = getUpsells(item);
  if (upsells.length === 0) return null;

  return (
    <div className="mb-5">
      <p
        className="text-xs font-semibold uppercase tracking-wider mb-2"
        style={{ ...inter, color: darkMode ? 'rgba(255,255,255,0.55)' : '#666' }}
      >
        Add to your order
      </p>
      <div className="flex flex-wrap gap-2">
        {upsells.map((u) => {
          const active = selected.includes(u.label);
          return (
            <button
              key={u.label}
              type="button"
              onClick={() => onToggle(u.label)}
              aria-pressed={active}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5B22]/40"
              style={{
                ...inter,
                borderColor: active ? ORANGE : (darkMode ? 'rgba(255,255,255,0.15)' : '#E5E5E5'),
                backgroundColor: active ? `${ORANGE}12` : 'transparent',
                color: active ? ORANGE : (darkMode ? 'rgba(255,255,255,0.75)' : '#555'),
              }}
            >
              {active ? <Check size={12} /> : <Plus size={12} />}
              {u.label}
              {u.price > 0 && (
                <span style={{ color: darkMode ? 'rgba(255,255,255,0.45)' : '#999' }}>
                  · KES {u.price}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}