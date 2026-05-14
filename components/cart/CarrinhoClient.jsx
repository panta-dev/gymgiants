'use client';

import { useState, useEffect } from 'react';
import { useCart } from './CartContext';
import { formatPrice } from '../../lib/utils';
import Link from 'next/link';
import ProductCarousel from '../home/ProductCarousel';
import styles from '../../app/carrinho/Carrinho.module.css';

export default function CarrinhoClient({ products }) {
  const { 
    items, 
    cartTotal, 
    removeFromCart, 
    updateQuantity, 
    checkout,
    isCheckingOut,
    addToCart
  } = useCart();

  const [recommendation, setRecommendation] = useState(null);
  const [recentlyViewedProducts, setRecentlyViewedProducts] = useState([]);

  const FREE_SHIPPING_THRESHOLD = 199;
  const missingForFreeShipping = FREE_SHIPPING_THRESHOLD - cartTotal;
  const progressToFreeShipping = Math.min((cartTotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  useEffect(() => {
    if (typeof window !== 'undefined' && products) {
      const viewedIds = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
      const cartItemIds = items.map(item => item.id);
      
      // Get recently viewed products that are NOT in the cart
      const viewed = products.filter(p => viewedIds.includes(p.id) && !cartItemIds.includes(p.id));
      setRecentlyViewedProducts(viewed);

      // Order Bump: pick a candidate from viewed or a default one not in cart
      let candidate = viewed.find(p => !cartItemIds.includes(p.id));
      if (!candidate) {
        candidate = products.find(p => !cartItemIds.includes(p.id));
      }
      setRecommendation(candidate);
    }
  }, [items, products]);

  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0' }}>
      <div style={{ marginBottom: 'var(--space-xl)' }}>
        <h1 className="text-h1">Seu Carrinho</h1>
        <p className="text-body-lg text-gray" style={{ marginTop: 'var(--space-xs)' }}>
          Confira os itens que você escolheu para dominar o treino.
        </p>
      </div>

      {items.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
          <p className="text-h3" style={{ marginBottom: 'var(--space-md)' }}>Seu carrinho está vazio.</p>
          <p className="text-body text-gray" style={{ marginBottom: 'var(--space-xl)' }}>
            Não deixe seu shape esperando. Adicione produtos e comece sua evolução!
          </p>
          <Link href="/loja" className="btn btn--primary btn--lg">
            Ir para a Loja
          </Link>
        </div>
      ) : (
        <>
          <div className={styles.layout}>
            {/* Items List */}
            <div className={styles.itemsSection}>
              {/* Shipping Bar */}
              <div className={styles.shippingBar}>
                {missingForFreeShipping > 0 ? (
                  <p>Faltam <strong>{formatPrice(missingForFreeShipping)}</strong> para ganhar <strong>Frete Grátis</strong></p>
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

              <div className={styles.itemsList}>
                {items.map((item, index) => (
                  <div key={`${item.id}-${item.size}-${item.color}-${index}`} className={styles.item}>
                    <div className={styles.itemImage}>
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className={styles.itemDetails}>
                      <div className={styles.itemHeader}>
                        <Link href={`/produto/${item.slug}`} className={styles.itemName}>
                          {item.name}
                        </Link>
                        <button onClick={() => removeFromCart(index)} className={styles.removeBtn} aria-label="Remover item">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        </button>
                      </div>
                      <div className={styles.itemMeta}>
                        {item.size && <span>Tamanho: <strong>{item.size.toUpperCase()}</strong></span>}
                        {item.color && <span>Cor: <strong>{item.color.charAt(0).toUpperCase() + item.color.slice(1)}</strong></span>}
                      </div>
                      <div className={styles.itemFooter}>
                        <div className={styles.quantity}>
                          <button onClick={() => updateQuantity(index, item.quantity - 1)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(index, item.quantity + 1)}>+</button>
                        </div>
                        <div className={styles.priceInfo}>
                          <span className={styles.price}>{formatPrice(item.price * item.quantity)}</span>
                          {item.quantity > 1 && (
                            <span className={styles.unitPrice}>{formatPrice(item.price)} cada</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Bump (Desktop and Mobile) */}
              {recommendation && (
                <div className={styles.orderBump}>
                  <h4 className={styles.bumpTitle}>Compre junto e economize:</h4>
                  <div className={styles.bumpProduct}>
                    <div className={styles.bumpImage}>
                      <img src={recommendation.images?.[0]} alt={recommendation.name} />
                    </div>
                    <div className={styles.bumpDetails}>
                      <Link href={`/produto/${recommendation.slug}`} className={styles.bumpName}>
                        {recommendation.name}
                      </Link>
                      <span className={styles.bumpPrice}>{formatPrice(recommendation.price)}</span>
                      <button 
                        className="btn btn--secondary btn--sm"
                        onClick={() => {
                          addToCart(recommendation, { 
                            size: recommendation.sizes?.[0] || 'm', 
                            color: recommendation.colors?.[0] || 'preto', 
                            quantity: 1 
                          });
                        }}
                      >
                        + Adicionar
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className={styles.summarySection}>
              <div className={styles.summaryCard}>
                <h2 className="text-h3" style={{ marginBottom: 'var(--space-lg)' }}>Resumo do Pedido</h2>
                
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Frete</span>
                  <span>{missingForFreeShipping > 0 ? 'Calculado no checkout' : 'Grátis'}</span>
                </div>
                
                <div className={styles.divider} />
                
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Total</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                
                <p className={styles.note}>
                  Descontos e opções de parcelamento serão exibidos na próxima etapa.
                </p>

                <button 
                  onClick={checkout} 
                  disabled={isCheckingOut}
                  className={`btn btn--primary btn--full btn--lg ${isCheckingOut ? styles.loading : ''}`}
                  style={{ marginTop: 'var(--space-md)' }}
                >
                  {isCheckingOut ? 'Processando...' : 'Finalizar Compra'}
                </button>

                <Link href="/loja" className="btn btn--outline btn--full btn--lg" style={{ marginTop: 'var(--space-sm)' }}>
                  Continuar Comprando
                </Link>
              </div>
            </div>
          </div>

          {/* Recently Viewed */}
          {recentlyViewedProducts.length > 0 && (
            <div style={{ marginTop: 'var(--space-3xl)' }}>
              <ProductCarousel title="Vistos Recentemente" products={recentlyViewedProducts} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
