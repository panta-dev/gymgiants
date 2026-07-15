'use client';

import { memo, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '../../lib/utils';
import { useCart } from '../cart/CartContext';
import styles from './ProductCard.module.css';

function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState(null);
  const [added, setAdded] = useState(false);
  const [needsSize, setNeedsSize] = useState(false);
  const [flyDot, setFlyDot] = useState(false);
  const cardRef = useRef(null);
  const { addToCart } = useCart();

  const isAvailable = product.variants && product.variants.length > 0;
  const sizes = product.sizes || [];
  const hasSecondImage = product.images?.length > 1;

  const handleSizeClick = (e, size) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedSize(size);
    setNeedsSize(false);
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!selectedSize && sizes.length > 0) {
      setNeedsSize(true);
      setTimeout(() => setNeedsSize(false), 800);
      return;
    }

    const sizeToUse = selectedSize || sizes[0] || 'M';

    // Use the CartContext's addToCart(product, variant) signature
    addToCart(product, {
      size: sizeToUse,
      color: product.colors?.[0] || '',
      quantity: 1,
    });

    setAdded(true);
    // Mobile: trigger flying dot animation
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setFlyDot(true);
      setTimeout(() => setFlyDot(false), 900);
    }
    setTimeout(() => {
      setAdded(false);
      setSelectedSize(null);
    }, 2000);
  };

  return (
    <div
      ref={cardRef}
      className={`product-card ${styles.card}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setSelectedSize(null); setNeedsSize(false); }}
    >
      {/* Mobile fly-to-cart animation */}
      {flyDot && (
        <span className={styles.flyDot} aria-hidden="true" />
      )}
      <div className="product-card__image-wrap">
        {product.isNew && <span className="badge badge--new product-card__badge">NOVO</span>}
        {!product.isNew && product.compareAtPrice > product.price && (
          <span className="badge badge--sale product-card__badge">
            -{Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
          </span>
        )}

        <Link href={`/produto/${product.slug}`} tabIndex={-1}>
          {/* Primary image */}
          {product.images?.[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={`product-card__image ${styles.imgPrimary} ${hovered && hasSecondImage ? styles.imgPrimaryHidden : ''}`}
            />
          ) : (
            <div className="product-card__image" style={{ background: '#f5f5f5' }} />
          )}

          {/* Secondary image on hover */}
          {hasSecondImage && (
            <Image
              src={product.images[1]}
              alt={`${product.name} — verso`}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={`product-card__image ${styles.imgSecondary} ${hovered ? styles.imgSecondaryVisible : ''}`}
            />
          )}
        </Link>

        {/* Quick Add overlay — only on hover */}
        {isAvailable && (
          <div className={`${styles.quickAdd} ${hovered ? styles.quickAddVisible : ''}`}>
            {sizes.length > 0 && (
              <div className={`${styles.sizeRow} ${needsSize ? styles.sizeRowShake : ''}`}>
                {sizes.map(size => (
                  <button
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                    onClick={(e) => handleSizeClick(e, size)}
                    aria-label={`Tamanho ${size.toUpperCase()}`}
                  >
                    {size.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
            <button
              className={`${styles.addBtn} ${added ? styles.addBtnDone : ''} ${needsSize ? styles.addBtnWarn : ''}`}
              onClick={handleQuickAdd}
            >
              {added
                ? '✓ Adicionado!'
                : needsSize
                ? '↑ Escolha um tamanho'
                : selectedSize
                ? `Adicionar — ${selectedSize.toUpperCase()}`
                : sizes.length > 0
                ? 'Selecione o tamanho'
                : 'Adicionar ao Carrinho'}
            </button>
          </div>
        )}
      </div>

      <div className="product-card__info">
        <div className="product-card__collection">
          {(product.collection || '').replace('-', ' ').toUpperCase()}
        </div>
        <Link href={`/produto/${product.slug}`}>
          <h3 className="product-card__name">{product.name}</h3>
        </Link>

        {/* Stars */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2px', marginBottom: '8px', color: '#F59E0B' }}>
          {[1, 2, 3, 4, 5].map(i => (
            <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i <= 4 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          ))}
          <span style={{ fontSize: '0.75rem', color: '#6B7280', marginLeft: '4px' }}>4.8</span>
        </div>

        <div className="product-card__prices">
          {product.compareAtPrice > product.price && (
            <span className="product-card__price--original">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
          <span className="product-card__price">
            {formatPrice(product.price)}
          </span>
        </div>
        <div className="product-card__installment">
          ou 10x de {formatPrice(product.price / 10)}
        </div>
      </div>
    </div>
  );
}

export default memo(ProductCard);
