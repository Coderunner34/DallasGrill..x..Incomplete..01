import { useState, useRef } from 'react';
import { MessageCircle, X, Send, Phone, Truck, MapPin, Bot } from 'lucide-react';
import { getSettings } from '../../utils/storage';

const ORANGE = '#FF5B22';
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };

const DELIVERY_ZONES = [
  { zone: '0 – 2 km',   fee: 'FREE'    },
  { zone: '2 – 5 km',   fee: 'KES 50'  },
  { zone: '5 – 10 km',  fee: 'KES 100' },
  { zone: '10 – 15 km', fee: 'KES 150' },
  { zone: '15 – 20 km', fee: 'KES 200' },
];

function DeliveryPanel({ onClose }: { onClose: () => void }) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 96,
        right: 24,
        width: 280,
        backgroundColor: '#ffffff',
        border: '1px solid #e5e5e5',
        boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
        zIndex: 9999,
      }}
      className="dark:bg-[#1A1A1A] dark:border-gray-800"
    >
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} className="dark:border-gray-800">
        <div>
          <p style={{ ...bebas, fontSize: '1.1rem', color: '#1A1A1A', letterSpacing: '0.06em' }} className="dark:text-white">DELIVERY INFO</p>
          <p style={{ ...inter, fontSize: '0.68rem', color: '#aaa' }}>Dallas Grill and Butchery</p>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      <div style={{ padding: '12px 20px' }}>
        {DELIVERY_ZONES.map(z => (
          <div key={z.zone} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f5f5f5' }} className="dark:border-gray-900">
            <span style={{ ...inter, fontSize: '0.8rem', color: '#666' }} className="dark:text-gray-400">{z.zone}</span>
            <span style={{ ...bebas, fontSize: '1rem', color: z.fee === 'FREE' ? '#22c55e' : '#1A1A1A', letterSpacing: '0.04em' }} className="dark:text-white">{z.fee}</span>
          </div>
        ))}
        <p style={{ ...inter, fontSize: '0.68rem', color: '#22c55e', fontWeight: 600, marginTop: 10 }}>
          Orders over KES 2,000 — FREE delivery always
        </p>
        <p style={{ ...inter, fontSize: '0.68rem', color: '#aaa', marginTop: 4 }}>
          Location: Kiambu CBD, Opp. Governor's Office
        </p>
      </div>
    </div>
  );
}

function AIChat({ onClose }: { onClose: () => void }) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ text: string; isBot: boolean }>>([
    {
      text: "Welcome to Dallas Grill and Butchery. I can help you with our menu, delivery info, or place an order on WhatsApp. What would you like?",
      isBot: true
    }
  ]);
  const settings = getSettings();

  const generateResponse = (userMsg: string): string => {
    const lower = userMsg.toLowerCase();

    if (lower.includes('delivery') || lower.includes('zone') || lower.includes('deliver')) {
      return "Our delivery zones:\n0-2km: FREE\n2-5km: KES 50\n5-10km: KES 100\n10-15km: KES 150\n15-20km: KES 200\n\nOrders above KES 2,000 are FREE delivery everywhere. Call 0117 623326 to order.";
    }
    if (lower.includes('platter') || lower.includes('family') || lower.includes('sharing')) {
      return "Our sharing platters:\n\nPlatter for Two — KES 1,500\nPlatter for Four — KES 2,200\nFamily Platter (6-8 pax) — KES 3,500\n\nEach platter includes choma, chicken, sides, kachumbari and sodas. Call or WhatsApp to pre-order.";
    }
    if (lower.includes('choma') || lower.includes('mbuzi') || lower.includes('goat')) {
      return "Our goat choma is the signature Dallas Grill dish. Prices:\nQuarter (¼) — KES 300\nHalf (½) — KES 600\n1kg Full — KES 1,200\n\nServed with kachumbari and your choice of side. Freshly grilled over real charcoal.";
    }
    if (lower.includes('fish') || lower.includes('tilapia')) {
      return "Fresh Nile tilapia — dry fry or wet fry:\nSize 3 — KES 350\nSize 4 — KES 400\nSize 5 — KES 500\nSize 6 — KES 600\n\nServed with kachumbari and your choice of side.";
    }
    if (lower.includes('breakfast')) {
      return "Breakfast served daily. Our Chef's Specials:\nClassic Starter — KES 250\nEnergy Boost — KES 250\nHearty Morning — KES 200\nAfrican Comfort — KES 200\nLight and Tasty — KES 200\n\nAll freshly made. Opens from early morning.";
    }
    if (lower.includes('price') || lower.includes('menu') || lower.includes('cost')) {
      return "Key prices:\nBeef Quarter — KES 250 | Half — KES 500 | 1kg — KES 1,000\nGoat Quarter — KES 300 | Half — KES 600 | 1kg — KES 1,200\nKienyeji Quarter — KES 350 | Half — KES 700 | Full — KES 1,400\nChips — KES 150 | Chips Masala — KES 180\n\nSee full menu for all items.";
    }
    if (lower.includes('location') || lower.includes('where') || lower.includes('address')) {
      return "We are at Kiambu CBD, Opposite the Governor's Office. Open daily — Monday to Sunday, until 11 PM.\n\nPhone: 0117 623326";
    }
    if (lower.includes('mpesa') || lower.includes('payment') || lower.includes('pay')) {
      return "We accept:\nLipa Na M-Pesa — Buy Goods\nTill Number: 3534818\n\nFor delivery, send payment then WhatsApp your order details to 0117 623326.";
    }
    if (lower.includes('hours') || lower.includes('open') || lower.includes('time')) {
      return "Open 7 days a week. Monday to Sunday, all day. We close at 11 PM.\n\nFor large orders or platters, we recommend calling ahead: 0117 623326.";
    }
    if (lower.includes('whatsapp') || lower.includes('order') || lower.includes('call')) {
      return `To order via WhatsApp or phone:\n0117 623326\n\nOr click the WhatsApp button below to start your order now.`;
    }

    return "I can help with:\n- Menu and prices\n- Delivery zones and fees\n- Platter options\n- Opening hours and location\n- Payment methods\n\nOr click below to order on WhatsApp directly.";
  };

  const handleSend = () => {
    if (!message.trim()) return;
    const newMessages = [...messages, { text: message, isBot: false }];
    setMessages(newMessages);
    setMessage('');
    setTimeout(() => {
      setMessages([...newMessages, { text: generateResponse(message), isBot: true }]);
    }, 800);
  };

  const openWhatsApp = () => {
    const msg = encodeURIComponent("Hello Dallas Grill! I'd like to place an order.");
    window.open(`https://wa.me/254117623326?text=${msg}`, '_blank');
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 96,
        right: 24,
        width: 340,
        maxWidth: 'calc(100vw - 32px)',
        backgroundColor: '#ffffff',
        boxShadow: '0 24px 80px rgba(0,0,0,0.18)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        maxHeight: 520,
      }}
      className="dark:bg-[#111111]"
    >
      {/* Header */}
      <div style={{ backgroundColor: ORANGE, padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Bot size={18} color="#fff" />
          <div>
            <p style={{ ...bebas, fontSize: '1rem', color: '#fff', letterSpacing: '0.08em', lineHeight: 1 }}>DALLAS GRILL AI</p>
            <p style={{ ...inter, fontSize: '0.62rem', color: 'rgba(255,255,255,0.7)' }}>Ask me anything</p>
          </div>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full">
          <X className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: msg.isBot ? 'flex-start' : 'flex-end' }}>
            <div
              style={{
                maxWidth: '85%',
                padding: '10px 13px',
                backgroundColor: msg.isBot ? '#f5f5f5' : ORANGE,
                color: msg.isBot ? '#333' : '#fff',
                ...inter,
                fontSize: '0.8rem',
                lineHeight: 1.55,
                whiteSpace: 'pre-line',
              }}
              className={msg.isBot ? 'dark:bg-[#222] dark:text-gray-200' : ''}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: '10px 14px', borderTop: '1px solid #f0f0f0' }} className="dark:border-gray-800">
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            value={message}
            onChange={e => setMessage(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Ask about menu, delivery..."
            style={{ ...inter, flex: 1, padding: '8px 12px', fontSize: '0.78rem', border: '1px solid #e5e5e5', outline: 'none', color: '#333' }}
            className="dark:bg-[#1A1A1A] dark:border-gray-800 dark:text-white dark:placeholder:text-gray-600"
          />
          <button
            onClick={handleSend}
            style={{ padding: '8px 12px', backgroundColor: ORANGE, border: 'none', cursor: 'pointer' }}
          >
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
        <button
          onClick={openWhatsApp}
          style={{ ...inter, display: 'block', width: '100%', marginTop: 8, padding: '7px', backgroundColor: '#25D366', color: '#fff', border: 'none', fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.06em' }}
        >
          Order on WhatsApp
        </button>
      </div>
    </div>
  );
}

export function AIAssistant() {
  const [panel, setPanel] = useState<'none' | 'chat' | 'delivery'>('none');
  const [hovering, setHovering] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHovering(true);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setHovering(false), 300);
  };

  const openPhone = () => {
    window.location.href = 'tel:0117623326';
  };
  const openWhatsApp = () => {
    const msg = encodeURIComponent("Hello Dallas Grill! I'd like to place an order.");
    window.open(`https://wa.me/254117623326?text=${msg}`, '_blank');
  };

  const speedDialItems = [
    { label: 'Call Us',     icon: Phone,         action: openPhone,                          color: '#1A1A1A' },
    { label: 'Delivery',    icon: Truck,          action: () => setPanel(p => p === 'delivery' ? 'none' : 'delivery'), color: '#1A1A1A' },
    { label: 'WhatsApp',    icon: MessageCircle,  action: openWhatsApp,                       color: '#25D366' },
    { label: 'AI Chat',     icon: Bot,            action: () => setPanel(p => p === 'chat' ? 'none' : 'chat'),    color: ORANGE },
  ];

  return (
    <>
      {/* Panels */}
      {panel === 'delivery' && <DeliveryPanel onClose={() => setPanel('none')} />}
      {panel === 'chat'     && <AIChat onClose={() => setPanel('none')} />}

      {/* FAB group */}
      <div
        style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9998, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Speed dial items — shown on hover */}
        {speedDialItems.map((item, i) => (
          <div
            key={item.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              opacity: hovering ? 1 : 0,
              transform: hovering ? 'translateY(0)' : 'translateY(12px)',
              transition: `opacity 0.2s ease ${i * 0.04}s, transform 0.2s ease ${i * 0.04}s`,
              pointerEvents: hovering ? 'auto' : 'none',
            }}
          >
            {/* Label pill */}
            <span
              style={{
                ...inter,
                fontSize: '0.7rem',
                fontWeight: 600,
                padding: '4px 10px',
                backgroundColor: '#ffffff',
                color: '#333',
                boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                whiteSpace: 'nowrap',
                letterSpacing: '0.04em',
              }}
              className="dark:bg-[#1A1A1A] dark:text-white"
            >
              {item.label}
            </span>
            {/* Icon button */}
            <button
              onClick={item.action}
              style={{
                width: 42,
                height: 42,
                backgroundColor: item.color,
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
                flexShrink: 0,
              }}
            >
              <item.icon size={17} color="#ffffff" />
            </button>
          </div>
        ))}

        {/* Main FAB */}
        <button
          onClick={() => setPanel(p => p === 'chat' ? 'none' : 'chat')}
          style={{
            width: 56,
            height: 56,
            backgroundColor: ORANGE,
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 6px 24px rgba(255,91,34,0.35)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
          aria-label="AI Assistant"
        >
          {panel !== 'none' ? <X size={22} color="#fff" /> : <Bot size={22} color="#fff" />}
        </button>
      </div>
    </>
  );
}
