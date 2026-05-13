'use client';

import { useState, useEffect } from 'react';
import styles from './AnnouncementBar.module.css';

const MESSAGES = [
  { text: '🚚 FRETE GRÁTIS em compras acima de R$199', highlight: 'FRETE GRÁTIS' },
  { text: '🔥 10% OFF na primeira compra — use: GIANTS10', highlight: 'GIANTS10' },
  { text: '🔄 Troque grátis em até 7 dias', highlight: 'grátis' },
  { text: '💳 Parcele em até 10x sem juros', highlight: 'sem juros' },
];

export default function AnnouncementBar({ className }) {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setCurrent(prev => (prev + 1) % MESSAGES.length);
        setFading(false);
      }, 300);
    }, 4000);
    return () => clearInterval(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`${styles.bar} ${className || ''}`} id="announcement-bar">
      <div className={styles.content}>
        <p className={`${styles.message} ${fading ? styles.fading : ''}`}>
          {MESSAGES[current].text}
        </p>
      </div>
      <button
        className={styles.close}
        onClick={() => setVisible(false)}
        aria-label="Fechar barra de anúncio"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
