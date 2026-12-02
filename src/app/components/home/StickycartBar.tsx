import { Link } from 'react-router';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../../context/CartContext';

const ORANGE = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

export function StickyCartBar() {
  const { cart, total, count } = useCart();

  if (count === 0) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 sm:hidden"
      style={{
        backgroundColor: CHARCOAL,
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: '10px 14px',
        paddingBottom: 'max(10px, env(safe-area-inset-bottom))',
      }}
    >
      <Link
        to="/cart"
        style={{
          ...inter,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '12px 16px',
          backgroundColor: ORANGE,
          color: '#fff',
          fontWeight: 700,
          fontSize: '0.82rem',
          textDecoration: 'none',
          borderRadius: 8,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShoppingBag size={16} />
          View Cart ({count} {count === 1 ? 'item' : 'items'})
        </span>
        <span>KES {total.toLocaleString()}</span>
      </Link>
    </div>
  );
}