'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './ExitPopup.module.css';

const COOKIE_KEY = 'gg_exit_popup_seen';

export default function ExitPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const triggered = useRef(false);

  useEffect(() => {
    // Don't show if user already saw it
    if (typeof document !== 'undefined') {
      const seen = document.cookie.includes(COOKIE_KEY);
      if (seen) return;
    }

    // Desktop: exit intent (mouse leaves top of screen)
    const handleMouseLeave = (e) => {
      if (e.clientY <= 0 && !triggered.current) {
        triggered.current = true;
        setOpen(true);
      }
    };

    // Mobile/fallback: show after 60s of inactivity
    const timer = setTimeout(() => {
      if (!triggered.current) {
        triggered.current = true;
        setOpen(true);
      }
    }, 60000);

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(timer);
    };
  }, []);

  const handleClose = () => {
    setOpen(false);
    // Set cookie for 7 days
    const exp = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = `${COOKIE_KEY}=1; expires=${exp}; path=/`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    // TODO: integrate with actual email provider
    setTimeout(() => {
      setStatus('success');
      const exp = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toUTCString();
      document.cookie = `${COOKIE_KEY}=1; expires=${exp}; path=/`;
      setTimeout(() => setOpen(false), 3000);
    }, 800);
  };

  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={handleClose} aria-label="Fechar">✕</button>

        <div className={styles.badge}>🔥 OFERTA EXCLUSIVA</div>

        <h2 className={styles.heading}>
          Espera! Antes de sair…
        </h2>
        <p className={styles.sub}>
          Pega <strong>10% OFF</strong> na sua primeira compra.
          <br />Só hoje, só para você.
        </p>

        {status === 'success' ? (
          <div className={styles.successBox}>
            ✓ Cupom enviado para o seu e-mail!
            <br />
            <strong>Use: GIANTS10</strong>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu melhor e-mail"
              className={styles.input}
              required
              disabled={status === 'loading'}
            />
            <button
              type="submit"
              className={styles.btn}
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Enviando...' : 'Quero meu 10% OFF →'}
            </button>
          </form>
        )}

        <p className={styles.disclaimer}>
          Sem spam. Cancele quando quiser.
        </p>
      </div>
    </div>
  );
}
