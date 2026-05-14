import { memo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '../../lib/utils';

function ProductCard({ product }) {
  const isAvailable = product.variants && product.variants.length > 0;
  
  return (
    <div className="product-card">
      <div className="product-card__image-wrap">
        {product.isNew && <span className="badge badge--new product-card__badge">NOVO</span>}
        {!product.isNew && product.compareAtPrice > product.price && (
          <span className="badge badge--sale product-card__badge">
            -{Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
          </span>
        )}
        
        <Link href={`/produto/${product.slug}`}>
          {product.images?.[0] ? (
            <Image 
              src={product.images[0]} 
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="product-card__image"
            />
          ) : (
            <div className="product-card__image" style={{ background: '#f5f5f5' }} />
          )}
        </Link>


      </div>

      <div className="product-card__info">
        <div className="product-card__collection">
          {product.collection.replace('-', ' ').toUpperCase()}
        </div>
        <Link href={`/produto/${product.slug}`}>
          <h3 className="product-card__name">{product.name}</h3>
        </Link>
        
        {/* Estrelas de Avaliação */}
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
