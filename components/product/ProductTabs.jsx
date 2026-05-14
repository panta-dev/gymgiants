'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ProductTabs.module.css';

const TABS = [
  { id: 'description', label: 'Descrição' },
  { id: 'info', label: 'Informações' },
  { id: 'reviews', label: 'Avaliações' },
];

const REVIEWS = [
  { name: 'João S.', rating: 5, text: 'Qualidade absurda! O tecido é muito confortável e o caimento é perfeito.', date: '12/04/2026' },
  { name: 'Pedro R.', rating: 5, text: 'As estampas são impecáveis. Material de primeira qualidade.', date: '08/04/2026' },
  { name: 'Lucas M.', rating: 5, text: 'Entrega super rápida e o atendimento foi nota 10!', date: '02/04/2026' },
  { name: 'Felipe A.', rating: 4, text: 'Camiseta branca não é transparente, ótimo material. Só achei o tamanho um pouco grande.', date: '28/03/2026' },
];

function StarRating({ rating }) {
  return (
    <div className={styles.stars}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i <= rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductTabs({ product }) {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <div className={styles.container}>
      {/* Tab Headers */}
      <div className={styles.tabList} role="tablist">
        {TABS.map(tab => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            {tab.id === 'reviews' && (
              <span className={styles.reviewCount}>{REVIEWS.length}</span>
            )}
          </button>
        ))}
        <div
          className={styles.tabIndicator}
          style={{
            transform: `translateX(${TABS.findIndex(t => t.id === activeTab) * 100}%)`,
            width: `${100 / TABS.length}%`,
          }}
        />
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className={styles.tabContent}
          role="tabpanel"
        >
          {activeTab === 'description' && (
            <div className={styles.description}>
              <p>{product.description}</p>
            </div>
          )}

          {activeTab === 'info' && (
            <div className={styles.infoGrid}>
              <div className={styles.infoBlock}>
                <h4>Composição</h4>
                <ul>
                  <li>100% Algodão penteado premium</li>
                  <li>Gramatura: 160g/m²</li>
                  <li>Estampa em DTF de alta resolução</li>
                  <li>Gola reforçada com ribana</li>
                </ul>
              </div>
              <div className={styles.infoBlock}>
                <h4>Cuidados</h4>
                <ul>
                  <li>Lavar à máquina com água fria</li>
                  <li>Não usar alvejante</li>
                  <li>Secar à sombra do avesso</li>
                  <li>Passar em temperatura baixa</li>
                </ul>
              </div>
              <div className={styles.infoBlock}>
                <h4>Medidas (cm)</h4>
                <table className={styles.sizeTable}>
                  <thead>
                    <tr>
                      <th>Tam.</th>
                      <th>Largura</th>
                      <th>Comprimento</th>
                      <th>Manga</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>P</td><td>46</td><td>67</td><td>19</td></tr>
                    <tr><td>M</td><td>50</td><td>70</td><td>20</td></tr>
                    <tr><td>G</td><td>54</td><td>73</td><td>21</td></tr>
                    <tr><td>GG</td><td>58</td><td>76</td><td>22</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className={styles.reviewsSection}>
              <div className={styles.reviewsSummary}>
                <div className={styles.avgScore}>
                  <span className={styles.avgNumber}>4.8</span>
                  <StarRating rating={5} />
                  <span className={styles.avgCount}>{REVIEWS.length} avaliações</span>
                </div>
              </div>
              <div className={styles.reviewList}>
                {REVIEWS.map((review, i) => (
                  <div key={i} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewAuthor}>
                        <div className={styles.avatar}>{review.name[0]}</div>
                        <div>
                          <strong>{review.name}</strong>
                          <span className={styles.reviewDate}>{review.date}</span>
                        </div>
                      </div>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className={styles.reviewText}>{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
