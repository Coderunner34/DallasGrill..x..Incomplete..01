// src/hooks/useDalia.ts
import { useCallback, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { useOrderMode } from '../context/OrderModeContext';
import { getMenuItems, MenuItem } from '../utils/storage';

const WA_NUMBER = '254117623326';
const WA_DISPLAY = '0117 623326';

const DELIVERY_ZONES = [
  { zone: '0 – 2 km', fee: 'FREE' },
  { zone: '2 – 5 km', fee: 'KES 50' },
  { zone: '5 – 10 km', fee: 'KES 100' },
  { zone: '10 – 15 km', fee: 'KES 150' },
  { zone: '15 – 20 km', fee: 'KES 200' },
];

export type DaliaOption = {
  label: string;
  action: string;
};

export type DaliaResponse = {
  text: string;
  options?: DaliaOption[];
  productRef?: MenuItem;
};

interface DaliaContext {
  cart: any[];
  total: number;
  orderData: any;
  userName: string;
}

// Helper to extract a number from text like "I have 500" or "niko na 1k"
const extractBudget = (text: string): number | null => {
  const lower = text.toLowerCase();
  // Match "500", "1k", "1,000", "1k."
  const match = lower.match(/(\d+)(?:k|,000)?/);
  if (match) {
    let val = parseInt(match[1]);
    if (lower.includes('k') || lower.includes(',000')) val *= 1000;
    return val;
  }
  return null;
};

export function useDalia() {
  const { cart, total } = useCart();
  const { orderData } = useOrderMode();

  const userName = useMemo(() => {
    try { return localStorage.getItem('dg_user_name') || ''; }
    catch { return ''; }
  }, []);

  // 1. Contextual Greeting (No Emojis)
  const getGreeting = useCallback(() => {
    const hour = new Date().getHours();
    const name = userName ? `, ${userName}` : '';
    const timeGreeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

    let weatherNote = "";
    if (hour < 10 || hour >= 17) {
      weatherNote = " It's a bit chilly today. Our hot Choma Sufuria or a warm coffee might hit the spot.";
    } else {
      weatherNote = " It's a lovely day. Perhaps a cold fresh juice or milkshake to cool down?";
    }

    if (orderData?.mode === 'delivery') {
      return `${timeGreeting}${name}. I see you're getting delivery.${weatherNote} Do you need to check delivery fees, or are you ready to browse the menu?`;
    }
    if (orderData?.mode === 'dine-in') {
      const table = orderData.tableNumber ? ` at table ${orderData.tableNumber}` : '';
      return `${timeGreeting}${name}. Welcome to Dallas Grill${table}.${weatherNote} I am Dalia, your assistant. What are you craving today?`;
    }
    return `${timeGreeting}${name}. I am Dalia, your Dallas Grill Virtual Assistant.${weatherNote} How can I help you today?`;
  }, [orderData, userName]);

  // 2. The AI Logic Engine
  const processMessage = useCallback((message: string): DaliaResponse => {
    const lower = message.toLowerCase();
    const items = getMenuItems();
    const budget = extractBudget(lower);
    
    // ── A. SHENG / SWAHILI SUPPORT ──
    if (lower.includes('niko na') || lower.includes('nipee') || lower.includes('sawa') || lower.includes('mko na') || lower.includes('bei ya')) {
       if (budget) {
         return {
           text: `Sawa! Let me find something good within your KES ${budget.toLocaleString()} budget. Unaprefer choma, chips, ama something light?`,
           options: [
             { label: 'Choma & Grills', action: '/menu?category=beef' },
             { label: 'Chips & Bites', action: '/menu?category=bites' },
             { label: 'View Menu', action: '/menu' }
           ]
         };
       }
       return {
         text: "Sawa! Karibu Dallas Grill. Nikupe nini leo? Tuna choma, platters, coffee, na milkshakes.",
         options: [
           { label: 'View Menu', action: '/menu' },
           { label: 'Recommend Something', action: 'recommend' }
         ]
       };
    }

    // ── B. BUDGET INTELLIGENCE ──
    if (budget && (lower.includes('have') || lower.includes('budget') || lower.includes('spend') || lower.includes('under') || lower.includes('with'))) {
      const affordable = items.filter(i => i.price <= budget && i.available !== false).slice(0, 3);
      if (affordable.length > 0) {
        const names = affordable.map(p => p.name).join(', ');
        return {
          text: `With KES ${budget.toLocaleString()}, I recommend the ${names}. These are crowd favorites that fit your budget perfectly. Would you like to see them?`,
          options: [
            { label: 'View Budget Options', action: '/menu' },
            { label: 'Add a Drink', action: '/menu?category=beverages' }
          ]
        };
      }
      return {
        text: `Our most affordable dishes start around KES 150 (Chips, Ugali). With KES ${budget.toLocaleString()}, you can get a good main meal and a drink. Would you like to browse?`,
        options: [{ label: 'View Menu', action: '/menu' }]
      };
    }

    // ── C. MENU EXPERT: SPECIFIC CRAVINGS ──
    // Check for specific food keywords
    const foodKeywords = ['goat', 'mbuzi', 'chicken', 'kuku', 'beef', 'fish', 'tilapia', 'chips', 'burger', 'shawarma', 'coffee', 'milkshake', 'cake'];
    const foundKeyword = foodKeywords.find(k => lower.includes(k));

    if (foundKeyword) {
      const matches = items.filter(i => 
        i.name.toLowerCase().includes(foundKeyword) || 
        i.description.toLowerCase().includes(foundKeyword)
      ).filter(i => i.available !== false);

      if (matches.length > 0) {
        const firstMatch = matches[0];
        return {
          text: `Yes, we have ${foundKeyword}! Our ${firstMatch.name} is available for KES ${firstMatch.price.toLocaleString()}. Would you like to see the options?`,
          productRef: firstMatch,
          options: [
            { label: 'See All Options', action: `/menu?category=${firstMatch.category}` },
            { label: 'View Menu', action: '/menu' }
          ]
        };
      }
      return {
        text: `I couldn't find "${foundKeyword}" on the menu right now. It might be sold out. Would you like me to recommend something else?`,
        options: [{ label: 'Top Picks', action: 'recommend' }]
      };
    }

    // ── D. CART AWARENESS ──
    if (lower.includes('cart') || lower.includes('order status') || lower.includes('my order')) {
      if (cart.length > 0) {
        const itemsList = cart.map(c => `${c.quantity}x ${c.name}`).join(', ');
        return {
          text: `You have ${cart.length} item(s): ${itemsList}. The total is KES ${total.toLocaleString()}. Ready to checkout?`,
          options: [
            { label: 'Go to Cart', action: '/cart' },
            { label: 'Checkout', action: '/checkout' }
          ]
        };
      }
      return {
        text: "Your cart is empty. Would you like to see the menu or our most popular dishes?",
        options: [{ label: 'View Menu', action: '/menu' }]
      };
    }

    // ── E. DELIVERY & GEOGRAPHY ──
    if (lower.includes('deliver') || lower.includes('ruiru') || lower.includes('juja') || lower.includes('githunguri') || lower.includes('fee')) {
      const lines = DELIVERY_ZONES.map(z => `${z.zone}: ${z.fee}`).join('\n');
      return {
        text: `We deliver across Kiambu and surrounding areas:\n\n${lines}\n\nOrders above KES 2,000 qualify for FREE delivery within Kiambu.`,
        options: [
          { label: 'Start Delivery Order', action: 'switch_to_delivery' },
          { label: 'Call Us', action: 'call' }
        ]
      };
    }

    // ── F. RESERVATIONS ──
    if (lower.includes('reserv') || lower.includes('table') || lower.includes('book')) {
      return {
        text: "For reservations, please message us on WhatsApp with your date, time, and party size. We confirm within minutes.",
        options: [
          { label: 'WhatsApp Us', action: 'whatsapp' },
          { label: 'Call Us', action: 'call' }
        ]
      };
    }

    // ── G. HOURS & LOCATION ──
    if (lower.includes('open') || lower.includes('close') || lower.includes('where') || lower.includes('location')) {
      return {
        text: "We are located at Kiambu CBD, opposite the Governor's Office. We are open every day from 6 AM to 11 PM.",
        options: [
          { label: 'Get Directions', action: 'directions' },
          { label: 'View Menu', action: '/menu' }
        ]
      };
    }

    // ── H. PAYMENT ──
    if (lower.includes('pay') || lower.includes('mpesa') || lower.includes('till') || lower.includes('cash')) {
      return {
        text: "We accept M-Pesa (Till 3534818), cash, and card. For delivery, we usually take M-Pesa before dispatch.",
        options: [
          { label: 'Checkout', action: '/checkout' },
          { label: 'WhatsApp Us', action: 'whatsapp' }
        ]
      };
    }

    // ── I. RECOMMENDATIONS (Time-Aware) ──
    if (lower.includes('recommend') || lower.includes('suggest') || lower.includes('popular') || lower.includes('best')) {
      const hour = new Date().getHours();
      let mealTime = "lunch";
      if (hour < 11) mealTime = "breakfast";
      else if (hour >= 17) mealTime = "dinner";

      const popular = items.filter(i => i.labels?.includes('Popular') && i.available !== false).slice(0, 2);
      const names = popular.map(p => p.name).join(' and ');
      
      return {
        text: `For ${mealTime}, I recommend the ${names}. They are our most ordered dishes right now. Would you like to see them?`,
        options: [
          { label: 'View Platters', action: '/menu?category=platters' },
          { label: 'View Grills', action: '/menu?category=beef' }
        ]
      };
    }

    // ── J. FALLBACK / ESCALATION ──
    return {
      text: "That's a great question, but I want to make sure you get the perfect answer. Would you like me to connect you to our human team on WhatsApp, or would you prefer to call the restaurant?",
      options: [
        { label: 'WhatsApp Us', action: 'whatsapp' },
        { label: 'Call Restaurant', action: 'call' },
        { label: 'Browse Menu', action: '/menu' }
      ]
    };
  }, [cart, total, orderData, userName]);

  return { getGreeting, processMessage, userName };
}