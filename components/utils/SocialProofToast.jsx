'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import styles from './SocialProofToast.module.css';

const CITIES = [
  'São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Curitiba',
  'Brasília', 'Salvador', 'Fortaleza', 'Porto Alegre',
  'Recife', 'Goiânia', 'Manaus', 'Campinas',
];

const PRODUCTS = [
  { name: 'Camiseta Goku Fusão', image: '/images/products/gokufusao.jpg' },
  { name: 'Camiseta Majin Vegeta', image: '/images/products/majinvegeta.jpg' },
  { name: 'Camiseta Itachi', image: '/images/products/itachi.jpg' },
  { name: 'Camiseta Toji', image: '/images/products/toji.jpg' },
  { name: 'Camiseta Broly', image: '/images/products/broly.jpg' },
  { name: 'Camiseta Rengoku', image: '/images/products/rengoku.jpg' },
  { name: 'Camiseta Gojo', image: '/images/products/gojoou.jpg' },
  { name: 'Camiseta Maki', image: '/images/products/maki.jpg' },
];

export default function SocialProofToast() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [notification, setNotification] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const generateNotification = useCallback(() => {
    const product = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    const city = CITIES[Math.floor(Math.random() * CITIES.length)];
    const minutesAgo = Math.floor(Math.random() * 15) + 1;
    return { ...product, city, minutesAgo };
  }, []);

  useEffect(() => {
    if (dismissed) return;

    // First notification after 12 seconds
    const initialDelay = setTimeout(() => {
      setNotification(generateNotification());
      setVisible(true);

      // Auto-hide after 5s
      setTimeout(() => setVisible(false), 5000);
    }, 12000);

    // Recurring every 20-35 seconds
    const interval = setInterval(() => {
      if (dismissed) return;
      setNotification(generateNotification());
      setVisible(true);
      setTimeout(() => setVisible(false), 5000);
    }, 20000 + Math.random() * 15000);

    return () => {
      clearTimeout(initialDelay);
      clearInterval(interval);
    };
  }, [dismissed, generateNotification]);

  if (dismissed || !notification || isMobile) return null;

  return (
    <div className={`${styles.toast} ${visible ? styles.visible : ''}`} role="status" aria-live="polite">
      <div className={styles.imageWrap}>
        <Image
          src={notification.image}
          alt={notification.name}
          width={52}
          height={52}
          className={styles.image}
        />
      </div>
      <div className={styles.info}>
        <p className={styles.text}>
          Alguém de <strong>{notification.city}</strong> comprou
        </p>
        <p className={styles.product}>{notification.name}</p>
        <p className={styles.time}>{notification.minutesAgo} min atrás</p>
      </div>
      <button
        className={styles.close}
        onClick={() => {
          setVisible(false);
          setDismissed(true);
        }}
        aria-label="Fechar notificação"
      >
        ✕
      </button>
    </div>
  );
}
