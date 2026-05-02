'use client';

import { CartProvider } from '../components/cart/CartContext';
import CartDrawer from '../components/cart/CartDrawer';

export function Providers({ children }) {
  return (
    <CartProvider>
      {children}
      <CartDrawer />
    </CartProvider>
  );
}
