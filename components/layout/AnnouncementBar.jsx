'use client';

import { useState, useEffect } from 'react';
import styles from './AnnouncementBar.module.css';

const MESSAGES = [
  { 
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11"/><path d="M14 18h1"/><path d="M14 14h6.5a2.5 2.5 0 0 1 2.5 2.5v1.5a2 2 0 0 1-2 2H19"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>,
    text: 'FRETE GRÁTIS em compras acima de R$199', 
    highlight: 'FRETE GRÁTIS' 
  },
  { 
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.5-4.5 2-4.5 2.5 0 2 1.5 3.5 3 .5 1 .5 2 .5 3 0 .5 0 1 .5 1.5s1.5 1 2 2.5c.5 1.5.5 3.5-1 5-1.5 1.5-3.5 2-5 2-2.5 0-4.5-1.5-4.5-4.5z"/></svg>,
    text: '10% OFF na primeira compra — use: GIANTS10', 
    highlight: 'GIANTS10' 
  },
  { 
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>,
    text: 'Troque grátis em até 7 dias', 
    highlight: 'grátis' 
  },
  { 
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>,
    text: 'Parcele em até 10x sem juros', 
    highlight: 'sem juros' 
  },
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
          <span className={styles.icon}>{MESSAGES[current].icon}</span>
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
