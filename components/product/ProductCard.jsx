import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '../../lib/utils';

export default function ProductCard({ product }) {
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

        {isAvailable && (
          <div className="product-card__quick-add">
            <Link href={`/produto/${product.slug}`} className="btn btn--white btn--full btn--sm">
              Ver Detalhes
            </Link>
          </div>
        )}
      </div>

      <div className="product-card__info">
        <div className="product-card__collection">
          {product.collection.replace('-', ' ').toUpperCase()}
        </div>
        <Link href={`/produto/${product.slug}`}>
          <h3 className="product-card__name">{product.name}</h3>
        </Link>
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
