import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router';
import { Phone, MessageCircle, Check, UtensilsCrossed, ShoppingBag, Truck, Send, Info } from 'lucide-react';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';

const ORANGE = '#FF5B22';
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };

const WHATSAPP = '254117623326';
const MPESA_TILL = '3534818';

const DELIVERY_ZONES = [
  { zone: '0 – 2 km',   fee: 0,   label: 'FREE'    },
  { zone: '2 – 5 km',   fee: 50,  label: 'KES 50'  },
  { zone: '5 – 10 km',  fee: 100, label: 'KES 100' },
  { zone: '10 – 15 km', fee: 150, label: 'KES 150' },
  { zone: '15 – 20 km', fee: 200, label: 'KES 200' },
];

const ORDER_TYPES = [
  { id: 'dine-in',   label: 'Dine In',   icon: UtensilsCrossed, desc: 'Eat at the restaurant' },
  { id: 'takeaway',  label: 'Takeaway',  icon: ShoppingBag,     desc: 'Pick up your order' },
  { id: 'delivery',  label: 'Delivery',  icon: Truck,           desc: 'Delivered to your door' },
  { id: 'messenger', label: 'Messenger', icon: Send,            desc: 'Order via Facebook' },
];

export function Checkout() {
  const { cart, total, clearCart } = useCart();
  const [orderType, setOrderType] = useState('dine-in');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [zone, setZone] = useState(0);
  const [notes, setNotes] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const navigate = useNavigate();

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const deliveryFee = orderType === 'delivery' && total < 2000 ? DELIVERY_ZONES[zone].fee : 0;
  const grandTotal = total + deliveryFee;

  const handleOrder = () => {
    if (!name.trim()) { toast.error('Please enter your name'); return; }
    if (orderType === 'delivery' && !address.trim()) { toast.error('Please enter your delivery address'); return; }

    const orderItems = cart.map(item =>
      `${item.quantity}x ${item.name} — KES ${(item.price * item.quantity).toLocaleString()}`
    ).join('\n');

    const typeLabel: Record<string, string> = {
      'dine-in':  'Dine In',
      'takeaway': 'Takeaway (Pickup at Kiambu CBD)',
      'delivery': `Delivery to: ${address}`,
      'messenger': 'Messenger Order',
    };

    let msg = `NEW ORDER — Dallas Grill and Butchery\n\n`;
    msg += `Customer: ${name}\n`;
    if (phone) msg += `Phone: ${phone}\n`;
    msg += `Order Type: ${typeLabel[orderType]}\n`;
    if (orderType === 'delivery') {
      msg += `Delivery Zone: ${DELIVERY_ZONES[zone].zone}\n`;
      msg += `Delivery Fee: ${deliveryFee === 0 ? 'FREE' : `KES ${deliveryFee}`}\n`;
    }
    if (notes) msg += `Notes: ${notes}\n`;
    msg += `\nORDER:\n${orderItems}\n`;
    msg += `\nSubtotal: KES ${total.toLocaleString()}`;
    if (deliveryFee > 0) msg += `\nDelivery: KES ${deliveryFee}`;
    msg += `\nTOTAL: KES ${grandTotal.toLocaleString()}`;
    msg += `\n\nPayment: Lipa Na M-Pesa — Buy Goods, Till: ${MPESA_TILL}`;

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
    setOrderConfirmed(true);
  };

  if (orderConfirmed) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 bg-white dark:bg-[#0A0A0A]">
        <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 flex items-center justify-center mb-6">
          <Check className="w-10 h-10 text-green-500" />
        </div>
        <h2 style={{ ...bebas, fontSize: '2.5rem', color: '#1A1A1A', letterSpacing: '0.06em' }} className="dark:text-white mb-3 text-center">
          ORDER SENT
        </h2>
        <p style={{ ...inter, fontSize: '0.9rem', color: '#888', lineHeight: 1.65, maxWidth: 380, textAlign: 'center', marginBottom: 32 }}>
          Your order has been sent to the team on WhatsApp. They will confirm and process it shortly.
        </p>
        <button
          onClick={() => { clearCart(); navigate('/'); }}
          style={{ ...inter, padding: '14px 36px', backgroundColor: ORANGE, color: '#fff', fontWeight: 600, fontSize: '0.82rem', letterSpacing: '0.08em', border: 'none', cursor: 'pointer' }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0A0A0A] py-10 px-4">
      <Toaster position="top-center" />

      <div className="max-w-5xl mx-auto">
        <p style={{ ...inter, fontSize: '0.6rem', letterSpacing: '0.5em', textTransform: 'uppercase', color: ORANGE, marginBottom: 8 }}>
          Dallas Grill and Butchery
        </p>
        <h1 style={{ ...bebas, fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#1A1A1A', marginBottom: 32 }} className="dark:text-white">
          CHECKOUT
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left */}
          <div className="lg:col-span-2 space-y-5">

            {/* Order Type */}
            <div className="bg-white dark:bg-[#111] p-6 shadow-sm border border-gray-100 dark:border-gray-900">
              <h2 style={{ ...bebas, fontSize: '1.2rem', color: '#1A1A1A', letterSpacing: '0.06em', marginBottom: 16 }} className="dark:text-white">
                ORDER TYPE
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ORDER_TYPES.map(({ id, label, icon: Icon, desc }) => (
                  <button
                    key={id}
                    onClick={() => setOrderType(id)}
                    style={{
                      border: `1.5px solid ${orderType === id ? ORANGE : '#e5e5e5'}`,
                      backgroundColor: orderType === id ? '#FFF8F5' : 'transparent',
                      cursor: 'pointer',
                      padding: '14px 8px',
                      transition: 'all 0.15s',
                    }}
                    className="flex flex-col items-center gap-2 dark:border-gray-800"
                  >
                    <Icon size={18} style={{ color: orderType === id ? ORANGE : '#aaa' }} />
                    <span style={{ ...bebas, fontSize: '0.8rem', letterSpacing: '0.08em', color: orderType === id ? ORANGE : '#888' }}>
                      {label}
                    </span>
                    <span style={{ ...inter, fontSize: '0.65rem', color: '#aaa' }}>{desc}</span>
                  </button>
                ))}
              </div>

              {orderType === 'messenger' && (
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                  <p style={{ ...inter, fontSize: '0.8rem', color: '#555' }} className="dark:text-gray-400">
                    Order via Facebook Messenger at&nbsp;
                    <a href="https://www.facebook.com/DallasGrillKiambu" target="_blank" rel="noopener noreferrer" style={{ color: ORANGE, fontWeight: 600 }}>
                      Dallas Grill Kiambu
                    </a>
                    . Fill your details below to prepare your order summary.
                  </p>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="bg-white dark:bg-[#111] p-6 shadow-sm border border-gray-100 dark:border-gray-900">
              <h2 style={{ ...bebas, fontSize: '1.2rem', color: '#1A1A1A', letterSpacing: '0.06em', marginBottom: 16 }} className="dark:text-white">
                YOUR DETAILS
              </h2>

              <div className="space-y-4">
                <div>
                  <label style={{ ...inter, fontSize: '0.72rem', fontWeight: 600, color: '#555', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }} className="dark:text-gray-400">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your name"
                    style={{ ...inter, width: '100%', padding: '10px 14px', border: '1px solid #e5e5e5', outline: 'none', fontSize: '0.88rem', color: '#333', backgroundColor: 'transparent', boxSizing: 'border-box' }}
                    className="dark:border-gray-800 dark:text-white dark:placeholder:text-gray-700 focus:ring-1 focus:ring-[#FF5B22]"
                  />
                </div>

                <div>
                  <label style={{ ...inter, fontSize: '0.72rem', fontWeight: 600, color: '#555', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }} className="dark:text-gray-400">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="0712 345 678"
                    style={{ ...inter, width: '100%', padding: '10px 14px', border: '1px solid #e5e5e5', outline: 'none', fontSize: '0.88rem', color: '#333', backgroundColor: 'transparent', boxSizing: 'border-box' }}
                    className="dark:border-gray-800 dark:text-white dark:placeholder:text-gray-700 focus:ring-1 focus:ring-[#FF5B22]"
                  />
                </div>

                {orderType === 'delivery' && (
                  <>
                    <div>
                      <label style={{ ...inter, fontSize: '0.72rem', fontWeight: 600, color: '#555', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }} className="dark:text-gray-400">
                        Delivery Address *
                      </label>
                      <textarea
                        value={address}
                        onChange={e => setAddress(e.target.value)}
                        placeholder="House number, street, area..."
                        rows={3}
                        style={{ ...inter, width: '100%', padding: '10px 14px', border: '1px solid #e5e5e5', outline: 'none', fontSize: '0.88rem', color: '#333', backgroundColor: 'transparent', resize: 'vertical', boxSizing: 'border-box' }}
                        className="dark:border-gray-800 dark:text-white dark:placeholder:text-gray-700 focus:ring-1 focus:ring-[#FF5B22]"
                      />
                    </div>

                    <div>
                      <label style={{ ...inter, fontSize: '0.72rem', fontWeight: 600, color: '#555', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }} className="dark:text-gray-400">
                        Delivery Zone
                      </label>
                      <select
                        value={zone}
                        onChange={e => setZone(Number(e.target.value))}
                        style={{ ...inter, width: '100%', padding: '10px 14px', border: '1px solid #e5e5e5', outline: 'none', fontSize: '0.88rem', color: '#333', backgroundColor: 'white', boxSizing: 'border-box' }}
                        className="dark:border-gray-800 dark:text-white dark:bg-[#111] focus:ring-1 focus:ring-[#FF5B22]"
                      >
                        {DELIVERY_ZONES.map((z, i) => (
                          <option key={i} value={i}>
                            {z.zone} — {total >= 2000 ? 'FREE (order over KES 2,000)' : z.label}
                          </option>
                        ))}
                      </select>
                      {total >= 2000 && (
                        <p style={{ ...inter, fontSize: '0.72rem', color: '#22c55e', fontWeight: 600, marginTop: 6 }}>
                          Free delivery applied — your order is over KES 2,000
                        </p>
                      )}
                    </div>
                  </>
                )}

                <div>
                  <label style={{ ...inter, fontSize: '0.72rem', fontWeight: 600, color: '#555', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }} className="dark:text-gray-400">
                    Special Notes
                  </label>
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Any special requests, dietary notes, preferred sides..."
                    rows={2}
                    style={{ ...inter, width: '100%', padding: '10px 14px', border: '1px solid #e5e5e5', outline: 'none', fontSize: '0.88rem', color: '#333', backgroundColor: 'transparent', resize: 'vertical', boxSizing: 'border-box' }}
                    className="dark:border-gray-800 dark:text-white dark:placeholder:text-gray-700 focus:ring-1 focus:ring-[#FF5B22]"
                  />
                </div>
              </div>
            </div>

            {/* M-Pesa Payment Info */}
            <div className="bg-white dark:bg-[#111] p-6 shadow-sm border border-gray-100 dark:border-gray-900">
              <h2 style={{ ...bebas, fontSize: '1.2rem', color: '#1A1A1A', letterSpacing: '0.06em', marginBottom: 16 }} className="dark:text-white">
                PAYMENT
              </h2>

              <div className="bg-[#F0FFF4] dark:bg-green-900/20 border border-green-200 dark:border-green-900 p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-500 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p style={{ ...bebas, fontSize: '1.1rem', color: '#1A1A1A', letterSpacing: '0.05em' }} className="dark:text-white">
                      Lipa Na M-Pesa
                    </p>
                    <p style={{ ...inter, fontSize: '0.72rem', color: '#555' }} className="dark:text-gray-400">
                      Buy Goods and Services
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white dark:bg-[#1A1A1A] border border-green-100 dark:border-green-900">
                    <span style={{ ...inter, fontSize: '0.78rem', color: '#555' }} className="dark:text-gray-400">Business Till Number</span>
                    <span style={{ ...bebas, fontSize: '1.5rem', color: '#1A1A1A', letterSpacing: '0.04em' }} className="dark:text-white">{MPESA_TILL}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white dark:bg-[#1A1A1A] border border-green-100 dark:border-green-900">
                    <span style={{ ...inter, fontSize: '0.78rem', color: '#555' }} className="dark:text-gray-400">Business Name</span>
                    <span style={{ ...inter, fontSize: '0.88rem', fontWeight: 600, color: '#1A1A1A' }} className="dark:text-white">Dallas Grill</span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-white dark:bg-[#1A1A1A]">
                  <p style={{ ...inter, fontSize: '0.72rem', color: '#555', marginBottom: 6 }} className="dark:text-gray-400">
                    <strong>How to pay:</strong>
                  </p>
                  <ol style={{ ...inter, fontSize: '0.72rem', color: '#555', lineHeight: 1.8, paddingLeft: 16 }} className="dark:text-gray-400">
                    <li>Go to M-Pesa on your phone</li>
                    <li>Select <strong>Lipa Na M-Pesa</strong></li>
                    <li>Select <strong>Buy Goods and Services</strong></li>
                    <li>Enter Till No: <strong>{MPESA_TILL}</strong></li>
                    <li>Enter amount: <strong>KES {grandTotal.toLocaleString()}</strong></li>
                    <li>Enter your PIN and confirm</li>
                    <li>Send the confirmation message on WhatsApp</li>
                  </ol>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-900">
                <Info className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                <p style={{ ...inter, fontSize: '0.75rem', color: '#666', lineHeight: 1.55 }} className="dark:text-gray-400">
                  After placing your order via WhatsApp, complete the M-Pesa payment and send the confirmation SMS to the same number. Your order will be prepared once payment is confirmed.
                </p>
              </div>
            </div>
          </div>

          {/* Right — Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-[#111] shadow-sm border border-gray-100 dark:border-gray-900 sticky top-24">
              <div className="p-5 border-b border-gray-100 dark:border-gray-900">
                <h2 style={{ ...bebas, fontSize: '1.1rem', color: '#1A1A1A', letterSpacing: '0.06em' }} className="dark:text-white">
                  ORDER SUMMARY
                </h2>
              </div>

              <div className="p-5 space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-start gap-2">
                    <span style={{ ...inter, fontSize: '0.8rem', color: '#555', lineHeight: 1.4 }} className="dark:text-gray-400">
                      {item.quantity}x {item.name}
                    </span>
                    <span style={{ ...bebas, fontSize: '1rem', color: '#1A1A1A', flexShrink: 0 }} className="dark:text-white">
                      KES {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="px-5 pb-5 space-y-2 border-t border-gray-100 dark:border-gray-900 pt-4">
                <div className="flex justify-between">
                  <span style={{ ...inter, fontSize: '0.82rem', color: '#888' }}>Subtotal</span>
                  <span style={{ ...inter, fontSize: '0.82rem', color: '#888' }}>KES {total.toLocaleString()}</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="flex justify-between">
                    <span style={{ ...inter, fontSize: '0.82rem', color: '#888' }}>Delivery</span>
                    <span style={{ ...inter, fontSize: '0.82rem', color: deliveryFee === 0 ? '#22c55e' : '#888', fontWeight: deliveryFee === 0 ? 600 : 400 }}>
                      {deliveryFee === 0 ? 'FREE' : `KES ${deliveryFee}`}
                    </span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-gray-100 dark:border-gray-900">
                  <span style={{ ...bebas, fontSize: '1rem', color: '#1A1A1A', letterSpacing: '0.04em' }} className="dark:text-white">TOTAL</span>
                  <span style={{ ...bebas, fontSize: '1.6rem', color: ORANGE }}>KES {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  onClick={handleOrder}
                  style={{
                    ...inter,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    width: '100%',
                    padding: '14px',
                    backgroundColor: '#25D366',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    letterSpacing: '0.08em',
                    border: 'none',
                    cursor: 'pointer',
                    marginBottom: 8,
                  }}
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Order on WhatsApp
                </button>

                <p style={{ ...inter, fontSize: '0.68rem', textAlign: 'center', color: '#aaa' }}>
                  Order confirmed via WhatsApp · Pay via M-Pesa Till {MPESA_TILL}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
