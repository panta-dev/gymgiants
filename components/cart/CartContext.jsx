'use client';
 
import { createContext, useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCheckoutUrl } from '../../lib/yampi';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('gymgiants_cart');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('gymgiants_cart', JSON.stringify(items));
    }
  }, [items, isLoaded]);

  const addToCart = (product, variant) => {
    setItems(prev => {
      const existing = prev.find(
        i => i.id === product.id && i.size === variant.size && i.color === variant.color
      );
      
      if (existing) {
        return prev.map(i => 
          i === existing ? { ...i, quantity: i.quantity + variant.quantity } : i
        );
      }
      
      const fullVariant = product.variants?.find(
        v => v.size === variant.size && (variant.color ? v.color === variant.color : true)
      );

      return [...prev, {
        id: product.id,
        yampiSkuId: fullVariant?.yampiSkuId || null,
        yampiSkuCode: fullVariant?.yampiSkuCode || null,
        variant_id: fullVariant?.sku || product.id,
        name: product.name,
        slug: product.slug,
        price: fullVariant?.price || product.price,
        image: fullVariant?.image || product.images[0],
        size: variant.size,
        color: variant.color,
        quantity: variant.quantity || 1
      }];
    });
    triggerToast('Produto adicionado ao carrinho!');
    // Abre o carrinho no desktop automaticamente
    if (typeof window !== 'undefined' && window.innerWidth >= 768) {
      setIsOpen(true);
    }
  };

  const removeFromCart = (index) => {
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index, quantity) => {
    if (quantity < 1) {
      removeFromCart(index);
      return;
    }
    
    setItems(prev => prev.map((item, i) => 
      i === index ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => setItems([]);
  
  const toggleCart = () => setIsOpen(prev => !prev);
  const closeCart = () => setIsOpen(false);
  const openCart = () => setIsOpen(true);

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '' });

  const triggerToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  useEffect(() => {
    const handlePageShow = () => {
      setIsCheckingOut(false);
    };
    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

  const checkout = async () => {
    if (isCheckingOut) return;
    
    setIsCheckingOut(true);
    try {
      const url = await getCheckoutUrl(items);
      if (url) {
        window.location.href = url;
      } else {
        alert('Não foi possível gerar a URL de checkout.');
        setIsCheckingOut(false);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert(`Erro no checkout: ${error.message}`);
      setIsCheckingOut(false);
    }
  };

  return (
    <CartContext.Provider value={{
      items,
      isOpen,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleCart,
      closeCart,
      openCart,
      checkout,
      isCheckingOut
    }}>
      {children}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            style={{
              position: 'fixed',
              top: '20px',
              left: '50%',
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-white)',
              padding: '12px 24px',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 9999,
              fontSize: '0.875rem',
              fontWeight: '600',
              pointerEvents: 'none'
            }}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
