import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

export type OrderMode = 'dine-in' | 'takeaway' | 'delivery';
export type OrderData = {
  mode: OrderMode;
  tableNumber?: string;
  pickupTime?: string;
  address?: string;
};

interface OrderModeContextType {
  orderData: OrderData | null;
  setOrderData: (data: OrderData) => void;
  clearOrderMode: () => void;
}

const OrderModeContext = createContext<OrderModeContextType | undefined>(undefined);

const STORAGE_KEY = 'dg_order_data';

export function OrderModeProvider({ children }: { children: ReactNode }) {
  const [orderData, setOrderDataState] = useState<OrderData | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const setOrderData = useCallback((data: OrderData) => {
    setOrderDataState(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, []);

  const clearOrderMode = useCallback(() => {
    setOrderDataState(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <OrderModeContext.Provider value={{ orderData, setOrderData, clearOrderMode }}>
      {children}
    </OrderModeContext.Provider>
  );
}

export function useOrderMode() {
  const ctx = useContext(OrderModeContext);
  if (!ctx) throw new Error('useOrderMode must be used within OrderModeProvider');
  return ctx;
}