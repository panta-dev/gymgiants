'use client';

import { useState, useEffect, useRef } from 'react';
import { useCart } from '../cart/CartContext';
import { formatPrice } from '../../lib/utils';
import styles from './StickyBuyBar.module.css';

export default function StickyBuyBar({ product, size, color, onBuy }) {
  const [isVisible, setIsVisible] = useState(false);
  const observerTarget = useRef(null);

  useEffect(() => {
    // Watch for when the original buttons section scrolls out of view
    const buttonsEl = document.querySelector('[data-buy-buttons]');
    if (!buttonsEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: '-60px 0px 0px 0px' }
    );

    observer.observe(buttonsEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`${styles.bar} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.productInfo}>
        <span className={styles.name}>{product.name}</span>
        <span className={styles.price}>{formatPrice(product.price)}</span>
      </div>
      <button
        className={styles.buyBtn}
        onClick={onBuy}
      >
        Comprar
      </button>
    </div>
  );
}
