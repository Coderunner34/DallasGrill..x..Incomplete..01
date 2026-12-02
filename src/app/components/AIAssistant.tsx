// src/app/components/AIAssistant.tsx
import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Phone, MapPin, ChevronRight, User, CheckCheck } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useDalia, DaliaOption } from '../../hooks/useDalia';
import { getMenuItems, MenuItem } from '../../utils/storage';
const daliaAvatar = 'https://previews.123rf.com/images/mialima/mialima1602/mialima160200052/52409003-call-center-operator-avatar-woman-with-a-headset-customer-support-client-services-and.jpg';

const ORANGE = '#FF5B22';
const CHARCOAL = '#1A1A1A';
const CREAM = '#F8F6F3';
const inter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };
const bebas: React.CSSProperties = { fontFamily: "'Bebas Neue', sans-serif" };

const WA_NUMBER = '254117623326';
const WA_DISPLAY = '0117 623326';

type Message = {
  id: string;
  text: string;
  isBot: boolean;
  options?: DaliaOption[];
  product?: MenuItem;
  isHumanHandoff?: boolean;
};

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { getGreeting, processMessage } = useDalia();
  const navigate = useNavigate();

  // 1. Initial Greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsTyping(true);
      const timer = setTimeout(() => {
        setMessages([{
          id: 'greeting',
          text: getGreeting(),
          isBot: true,
          options: [
            { label: 'View Menu', action: '/menu' },
            { label: 'Delivery Fees', action: 'delivery' },
            { label: 'Top Picks', action: 'recommend' },
            { label: 'Talk to a Human', action: 'human_handoff' },
          ],
        }]);
        setIsTyping(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages.length, getGreeting]);

  // 2. Auto-scroll & Focus
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // 3. Handle Actions
  const handleAction = useCallback((action: string) => {
    if (action === 'human_handoff') {
      setMessages((prev) => [
        ...prev,
        { id: `user-${Date.now()}`, text: "I'd like to talk to a human.", isBot: false },
        { 
          id: `bot-${Date.now()}`, 
          text: "No problem. Our team is ready to help. How would you like to connect?", 
          isBot: true, 
          isHumanHandoff: true,
          options: [
            { label: 'WhatsApp Us', action: 'whatsapp' },
            { label: 'Call Restaurant', action: 'call' },
            { label: 'Request Callback', action: 'callback' }
          ]
        }
      ]);
      return;
    }

    if (action.startsWith('/')) {
      navigate(action);
      setIsOpen(false);
      return;
    }

    if (action === 'whatsapp') {
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hello Dallas Grill, I need help with an order.")}`, '_blank');
      return;
    }
    if (action === 'call') {
      window.location.href = `tel:${WA_DISPLAY.replace(/\s/g, '')}`;
      return;
    }
    if (action === 'directions') {
      window.open('https://www.google.com/maps/search/?api=1&query=Dallas+Grill+Kiambu+CBD', '_blank');
      return;
    }
    if (action === 'callback') {
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi Dallas Grill, please call me back regarding my order.")}`, '_blank');
      return;
    }
    if (action === 'switch_to_delivery') {
      localStorage.removeItem('dg_order_data');
      window.location.reload();
      return;
    }

    // Conversational Intents
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, text: action.replace(/_/g, ' '), isBot: false },
    ]);
    setIsTyping(true);

    setTimeout(() => {
      const response = processMessage(action);
      let product: MenuItem | undefined;
      if (response.text.toLowerCase().includes('mbuzi') || response.text.toLowerCase().includes('platter')) {
        const items = getMenuItems();
        product = items.find(i => i.name.toLowerCase().includes('mbuzi') || i.name.toLowerCase().includes('platter'));
      }

      setMessages((prev) => [
        ...prev,
        { 
          id: `bot-${Date.now()}`, 
          text: response.text, 
          isBot: true, 
          options: response.options,
          product: product
        },
      ]);
      setIsTyping(false);
    }, 800);
  }, [navigate, processMessage]);

  // 4. Handle Send
  const handleSend = useCallback(() => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, text: userMessage, isBot: false },
    ]);
    setIsTyping(true);

    setTimeout(() => {
      const response = processMessage(userMessage);
      let product: MenuItem | undefined;
      if (response.text.toLowerCase().includes('mbuzi') || response.text.toLowerCase().includes('platter')) {
        const items = getMenuItems();
        product = items.find(i => i.name.toLowerCase().includes('mbuzi') || i.name.toLowerCase().includes('platter'));
      }

      setMessages((prev) => [
        ...prev,
        { 
          id: `bot-${Date.now()}`, 
          text: response.text, 
          isBot: true, 
          options: response.options,
          product: product
        },
      ]);
      setIsTyping(false);
    }, 800);
  }, [input, processMessage]);

  return (
    <>
      {/* Floating Avatar Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-[9998] w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 border-4 border-white overflow-hidden"
        style={{ backgroundColor: ORANGE, boxShadow: '0 10px 25px rgba(255, 91, 34, 0.4)' }}
        aria-label="Chat with Dalia"
      >
        <img src={daliaAvatar} alt="Dalia" className="w-full h-full object-cover" />
        <span className="absolute top-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[9999] flex items-end justify-end p-0 sm:p-6 bg-black/40 backdrop-blur-sm transition-opacity" 
          onClick={() => setIsOpen(false)}
        >
          <div 
            className="bg-white w-full sm:max-w-md h-[85vh] sm:h-[650px] sm:max-h-[90vh] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 relative overflow-hidden" style={{ backgroundColor: CHARCOAL }}>
              {/* Subtle background accent */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#FF5B22] opacity-10 rounded-full blur-xl"></div>
              
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 bg-white overflow-hidden border-2 border-[#FF5B22]">
                   <img src={daliaAvatar} alt="Dalia" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-lg tracking-wide text-white" style={bebas}>VIRTUAL ASSISTANT</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    <p className="text-[0.6rem] text-gray-400 font-semibold uppercase tracking-widest" style={inter}>Online & Ready</p>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 rounded-full hover:bg-white/10 transition-colors relative z-10">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-5" style={{ backgroundColor: CREAM }}>
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.isBot ? 'items-start' : 'items-end'}`}>
                  
                  <div 
                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.isBot 
                        ? 'bg-white text-gray-800 rounded-tl-sm shadow-sm border border-gray-100' 
                        : 'text-white rounded-tr-sm shadow-md'
                    }`}
                    style={{ ...inter, backgroundColor: msg.isBot ? '#fff' : ORANGE }}
                  >
                    {msg.text.split('\n').map((line, idx) => (
                      <div key={idx} className="min-h-[1em]">{line || '\u00A0'}</div>
                    ))}
                  </div>

                  {/* Product Card */}
                  {msg.isBot && msg.product && (
                    <div className="mt-2 w-[85%] bg-white rounded-xl border border-gray-100 shadow-md overflow-hidden transition-transform hover:-translate-y-1">
                      <div className="relative h-28">
                        <img src={msg.product.image} alt={msg.product.name} className="w-full h-full object-cover" />
                        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-white font-bold tracking-wider" style={inter}>
                          {msg.product.prepTime || '15 MINS'}
                        </div>
                      </div>
                      <div className="p-3">
                        <p className="text-sm font-bold text-gray-900 mb-1" style={inter}>{msg.product.name}</p>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-base font-bold text-[#FF5B22]" style={bebas}>KES {msg.product.price.toLocaleString()}</span>
                          <button 
                            onClick={() => handleAction(`/menu?category=${msg.product?.category}`)} 
                            className="text-[10px] font-bold text-white bg-[#1A1A1A] px-3 py-1.5 rounded hover:bg-[#FF5B22] transition-colors uppercase tracking-wider flex items-center gap-1" 
                            style={inter}
                          >
                            View <ChevronRight size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quick Chips */}
                  {msg.isBot && msg.options && (
                    <div className="flex flex-wrap gap-2 mt-2 max-w-[90%]">
                      {msg.options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleAction(opt.action)}
                          className="px-3 py-1.5 rounded-full text-xs font-semibold border transition-all hover:-translate-y-0.5"
                          style={{ 
                            ...inter, 
                            backgroundColor: msg.isHumanHandoff ? '#25D366' : '#fff',
                            color: msg.isHumanHandoff ? '#fff' : ORANGE,
                            borderColor: msg.isHumanHandoff ? '#25D366' : ORANGE,
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                          }}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start">
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100 flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-[#FF5B22] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-[#FF5B22] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-[#FF5B22] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-t border-gray-100">
              <div className="flex gap-2 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask Dalia anything..."
                  className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#FF5B22] focus:ring-1 focus:ring-[#FF5B22] text-gray-900 transition-all"
                  style={inter}
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-[#FF5B22] text-white rounded-full hover:bg-[#E04E1B] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={15} className="-ml-0.5" />
                </button>
              </div>

              {/* Human Handoff Footer */}
              <div className="flex justify-center gap-4 mt-3 pt-3 border-t border-gray-100">
                <button onClick={() => handleAction('whatsapp')} className="text-[0.65rem] text-gray-500 hover:text-green-600 flex items-center gap-1 font-semibold transition-colors" style={inter}>
                  <MessageCircle size={12} /> WhatsApp Us
                </button>
                <button onClick={() => handleAction('call')} className="text-[0.65rem] text-gray-500 hover:text-[#FF5B22] flex items-center gap-1 font-semibold transition-colors" style={inter}>
                  <Phone size={12} /> Call Store
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}