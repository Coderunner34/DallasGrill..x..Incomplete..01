import { useState } from 'react';
import { UtensilsCrossed, ShoppingBag, Truck, MapPin, ChevronRight, Hand, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

export type OrderMode = 'dine-in' | 'takeaway' | 'delivery';
export type OrderData = {
 mode: 'dine-in' | 'takeaway' | 'delivery';
  tableNumber?: string;
  pickupTime?: string;
  address?: string;
};

const ORANGE = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

export function OrderGate({ onComplete }: { onComplete: (data: OrderData) => void }) {
  const [selectedMode, setSelectedMode] = useState<OrderMode | null>(null);
  const [tableNumber, setTableNumber] = useState('');
  const [pickupTime, setPickupTime] = useState('ASAP (20 min)');
  const [address, setAddress] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  const handleLiveLocation = () => {
    setIsLocating(true);
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        setTimeout(() => {
          setAddress(`Kiambu CBD (Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)})`);
          setIsLocating(false);
          toast.success('Location fetched successfully!');
        }, 1000);
      },
      () => {
        toast.error('Could not get location. Please enter manually.');
        setIsLocating(false);
      }
    );
  };

  const submitMode = () => {
    if (!selectedMode) return;
    if (selectedMode === 'delivery' && !address.trim()) {
      toast.error('Please provide a delivery address');
      return;
    }
    onComplete({
      mode: selectedMode,
      tableNumber: selectedMode === 'dine-in' ? tableNumber : undefined,
      pickupTime: selectedMode === 'takeaway' ? pickupTime : undefined,
      address: selectedMode === 'delivery' ? address : undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1A1A1A] flex flex-col items-center justify-center p-6 overflow-y-auto">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80" alt="Food" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-md my-auto">
        <div className="text-center mb-10">
          <h1 style={bebas} className="text-5xl md:text-6xl text-white tracking-wide mb-2">DALLAS GRILL</h1>
          <p style={inter} className="text-[#FF5B22] font-bold tracking-[0.2em] uppercase text-xs">Good Food. Bold Flavour.</p>
        </div>

        <h2 style={bebas} className="text-2xl text-white mb-6 text-center">HOW WOULD YOU LIKE TO EAT?</h2>

        <div className="space-y-4">
          {/* DINE IN */}
          <div className={`bg-white rounded-xl overflow-hidden transition-all duration-300 ${selectedMode === 'dine-in' ? 'ring-2 ring-[#FF5B22]' : ''}`}>
            <button onClick={() => setSelectedMode('dine-in')} className="w-full p-5 flex items-center gap-4 text-left hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 bg-[#FFF0EB] rounded-full flex items-center justify-center">
                <UtensilsCrossed className="w-6 h-6 text-[#FF5B22]" />
              </div>
              <div className="flex-1">
                <h3 style={bebas} className="text-xl text-gray-900">Dine In</h3>
                <p style={inter} className="text-xs text-gray-500">Enjoy your meal at our restaurant</p>
              </div>
              <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${selectedMode === 'dine-in' ? 'rotate-90' : ''}`} />
            </button>

            {selectedMode === 'dine-in' && (
              <div className="px-5 pb-5 pt-2 border-t border-gray-100 bg-gray-50/50">
                <label style={inter} className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Table Number (Optional)</label>
                <input type="text" placeholder="e.g. Table 4" value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} className="w-full p-3 rounded-lg border border-gray-200 text-sm mb-4 focus:outline-none focus:border-[#FF5B22]" />
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => toast.success('Waiter has been notified!')} className="flex items-center justify-center gap-2 py-3 bg-[#FF5B22] text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-[#E04E1B] transition-colors">
                    <Hand className="w-4 h-4" /> Raise Hand
                  </button>
                  <button onClick={() => window.open(`https://wa.me/254117623326?text=Hello Dallas Grill, I am seated${tableNumber ? ` at Table ${tableNumber}` : ''}. Please send a waiter.`, '_blank')} className="flex items-center justify-center gap-2 py-3 border border-[#1A1A1A] text-[#1A1A1A] rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white transition-colors">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* TAKEAWAY */}
          <div className={`bg-white rounded-xl overflow-hidden transition-all duration-300 ${selectedMode === 'takeaway' ? 'ring-2 ring-[#FF5B22]' : ''}`}>
            <button onClick={() => setSelectedMode('takeaway')} className="w-full p-5 flex items-center gap-4 text-left hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 bg-[#FFF0EB] rounded-full flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-[#FF5B22]" />
              </div>
              <div className="flex-1">
                <h3 style={bebas} className="text-xl text-gray-900">Takeaway</h3>
                <p style={inter} className="text-xs text-gray-500">Pick up your order</p>
              </div>
              <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${selectedMode === 'takeaway' ? 'rotate-90' : ''}`} />
            </button>

            {selectedMode === 'takeaway' && (
              <div className="px-5 pb-5 pt-2 border-t border-gray-100 bg-gray-50/50">
                <label style={inter} className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">When will you pick up?</label>
                <select value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className="w-full p-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#FF5B22] bg-white">
                  <option>ASAP (20 min)</option>
                  <option>In 30 Minutes</option>
                  <option>In 45 Minutes</option>
                  <option>In 1 Hour</option>
                </select>
              </div>
            )}
          </div>

          {/* DELIVERY */}
          <div className={`bg-white rounded-xl overflow-hidden transition-all duration-300 ${selectedMode === 'delivery' ? 'ring-2 ring-[#FF5B22]' : ''}`}>
            <button onClick={() => setSelectedMode('delivery')} className="w-full p-5 flex items-center gap-4 text-left hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 bg-[#FFF0EB] rounded-full flex items-center justify-center">
                <Truck className="w-6 h-6 text-[#FF5B22]" />
              </div>
              <div className="flex-1">
                <h3 style={bebas} className="text-xl text-gray-900">Delivery</h3>
                <p style={inter} className="text-xs text-gray-500">Delivered to your door</p>
              </div>
              <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${selectedMode === 'delivery' ? 'rotate-90' : ''}`} />
            </button>

            {selectedMode === 'delivery' && (
              <div className="px-5 pb-5 pt-2 border-t border-gray-100 bg-gray-50/50">
                <button onClick={handleLiveLocation} disabled={isLocating} className="w-full flex items-center justify-center gap-2 py-3 bg-[#FFF0EB] text-[#FF5B22] rounded-lg text-xs font-bold uppercase tracking-wider mb-3 hover:bg-[#FF5B22]/20 transition-colors disabled:opacity-50">
                  <MapPin className="w-4 h-4" /> {isLocating ? 'Fetching...' : 'Use Live Location'}
                </button>
                <div className="relative mb-4">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                  <div className="relative flex justify-center"><span style={inter} className="bg-gray-50 px-2 text-xs text-gray-400">OR ENTER MANUALLY</span></div>
                </div>
                <input type="text" placeholder="e.g. Near Governor's Office" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full p-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#FF5B22]" />
              </div>
            )}
          </div>
        </div>

        <button onClick={submitMode} disabled={!selectedMode} style={inter} className="w-full mt-8 py-4 bg-[#FF5B22] text-white font-bold text-sm tracking-wider uppercase rounded-xl hover:bg-[#E04E1B] transition-colors disabled:opacity-50">
          Confirm & Start Ordering
        </button>
      </div>
    </div>
  );
}