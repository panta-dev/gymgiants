'use client';

import { useState, useEffect } from 'react';
import styles from './WhatsAppButton.module.css';

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const PHONE = '5511999999999'; // Trocar pelo número real
  const MESSAGE = encodeURIComponent('Olá! Tenho uma dúvida sobre um produto da Gym Giants.');
  const LINK = `https://wa.me/${PHONE}?text=${MESSAGE}`;

  useEffect(() => {
    // Aparece após 3s ou após rolar 300px
    const timer = setTimeout(() => setVisible(true), 3000);
    const onScroll = () => {
      if (window.scrollY > 300) setVisible(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={styles.wrapper}>
      {showTooltip && (
        <div className={styles.tooltip}>
          Fale conosco no WhatsApp! 👋
        </div>
      )}
      <a
        href={LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.btn}
        aria-label="Falar no WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <svg viewBox="0 0 32 32" width="28" height="28" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 0C7.163 0 0 7.163 0 16c0 2.829.737 5.484 2.027 7.788L0 32l8.437-2.211A15.94 15.94 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.193 22.547c-.338.954-1.967 1.824-2.703 1.94-.693.109-1.567.156-2.527-.158-.582-.19-1.33-.443-2.283-.869-4.01-1.733-6.627-5.77-6.826-6.035-.199-.266-1.622-2.157-1.622-4.114 0-1.957 1.026-2.923 1.39-3.322.364-.399.795-.499 1.06-.499.265 0 .53.003.762.013.244.011.572-.092.896.683.337.8 1.144 2.755 1.245 2.954.1.199.166.432.033.698-.133.265-.2.432-.397.664-.198.233-.417.52-.596.699-.198.199-.404.413-.174.81.23.397.022.33 1.806 2.817 1.784 2.487 3.203 3.31 3.6 3.508.396.199.628.166.861-.1.232-.265.994-1.161 1.26-1.557.265-.397.53-.332.895-.2.365.133 2.315 1.094 2.713 1.293.396.199.662.298.762.465.099.166.099.96-.24 1.915z"/>
        </svg>
        <span className={styles.pulse} />
      </a>
    </div>
  );
}
