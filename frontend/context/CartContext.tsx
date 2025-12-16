"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";

type CartItem = { id: number; name: string; price: string; image: string; qty: number };

type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "qty">) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
  count: number;
  total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

function parsePrice(p: string) {
  const m = p.match(/\d[\d,]*/);
  if (!m) return 0;
  return Number(m[0].replace(/,/g, ""));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: Omit<CartItem, "qty">) => {
    setItems(prev => {
      const idx = prev.findIndex(i => i.id === item.id);
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeItem = (id: number) => {
    setItems(prev => {
      const idx = prev.findIndex(i => i.id === id);
      if (idx === -1) return prev;
      const next = [...prev];
      const it = next[idx];
      if (it.qty > 1) {
        next[idx] = { ...it, qty: it.qty - 1 };
        return next;
      }
      next.splice(idx, 1);
      return next;
    });
  };

  const clearCart = () => setItems([]);

  const count = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);
  const total = useMemo(() => items.reduce((sum, i) => sum + parsePrice(i.price) * i.qty, 0), [items]);

  const value: CartContextType = { items, addItem, removeItem, clearCart, count, total };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

