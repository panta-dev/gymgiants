'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from './CartContext';
import { formatPrice } from '../../lib/utils';
import Image from 'next/image';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const { 
    items, 
    isOpen, 
    cartTotal, 
    closeCart, 
    removeFromCart, 
    updateQuantity, 
    checkout,
    isCheckingOut
  } = useCart();

  const FREE_SHIPPING_THRESHOLD = 199;
  const progressToFreeShipping = Math.min((cartTotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const missingForFreeShipping = FREE_SHIPPING_THRESHOLD - cartTotal;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className={styles.overlay} 
            onClick={closeCart} 
            aria-label="Fechar carrinho"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          
          <motion.div 
            className={styles.drawer}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
        <div className={styles.header}>
          <h2>Seu Carrinho</h2>
          <button onClick={closeCart} className={styles.closeBtn} aria-label="Fechar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        {items.length > 0 && (
          <div className={styles.shippingBar}>
            {missingForFreeShipping > 0 ? (
              <p>Faltam <strong>{formatPrice(missingForFreeShipping)}</strong> para <strong>Frete Grátis</strong></p>
            ) : (
              <p>🎉 Você ganhou <strong>Frete Grátis!</strong></p>
            )}
            <div className={styles.progressBar}>
              <div 
                className={styles.progressFill} 
                style={{ width: `${progressToFreeShipping}%`, backgroundColor: progressToFreeShipping === 100 ? 'var(--color-success)' : 'var(--color-primary)' }}
              />
            </div>
          </div>
        )}

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <p>Seu carrinho está vazio.</p>
              <button onClick={closeCart} className="btn btn--outline btn--lg">
                Continuar Comprando
              </button>
            </div>
          ) : (
            <div className={styles.items}>
              {items.map((item, index) => (
                <div key={`${item.id}-${item.size}-${item.color}-${index}`} className={styles.item}>
                  <div className={styles.itemImage}>
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className={styles.itemDetails}>
                    <div className={styles.itemHeader}>
                      <h3>{item.name}</h3>
                      <button onClick={() => removeFromCart(index)} className={styles.removeBtn} aria-label="Remover item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      </button>
                    </div>
                    <div className={styles.itemMeta}>
                      {item.size && <span>Tam: {item.size}</span>}
                      {item.color && <span>Cor: {item.color}</span>}
                    </div>
                    <div className={styles.itemFooter}>
                      <div className={styles.quantity}>
                        <button onClick={() => updateQuantity(index, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(index, item.quantity + 1)}>+</button>
                      </div>
                      <span className={styles.price}>{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <p className={styles.summaryNote}>Frete e descontos calculados no checkout.</p>
            <button 
              onClick={checkout} 
              disabled={isCheckingOut}
              className={`btn btn--primary btn--full btn--lg ${styles.checkoutBtn} ${isCheckingOut ? styles.loading : ''}`}
            >
              {isCheckingOut ? 'Processando...' : 'Finalizar Compra'}
            </button>
          </div>
        )}
      </motion.div>
    </>
    )}
    </AnimatePresence>
  );
}
