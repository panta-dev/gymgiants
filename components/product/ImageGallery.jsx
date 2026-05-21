'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './ImageGallery.module.css';

export default function ImageGallery({ images, altText = 'Produto', selectedImage }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (selectedImage) {
      const idx = images.findIndex(img => 
        img.toLowerCase().trim() === selectedImage.toLowerCase().trim()
      );
      if (idx !== -1) {
        setActiveIndex(idx);
      }
    }
  }, [selectedImage, images]);

  if (!images || images.length === 0) {
    return <div className={styles.placeholder} />;
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrap}>
        <Image 
          src={images[activeIndex]} 
          alt={`${altText} - Vista ${activeIndex + 1}`} 
          fill
          className={styles.mainImage}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={true}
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
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                <Image src={img} alt="" fill className={styles.thumbImage} sizes="10vw" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
