'use client';

import { CartProvider } from '../components/cart/CartContext';
import dynamic from 'next/dynamic';

const CartDrawer = dynamic(() => import('../components/cart/CartDrawer'), {
  ssr: false,
});

export function Providers({ children }) {
  return (
    <CartProvider>
      {children}
      <CartDrawer />
    </CartProvider>
  );
}
