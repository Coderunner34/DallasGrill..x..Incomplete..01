import { useCart } from '../../context/CartContext';
import { useOrderMode } from '../../context/OrderModeContext';
import { Trash2, Plus, Minus, ShoppingBag, ChevronLeft, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router';

const ORANGE = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };

export function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart();
  const { orderData } = useOrderMode();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-[#F8F6F3] dark:bg-[#0A0A0A]">
        <ShoppingBag className="w-20 h-20 text-gray-300 dark:text-gray-800 mb-6" />
        <h2 style={{ ...bebas, fontSize: '2.5rem', color: CHARCOAL }} className="dark:text-white mb-2">
          YOUR CART IS EMPTY
        </h2>
        <p style={{ ...inter, fontSize: '0.9rem', color: '#888', marginBottom: 32 }}>
          Looks like you haven't added anything yet.
        </p>
        <Link
          to="/menu"
          style={{ ...inter, backgroundColor: ORANGE, color: '#fff', fontWeight: 600, fontSize: '0.85rem', padding: '14px 32px', borderRadius: '12px', textDecoration: 'none' }}
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F3] dark:bg-[#0A0A0A] py-8 px-4 pb-32">
      <div className="max-w-4xl mx-auto">
        
        <button onClick={() => navigate('/menu')} className="flex items-center gap-1 text-sm font-semibold text-gray-500 hover:text-black dark:hover:text-white mb-6 transition-colors">
          <ChevronLeft size={16} /> Add more items
        </button>

        <div className="flex items-center justify-between mb-8">
          <h1 style={{ ...bebas, fontSize: 'clamp(2.5rem, 6vw, 3.5rem)', color: CHARCOAL }} className="dark:text-white">
            YOUR CART
          </h1>
          {orderData && (
             <div className="hidden sm:flex items-center gap-2 bg-white dark:bg-[#111] px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-800 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-gray-900 dark:text-white">
                  {orderData.mode === 'dine-in' ? `Dine In${orderData.tableNumber ? ` · Table ${orderData.tableNumber}` : ''}` : 
                   orderData.mode === 'takeaway' ? `Takeaway` : 'Delivery'}
                </span>
             </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.cartId || item.id} className="flex gap-4 bg-white dark:bg-[#111] rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-900">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl flex-shrink-0"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80'; }}
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 style={{ ...inter, fontWeight: 600, fontSize: '0.95rem', color: CHARCOAL }} className="dark:text-white line-clamp-1">
                        {item.name}
                      </h3>
                      <button onClick={() => removeFromCart(item.cartId || item.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    
                    {/* Customizations */}
                    {item.selectedSpice && (
                      <p style={{ ...inter, fontSize: '0.72rem', color: ORANGE, marginTop: 2 }}>Spice: {item.selectedSpice}</p>
                    )}
                    {item.selectedAddOns && item.selectedAddOns.length > 0 && (
                      <p style={{ ...inter, fontSize: '0.72rem', color: '#888', marginTop: 2 }}>+ {item.selectedAddOns.join(', ')}</p>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-900 rounded-lg p-1 border border-gray-100 dark:border-gray-800">
                      <button onClick={() => updateQuantity(item.cartId || item.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center bg-white dark:bg-gray-800 rounded-md shadow-sm text-gray-600 dark:text-gray-300">
                        <Minus size={12} />
                      </button>
                      <span style={{ ...inter, fontSize: '0.85rem', fontWeight: 600, color: CHARCOAL, width: '16px', textAlign: 'center' }} className="dark:text-white">
                        {item.quantity}
                      </span>
                      <button onClick={() => updateQuantity(item.cartId || item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center bg-white dark:bg-gray-800 rounded-md shadow-sm text-gray-600 dark:text-gray-300">
                        <Plus size={12} />
                      </button>
                    </div>
                    <p style={{ ...bebas, fontSize: '1.2rem', color: CHARCOAL }} className="dark:text-white">
                      KES {(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-[#111] rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-900 sticky top-24">
              <h2 style={{ ...bebas, fontSize: '1.4rem', color: CHARCOAL, letterSpacing: '0.04em', marginBottom: 16 }} className="dark:text-white">
                SUMMARY
              </h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span style={{ ...inter, fontSize: '0.85rem', color: '#888' }}>Subtotal</span>
                  <span style={{ ...inter, fontSize: '0.85rem', color: '#888' }}>KES {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ ...inter, fontSize: '0.85rem', color: '#888' }}>Delivery</span>
                  <span style={{ ...inter, fontSize: '0.85rem', color: '#888' }}>Calculated at next step</span>
                </div>
                <div className="flex justify-between items-end pt-3 border-t border-gray-100 dark:border-gray-800">
                  <span style={{ ...bebas, fontSize: '1.2rem', color: CHARCOAL, letterSpacing: '0.04em' }} className="dark:text-white">TOTAL</span>
                  <span style={{ ...bebas, fontSize: '1.8rem', color: ORANGE }}>KES {total.toLocaleString()}</span>
                </div>
              </div>

              <Link 
                to="/checkout"
                style={{ ...inter, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '16px', backgroundColor: CHARCOAL, color: '#fff', fontWeight: 600, fontSize: '0.85rem', borderRadius: '12px', textDecoration: 'none' }}
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}