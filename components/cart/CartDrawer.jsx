'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from './CartContext';
import { formatPrice } from '../../lib/utils';
import Link from 'next/link';
import productsData from '../../data/products.json';
import styles from './CartDrawer.module.css';

/* ── Animation variants ── */
const drawerVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', stiffness: 380, damping: 38, mass: 0.8 },
  },
  exit: {
    x: '100%',
    transition: { type: 'spring', stiffness: 420, damping: 42, mass: 0.7 },
  },
};

const overlayVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.18, ease: 'easeOut' } },
  exit:    { opacity: 0, transition: { duration: 0.18, ease: 'easeIn' } },
};

const itemVariants = {
  hidden:  { opacity: 0, x: 24, scale: 0.97 },
  visible: { opacity: 1, x: 0,  scale: 1, transition: { type: 'spring', stiffness: 400, damping: 34 } },
  exit:    { opacity: 0, x: -20, scale: 0.96, transition: { duration: 0.16, ease: 'easeIn' } },
};

export default function CartDrawer() {
  const {
    items,
    isOpen,
    cartTotal,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    checkout,
    isCheckingOut,
    addToCart,
  } = useCart();

  const [recommendation, setRecommendation] = useState(null);
  const [clearing, setClearing] = useState(false);

  const FREE_SHIPPING_THRESHOLD = 199;
  const progress = Math.min((cartTotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const missing = FREE_SHIPPING_THRESHOLD - cartTotal;

  useEffect(() => {
    if (!isOpen) return;
    const viewedIds = JSON.parse(
      typeof window !== 'undefined' ? localStorage.getItem('recentlyViewed') || '[]' : '[]'
    );
    const cartIds = items.map(i => i.id);
    const candidateId = viewedIds.find(id => !cartIds.includes(id));
    const rec = candidateId
      ? productsData.products.find(p => p.id === candidateId)
      : productsData.products.find(p => !cartIds.includes(p.id));
    setRecommendation(rec || null);
  }, [isOpen, items]);

  const handleClearCart = () => {
    setClearing(true);
    setTimeout(() => {
      clearCart();
      setClearing(false);
    }, 120);
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className={styles.overlay}
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeCart}
            aria-label="Fechar carrinho"
          />

          {/* Drawer panel */}
          <motion.div
            className={styles.drawer}
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Carrinho de compras"
          >
            {/* Header */}
            <div className={styles.header}>
              <div className={styles.headerLeft}>
                <h2>Carrinho</h2>
                {items.length > 0 && (
                  <span className={styles.itemCount}>{items.length} {items.length === 1 ? 'item' : 'itens'}</span>
                )}
              </div>
              <div className={styles.headerRight}>
                {items.length > 0 && (
                  <button
                    onClick={handleClearCart}
                    className={styles.clearBtn}
                    aria-label="Limpar carrinho"
                    title="Limpar carrinho"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                    Limpar
                  </button>
                )}
                <button onClick={closeCart} className={styles.closeBtn} aria-label="Fechar">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Free shipping bar */}
            <AnimatePresence>
              {items.length > 0 && (
                <motion.div
                  className={styles.shippingBar}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                  <p>
                    {missing > 0
                      ? <>Faltam <strong>{formatPrice(missing)}</strong> para <strong>Frete Grátis</strong></>
                      : <>🎉 Você ganhou <strong>Frete Grátis!</strong></>
                    }
                  </p>
                  <div className={styles.progressBar}>
                    <motion.div
                      className={styles.progressFill}
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ type: 'spring', stiffness: 200, damping: 30 }}
                      style={{ backgroundColor: progress === 100 ? 'var(--color-success)' : 'var(--color-primary)' }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Body */}
            <div className={styles.body}>
              {items.length === 0 ? (
                <motion.div
                  className={styles.empty}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  <span className={styles.emptyIcon}>🛒</span>
                  <p>Seu carrinho está vazio.</p>
                  <button onClick={closeCart} className="btn btn--outline btn--lg">
                    Continuar Comprando
                  </button>
                </motion.div>
              ) : (
                <div className={styles.items}>
                  <AnimatePresence initial={false} mode="popLayout">
                    {items.map((item, index) => (
                      <motion.div
                        key={`${item.id}-${item.size}-${item.color}-${index}`}
                        className={styles.item}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        layout
                      >
                        <div className={styles.itemImage}>
                          <img src={item.image} alt={item.name} loading="lazy" />
                        </div>
                        <div className={styles.itemDetails}>
                          <div className={styles.itemHeader}>
                            <h3>{item.name}</h3>
                            <button
                              onClick={() => removeFromCart(index)}
                              className={styles.removeBtn}
                              aria-label="Remover item"
                            >
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                              </svg>
                            </button>
                          </div>
                          <div className={styles.itemMeta}>
                            {item.size && <span>Tam: <strong>{item.size.toUpperCase()}</strong></span>}
                            {item.color && <span>Cor: <strong>{item.color.charAt(0).toUpperCase() + item.color.slice(1)}</strong></span>}
                          </div>
                          <div className={styles.itemFooter}>
                            <div className={styles.quantity}>
                              <button onClick={() => updateQuantity(index, item.quantity - 1)} aria-label="Diminuir">−</button>
                              <span>{item.quantity}</span>
                              <button onClick={() => updateQuantity(index, item.quantity + 1)} aria-label="Aumentar">+</button>
                            </div>
                            <span className={styles.price}>{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Order bump */}
                  {recommendation && (
                    <motion.div
                      className={styles.orderBump}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15, duration: 0.22, ease: 'easeOut' }}
                    >
                      <h4 className={styles.bumpTitle}>⚡ Compre junto:</h4>
                      <div className={styles.bumpProduct}>
                        <div className={styles.bumpImage}>
                          <img src={recommendation.images?.[0]} alt={recommendation.name} loading="lazy" />
                        </div>
                        <div className={styles.bumpDetails}>
                          <span className={styles.bumpName}>{recommendation.name}</span>
                          <span className={styles.bumpPrice}>{formatPrice(recommendation.price)}</span>
                          <button
                            className={styles.addBtn}
                            onClick={() => addToCart(recommendation, {
                              size: recommendation.sizes?.[0] || 'm',
                              color: recommendation.colors?.[0] || 'preto',
                              quantity: 1,
                            })}
                          >
                            + Adicionar
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <AnimatePresence>
              {items.length > 0 && (
                <motion.div
                  className={styles.footer}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <motion.span
                      key={cartTotal}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      {formatPrice(cartTotal)}
                    </motion.span>
                  </div>
                  <p className={styles.summaryNote}>Frete e descontos calculados no checkout.</p>
                  <Link
                    href="/carrinho"
                    onClick={closeCart}
                    className="btn btn--outline btn--full btn--lg"
                    style={{ marginBottom: 'var(--space-sm)', display: 'flex', justifyContent: 'center' }}
                  >
                    Ver Carrinho
                  </Link>
                  <button
                    onClick={checkout}
                    disabled={isCheckingOut}
                    className={`btn btn--primary btn--full btn--lg ${styles.checkoutBtn} ${isCheckingOut ? styles.loading : ''}`}
                  >
                    {isCheckingOut ? (
                      <span className={styles.loadingDots}>Processando<span>.</span><span>.</span><span>.</span></span>
                    ) : 'Finalizar Compra →'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
