'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { animate, stagger } from 'animejs';
import styles from './HeroBanner.module.css';

function useCountdown() {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calcRemaining = () => {
      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(23, 59, 59, 999);
      const diff = endOfDay - now;
      return {
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      };
    };

    setTime(calcRemaining());
    const timer = setInterval(() => setTime(calcRemaining()), 1000);
    return () => clearInterval(timer);
  }, []);

  return time;
}

export default function HeroBanner() {
  const containerRef = useRef(null);
  const { hours, minutes, seconds } = useCountdown();

  useEffect(() => {
    animate('[data-animate="hero-reveal"]', {
      opacity: [0, 1],
      translateY: [30, 0],
      duration: 1200,
      easing: 'easeOutQuad',
      delay: stagger(150, { start: 300 })
    });

    animate(`.${styles.productImage}`, {
      opacity: [0, 1],
      translateY: [60, 0],
      scale: [0.9, 1],
      duration: 1400,
      easing: 'easeOutQuad',
      delay: 600
    });

    animate(`.${styles.floatingBadge}`, {
      opacity: [0, 1],
      scale: [0.5, 1],
      duration: 800,
      easing: 'spring(1, 80, 10, 0)',
      delay: 1200
    });

    // Magnetic effect for buttons
    const btns = containerRef.current?.querySelectorAll('.btn');
    btns?.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        animate(btn, {
          translateX: x * 0.25,
          translateY: y * 0.25,
          duration: 400,
          easing: 'easeOutQuad'
        });
      });
      btn.addEventListener('mouseleave', () => {
        animate(btn, {
          translateX: 0,
          translateY: 0,
          duration: 600,
          easing: 'spring(1, 80, 10, 0)'
        });
      });
    });
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className={styles.hero} ref={containerRef}>
      {/* Background gradient */}
      <div className={styles.bgGradient} />

      <div className={`container ${styles.wrapper}`}>
        {/* Left: Text Content */}
        <div className={styles.textCol}>
          <span className={styles.tag} data-animate="hero-reveal">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px', verticalAlign: 'middle' }}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.5-4.5 2-4.5 2.5 0 2 1.5 3.5 3 .5 1 .5 2 .5 3 0 .5 0 1 .5 1.5s1.5 1 2 2.5c.5 1.5.5 3.5-1 5-1.5 1.5-3.5 2-5 2-2.5 0-4.5-1.5-4.5-4.5z"/></svg>
            COLEÇÃO LIMITADA
          </span>

          <h1 className={styles.heading} data-animate="hero-reveal">
            VISTA-SE<br />
            COMO UM<br />
            <span className={styles.headingAccent}>GIGANTE</span>
          </h1>

          <p className={styles.subtitle} data-animate="hero-reveal">
            Roupas fitness premium com estampas exclusivas. Feitas para quem treina de verdade.
          </p>

          {/* Countdown */}
          <div className={styles.countdown} data-animate="hero-reveal">
            <span className={styles.countdownLabel}>Oferta relâmpago termina em</span>
            <div className={styles.countdownTimer}>
              <div className={styles.countdownBlock}>
                <span className={styles.countdownDigit}>{pad(hours)}</span>
                <span className={styles.countdownUnit}>hrs</span>
              </div>
              <span className={styles.countdownSep}>:</span>
              <div className={styles.countdownBlock}>
                <span className={styles.countdownDigit}>{pad(minutes)}</span>
                <span className={styles.countdownUnit}>min</span>
              </div>
              <span className={styles.countdownSep}>:</span>
              <div className={styles.countdownBlock}>
                <span key={seconds} className={`${styles.countdownDigit} ${styles.pulse}`}>{pad(seconds)}</span>
                <span className={styles.countdownUnit}>seg</span>
              </div>
            </div>
          </div>

          <div className={styles.actions} data-animate="hero-reveal">
            <Link href="/loja" className="btn btn--primary btn--lg">
              Comprar Agora
            </Link>
            <Link href="/colecao/dragon-ball" className="btn btn--white btn--lg">
              Ver Dragon Ball
            </Link>
          </div>

          <div className={styles.trustPills} data-animate="hero-reveal">
            <span className={styles.pill}>✓ Frete Grátis +R$199</span>
            <span className={styles.pill}>✓ Troca Grátis</span>
            <span className={styles.pill}>✓ 10x Sem Juros</span>
          </div>
        </div>

        {/* Right: Product Image */}
        <div className={styles.imageCol}>
          <div className={styles.productImage}>
            <div className={styles.imageGlow} />
            <div className={styles.sideBySide}>
              <Image
                src="/images/products/fusao_branca.png"
                alt="Camiseta Fusão Branca"
                width={1000}
                height={1250}
                priority
                className={styles.sideImg}
              />
              <Image
                src="/images/products/fusao_preta.png"
                alt="Camiseta Fusão Preta"
                width={1000}
                height={1250}
                priority
                className={styles.sideImg}
              />
            </div>
            <div className={styles.floatingBadge}>
              <span className={styles.badgeDiscount}>-10%</span>
              <span className={styles.badgeText}>Hoje</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
