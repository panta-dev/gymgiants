'use client';

import styles from './SizeSelector.module.css';

export default function SizeSelector({ sizes, selectedSize, onSelect }) {
  if (!sizes || sizes.length === 0) return null;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.label}>Tamanho: <strong>{selectedSize || 'Selecione'}</strong></span>
        <button className={styles.guideBtn}>📏 Guia de tamanhos</button>
      </div>
      <div className={styles.grid}>
        {sizes.map(size => (
          <button
            key={size}
            className={`${styles.btn} ${selectedSize === size ? styles.active : ''}`}
            onClick={() => onSelect(size)}
            aria-pressed={selectedSize === size}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
