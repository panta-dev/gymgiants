'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageGallery from './ImageGallery';
import SizeSelector from './SizeSelector';
import ColorSelector from './ColorSelector';
import ProductTabs from './ProductTabs';
import StickyBuyBar from './StickyBuyBar';
import ReviewsSection from './ReviewsSection';
import { useCart } from '../cart/CartContext';
import { formatPrice } from '../../lib/utils';
import styles from './ProductDetails.module.css';

export default function ProductDetails({ product }) {
  const [size, setSize] = useState(product.sizes?.[0] || '');
  const [color, setColor] = useState(product.colors?.[0] || '');
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const { addToCart, checkout, openCart } = useCart();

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
    // Add to cart and open drawer
    addToCart(product, { size, color, quantity: 1 });
    openCart();
  };

  return (
    <>
    <div className={styles.container}>
      <div className={styles.galleryCol}>
        <ImageGallery 
          images={product.images} 
          altText={product.name} 
          selectedImage={product.variants?.find(
            v => v.color?.toLowerCase().trim() === color?.toLowerCase().trim()
          )?.image}
        />
      </div>
      
      <div className={styles.infoCol}>
        <nav className={styles.breadcrumb}>
          <span>Início</span> &gt; <span>{product.collection.replace('-', ' ')}</span> &gt; <span>{product.name}</span>
        </nav>
        
        <h1 className={styles.title}>{product.name}</h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', color: '#F59E0B' }}>
            {[1, 2, 3, 4, 5].map(i => (
              <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i <= 4 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>
          <span style={{ fontSize: '0.875rem', color: '#6B7280' }}>(4.8/5 - 30 avaliações)</span>
        </div>
        
        <div className={styles.prices}>
          {product.compareAtPrice > product.price && (
            <span className={styles.originalPrice}>{formatPrice(product.compareAtPrice)}</span>
          )}
          <span className={styles.price}>{formatPrice(product.price)}</span>
        </div>
        
        <p className={styles.installment}>ou 10x de {formatPrice(product.price / 10)} sem juros</p>
        

        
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
        
        <div className={styles.trustGrid}>
          <div className={styles.trustCard}>
            <div className={styles.trustIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11"/><path d="M14 18h1"/><path d="M14 14h6.5a2.5 2.5 0 0 1 2.5 2.5v1.5a2 2 0 0 1-2 2H19"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
            </div>
            <div className={styles.trustText}>
              <strong>Frete Grátis</strong>
              <span>Acima de R$199</span>
            </div>
          </div>
          
          <div className={styles.trustCard}>
            <div className={styles.trustIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
            </div>
            <div className={styles.trustText}>
              <strong>Troca Grátis</strong>
              <span>Primeira troca em 7 dias</span>
            </div>
          </div>
          
          <div className={styles.trustCard}>
            <div className={styles.trustIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l7-2a1 1 0 0 1 .48 0l7 2a1 1 0 0 1 .76.97z"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <div className={styles.trustText}>
              <strong>Compra Segura</strong>
              <span>Seus dados 100% protegidos</span>
            </div>
          </div>
        </div>
        
        <ProductTabs product={product} />
      </div>

      {/* Sticky buy bar for mobile */}
      <StickyBuyBar product={product} size={size} color={color} onBuy={handleBuyNow} />
    </div>
    <div className="container">
      <ReviewsSection />
    </div>
    </>
  );
}
