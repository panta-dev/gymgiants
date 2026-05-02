'use client';

import { useState } from 'react';
import styles from './NewsletterSection.module.css';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      
      // Reset after 3s
      setTimeout(() => setStatus('idle'), 3000);
    }, 800);
  };

  return (
    <section className="section section--gray">
      <div className="container">
        <div className={styles.newsletter}>
          <div className={styles.content}>
            <h2 className="section__title">10% OFF na primeira compra</h2>
            <p className="section__subtitle">
              Assine nossa newsletter e receba acesso antecipado a lançamentos e ofertas exclusivas.
            </p>
          </div>
          
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu melhor e-mail"
                className="input"
                required
                disabled={status !== 'idle'}
              />
              <button 
                type="submit" 
                className={`btn btn--primary ${styles.btn}`}
                disabled={status !== 'idle'}
              >
                {status === 'loading' ? 'Enviando...' : status === 'success' ? 'Inscrito! ✓' : 'Assinar'}
              </button>
            </div>
            {status === 'success' && (
              <p className={styles.successMsg}>Cupom enviado para o seu e-mail!</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
