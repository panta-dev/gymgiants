'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './SizeSelector.module.css';

export default function SizeSelector({ sizes, selectedSize, onSelect }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!sizes || sizes.length === 0) return null;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.label}>Tamanho: <strong>{selectedSize ? selectedSize.toUpperCase() : 'Selecione'}</strong></span>
        <button className={styles.guideBtn} onClick={() => setIsModalOpen(true)}>📏 Guia de tamanhos</button>
      </div>
      <div className={styles.grid}>
        {sizes.map(size => (
          <button
            key={size}
            className={`${styles.btn} ${selectedSize === size ? styles.active : ''}`}
            onClick={() => onSelect(size)}
            aria-pressed={selectedSize === size}
          >
            {size.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div 
              className={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              className={styles.modal}
              initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              transition={{ type: 'spring', damping: 20 }}
            >
              <div className={styles.modalHeader}>
                <h3>Guia de Tamanhos</h3>
                <button onClick={() => setIsModalOpen(false)} className={styles.closeBtn}>&times;</button>
              </div>
              <div className={styles.modalBody}>
                <p className={styles.note}>
                  Nossas peças possuem modelagem <strong>Oversized</strong>. Se preferir um caimento mais justo, recomendamos escolher um tamanho menor que o de costume.
                </p>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Tamanho</th>
                      <th>Comprimento (cm)</th>
                      <th>Largura (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>M</td>
                      <td>74</td>
                      <td>56</td>
                    </tr>
                    <tr>
                      <td>G</td>
                      <td>76</td>
                      <td>58</td>
                    </tr>
                    <tr>
                      <td>GG</td>
                      <td>78</td>
                      <td>61</td>
                    </tr>
                  </tbody>
                </table>
                <p className={styles.asterisk}>* Pode haver uma variação de até 2cm para mais ou para menos.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
