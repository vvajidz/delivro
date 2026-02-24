import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MenuItem } from '@/data/menuData';

interface CartItem { item: MenuItem; quantity: number; }
interface CartContextType {
  items: CartItem[];
  addToCart: (item: MenuItem, qty?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('restaurant_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => { localStorage.setItem('restaurant_cart', JSON.stringify(items)); }, [items]);

  const addToCart = (item: MenuItem, qty = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + qty } : i);
      return [...prev, { item, quantity: qty }];
    });
  };

  const removeFromCart = (id: string) => setItems(prev => prev.filter(i => i.item.id !== id));
  const updateQuantity = (id: string, qty: number) => {
    if (qty <= 0) return removeFromCart(id);
    setItems(prev => prev.map(i => i.item.id === id ? { ...i, quantity: qty } : i));
  };
  const clearCart = () => setItems([]);
  const total = items.reduce((sum, i) => sum + i.item.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
