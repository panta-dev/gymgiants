'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageGallery from './ImageGallery';
import SizeSelector from './SizeSelector';
import ColorSelector from './ColorSelector';
import ProductTabs from './ProductTabs';
import StickyBuyBar from './StickyBuyBar';
import { useCart } from '../cart/CartContext';
import { formatPrice } from '../../lib/utils';
import styles from './ProductDetails.module.css';

export default function ProductDetails({ product }) {
  const [size, setSize] = useState(product.sizes?.[0] || '');
  const [color, setColor] = useState(product.colors?.[0] || '');
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const { addToCart, checkout } = useCart();

  useEffect(() => {
    // Save to recently viewed
    if (typeof window !== 'undefined') {
      const viewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
      if (!viewed.includes(product.id)) {
        viewed.push(product.id);
        // Keep only the last 5 viewed products
        if (viewed.length > 5) viewed.shift();
        localStorage.setItem('recentlyViewed', JSON.stringify(viewed));
      }
    }
  }, [product.id]);
  
  const handleAddToCart = () => {
    if (product.sizes?.length > 0 && !size) {
      setSizeError(true);
      return;
    }
    if (product.colors?.length > 0 && !color) {
      alert('Por favor, selecione uma cor.');
      return;
    }
    
    setIsAdding(true);
    
    // Simulate a brief delay for "premium feel" feedback
    setTimeout(() => {
      addToCart(product, { size, color, quantity: 1 });
      setIsAdding(false);
      setAdded(true);
      
      setTimeout(() => setAdded(false), 2000);
    }, 400);
  };

  const handleBuyNow = () => {
    if (product.sizes?.length > 0 && !size) {
      setSizeError(true);
      return;
    }
    if (product.colors?.length > 0 && !color) {
      alert('Por favor, selecione uma cor.');
      return;
    }
    // Add to cart and open drawer (handled by addToCart)
    addToCart(product, { size, color, quantity: 1 });
  };

  return (
    <div className={styles.container}>
      <div className={styles.galleryCol}>
        <ImageGallery images={product.images} altText={product.name} />
      </div>
      
      <div className={styles.infoCol}>
        <nav className={styles.breadcrumb}>
          <span>Início</span> &gt; <span>{product.collection.replace('-', ' ')}</span> &gt; <span>{product.name}</span>
        </nav>
        
        <h1 className={styles.title}>{product.name}</h1>
        
        <div className={styles.prices}>
          {product.compareAtPrice > product.price && (
            <span className={styles.originalPrice}>{formatPrice(product.compareAtPrice)}</span>
          )}
          <span className={styles.price}>{formatPrice(product.price)}</span>
        </div>
        
        <p className={styles.installment}>ou 10x de {formatPrice(product.price / 10)} sem juros</p>
        
        {/* Scarcity Message */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px', 
          fontSize: '0.9rem', 
          color: '#ff4d4d', 
          margin: '12px 0',
          background: 'rgba(255, 77, 77, 0.1)',
          padding: '8px 12px',
          borderRadius: '4px',
          border: '1px solid rgba(255, 77, 77, 0.2)'
        }}>
          <span>🔥</span> <span><strong>Alta demanda:</strong> Mais de 15 pessoas estão de olho neste produto agora.</span>
        </div>
        
        <div className={styles.selectors}>
          <ColorSelector colors={product.colors} selectedColor={color} onSelect={setColor} />
          <div style={{ position: 'relative' }}>
            <SizeSelector sizes={product.sizes} selectedSize={size} onSelect={(s) => { setSize(s); setSizeError(false); }} />
            {sizeError && (
              <motion.span 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ 
                  color: '#ff4d4d', 
                  fontSize: '0.8rem', 
                  position: 'absolute', 
                  bottom: '-18px', 
                  left: '0' 
                }}
              >
                Por favor, selecione um tamanho
              </motion.span>
            )}
          </div>
        </div>
        
        {/* data-buy-buttons is used by StickyBuyBar IntersectionObserver */}
        <div className={styles.actions} data-buy-buttons>
          <button 
            className={`btn btn--secondary btn--full btn--lg ${added ? styles.btnSuccess : ''}`} 
            onClick={handleAddToCart}
            disabled={isAdding}
            style={{ overflow: 'hidden', position: 'relative' }}
          >
            <AnimatePresence mode="wait">
              {isAdding ? (
                <motion.span
                  key="adding"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                >
                  Adicionando...
                </motion.span>
              ) : added ? (
                <motion.span
                  key="added"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                >
                  ✓ Adicionado!
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                >
                  Adicionar ao Carrinho
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button className="btn btn--primary btn--full btn--lg" onClick={handleBuyNow}>
            Comprar Agora
          </button>
        </div>
        
        <div className={styles.trustInfo}>
          <div className={styles.trustItem}>
            <span>🚚</span> Frete grátis acima de R$199
          </div>
          <div className={styles.trustItem}>
            <span>🔄</span> Primeira troca grátis em 7 dias
          </div>
          <div className={styles.trustItem}>
            <span>🔒</span> Compra 100% segura
          </div>
        </div>
        
        <ProductTabs product={product} />
      </div>

      {/* Sticky buy bar for mobile */}
      <StickyBuyBar product={product} size={size} color={color} onBuy={handleBuyNow} />
    </div>
  );
}
