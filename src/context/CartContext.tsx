import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

// We use a loosely-typed CartItem here because items can carry customizations
// (selectedSpice, selectedAddOns, basePrice, cartId). The base MenuItem type
// stays clean in storage.ts.
export interface CartItem {
  id: string;
  cartId: string; // unique per customization; falls back to id
  name: string;
  description: string;
  price: number;       // unit price INCLUDING add-ons
  basePrice?: number;  // unit price WITHOUT add-ons (for display)
  image: string;
  category: string;
  quantity: number;
  selectedSpice?: string | null;
  selectedAddOns?: string[];
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: any) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'dg_cart_v2';

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item: any) => ({
      ...item,
      cartId: item.cartId || item.id,
    }));
  } catch {
    return [];
  }
}

function persistCart(cart: CartItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {}
}

function computeTotals(cart: CartItem[]) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  return { total, count };
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);

  // Hydrate on mount
  useEffect(() => {
    const stored = loadCart();
    setCart(stored);
    const { total: t, count: c } = computeTotals(stored);
    setTotal(t);
    setCount(c);
  }, []);

  // Persist + recompute whenever cart changes
  useEffect(() => {
    persistCart(cart);
    const { total: t, count: c } = computeTotals(cart);
    setTotal(t);
    setCount(c);
  }, [cart]);

  const addToCart = useCallback((incoming: any) => {
    // Ensure the incoming item has a cartId
    const cartId = incoming.cartId || incoming.id;
    const incomingQty = incoming.quantity || 1;

    setCart(prev => {
      const existingIndex = prev.findIndex(i => i.cartId === cartId);

      if (existingIndex !== -1) {
        // Merge quantities on the same customization
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + incomingQty,
        };
        return next;
      }

      // New line item
      return [
        ...prev,
        {
          id: incoming.id,
          cartId,
          name: incoming.name,
          description: incoming.description,
          price: incoming.price,
          basePrice: incoming.basePrice ?? incoming.price,
          image: incoming.image,
          category: incoming.category,
          quantity: incomingQty,
          selectedSpice: incoming.selectedSpice ?? null,
          selectedAddOns: incoming.selectedAddOns ?? [],
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  }, []);

  const updateQuantity = useCallback((cartId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.cartId !== cartId));
      return;
    }
    setCart(prev =>
      prev.map(item => (item.cartId === cartId ? { ...item, quantity } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total, count }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};