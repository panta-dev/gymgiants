'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const SizeGuideModal = dynamic(() => import('./SizeGuideModal'), { ssr: false });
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

      <SizeGuideModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
