'use client';

import Image from 'next/image';
import styles from './InstaFeed.module.css';

// Placeholder images for Instagram Feed
const FEED_IMAGES = [
  '/insta/insta1.png',
  '/insta/insta2.png',
  '/insta/insta3.png',
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1526506114642-54eff3143c16?q=80&w=600&auto=format&fit=crop',
];

export default function InstaFeed() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">@gymgiantscorp</h2>
          <p className="section__subtitle">Acompanhe as novidades e marque a gente no seu treino.</p>
          <a href="https://instagram.com/gymgiantscorp" target="_blank" rel="noopener noreferrer" className="section__link">
            Siga no Instagram
          </a>
        </div>

        <div className={styles.grid}>
          {FEED_IMAGES.map((img, idx) => (
            <a 
              key={idx} 
              href="https://instagram.com/gymgiantscorp" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.item}
              aria-label={`Ver post ${idx + 1} no Instagram`}
            >
              <Image 
                src={img} 
                alt={`Instagram feed ${idx + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className={styles.image}
              />
              <div className={styles.overlay}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
