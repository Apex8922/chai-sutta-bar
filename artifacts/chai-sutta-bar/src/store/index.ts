import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OrderItem } from '@workspace/api-client-react';

export type CartItem = OrderItem & { 
  imageUrl?: string; 
};

interface AppState {
  // Cart State
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (menuItemId: number) => void;
  updateQuantity: (menuItemId: number, quantity: number) => void;
  clearCart: () => void;
  
  // Auth State
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  logoutAdmin: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      cart: [],
      addToCart: (item) => set((state) => {
        const existing = state.cart.find(i => i.menuItemId === item.menuItemId);
        if (existing) {
          return {
            cart: state.cart.map(i => 
              i.menuItemId === item.menuItemId 
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
          };
        }
        return { cart: [...state.cart, item] };
      }),
      removeFromCart: (menuItemId) => set((state) => ({
        cart: state.cart.filter(i => i.menuItemId !== menuItemId)
      })),
      updateQuantity: (menuItemId, quantity) => set((state) => ({
        cart: state.cart.map(i => 
          i.menuItemId === menuItemId 
            ? { ...i, quantity: Math.max(1, quantity) }
            : i
        )
      })),
      clearCart: () => set({ cart: [] }),
      
      adminToken: null,
      setAdminToken: (token) => set({ adminToken: token }),
      logoutAdmin: () => set({ adminToken: null }),
    }),
    {
      name: 'chai-sutta-bar-storage',
    }
  )
);
