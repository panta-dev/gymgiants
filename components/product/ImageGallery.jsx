'use client';

import { useState } from 'react';
import styles from './ImageGallery.module.css';

export default function ImageGallery({ images, altText = 'Produto' }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) {
    return <div className={styles.placeholder} />;
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrap}>
        <img 
          src={images[activeIndex]} 
          alt={`${altText} - Vista ${activeIndex + 1}`} 
          className={styles.mainImage}
        />
        {/* Placeholder for zoom on hover functionality if needed later */}
      </div>
      
      {images.length > 1 && (
        <div className={styles.thumbnails}>
          {images.map((img, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`${styles.thumbBtn} ${idx === activeIndex ? styles.active : ''}`}
              aria-label={`Ver imagem ${idx + 1}`}
            >
              <img src={img} alt="" className={styles.thumbImage} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
