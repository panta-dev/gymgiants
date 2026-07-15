'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './HeroBanner.module.css';

function useCountdown() {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const diff = end - now;
      return {
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      };
    };
    setTime(calc());
    const t = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(t);
  }, []);
  return time;
}

const SLIDES = [
  {
    id: 'promo',
    bgImage: '/images/hero-slide1.png',
    tag: '🔥 OFERTA DO DIA',
    heading: 'VISTA-SE COMO UM',
    accent: 'GIGANTE',
    subtitle: 'Roupas fitness premium com estampas exclusivas de anime. Feitas para quem treina de verdade.',
    cta1: { label: 'Comprar Agora', href: '/loja' },
    cta2: { label: 'Ver Coleções', href: '/colecao/dragon-ball' },
    showCountdown: true,
    accentColor: '#E63946',
  },
  {
    id: 'dragonball',
    bgImage: '/images/hero-slide2.png',
    tag: '⚡ COLEÇÃO DRAGON BALL',
    heading: 'O PODER DOS SAIYAJINS',
    accent: 'NO SEU TREINO',
    subtitle: 'Estampas épicas que cruzam os limites do poder. Dragon Ball Z como você nunca viu.',
    cta1: { label: 'Ver Dragon Ball', href: '/colecao/dragon-ball' },
    cta2: { label: 'Ver toda a loja', href: '/loja' },
    showCountdown: false,
    accentColor: '#F59E0B',
  },
  {
    id: 'giants',
    bgImage: '/images/hero-slide3.png',
    tag: '👊 COLEÇÃO GIANTS',
    heading: 'OVERSIZED. DOMINANTE.',
    accent: 'IMPONENTE.',
    subtitle: 'A linha que os gigantes escolhem. Modelagem Oversized exclusiva — domine dentro e fora da academia.',
    cta1: { label: 'Explorar Giants', href: '/colecao/giants' },
    cta2: { label: 'Ver toda a loja', href: '/loja' },
    showCountdown: false,
    accentColor: '#E63946',
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const intervalRef = useRef(null);
  const { hours, minutes, seconds } = useCountdown();
  const pad = (n) => String(n).padStart(2, '0');

  const goTo = useCallback((idx) => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent(idx);
      setTransitioning(false);
    }, 400);
  }, [transitioning]);

  const next = useCallback(() => goTo((current + 1) % SLIDES.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + SLIDES.length) % SLIDES.length), [current, goTo]);

  useEffect(() => {
    intervalRef.current = setInterval(next, 7000);
    return () => clearInterval(intervalRef.current);
  }, [next]);

  const pause = () => clearInterval(intervalRef.current);
  const resume = () => { intervalRef.current = setInterval(next, 7000); };

  const slide = SLIDES[current];

  return (
    <section
      className={styles.hero}
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      {/* Full-bleed background images */}
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          className={`${styles.bgSlide} ${i === current ? styles.bgSlideActive : ''}`}
        >
          <Image
            src={s.bgImage}
            alt={s.heading}
            fill
            priority={i === 0}
            sizes="100vw"
            className={styles.bgImg}
          />
          {/* Dark gradient overlay for text readability */}
          <div className={styles.bgOverlay} />
        </div>
      ))}

      {/* Content */}
      <div className={`container ${styles.wrapper}`}>
        <div className={`${styles.content} ${transitioning ? styles.contentHide : styles.contentShow}`}>

          <span className={styles.tag} style={{ borderColor: `${slide.accentColor}60`, background: `${slide.accentColor}18`, color: slide.accentColor }}>
            {slide.tag}
          </span>

          <h1 className={styles.heading}>
            {slide.heading}<br />
            <span className={styles.headingAccent} style={{ color: slide.accentColor }}>
              {slide.accent}
            </span>
          </h1>

          <p className={styles.subtitle}>{slide.subtitle}</p>

          {/* Countdown — only on promo slide */}
          {slide.showCountdown && (
            <div className={styles.countdown}>
              <span className={styles.countdownLabel}>⚡ Oferta termina em</span>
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
          )}

          <div className={styles.actions}>
            <Link href={slide.cta1.href} className="btn btn--primary btn--lg">
              {slide.cta1.label}
            </Link>
            <Link href={slide.cta2.href} className={styles.btnGhost}>
              {slide.cta2.label} →
            </Link>
          </div>

          <div className={styles.trustPills}>
            <span className={styles.pill}>✓ Frete Grátis +R$199</span>
            <span className={styles.pill}>✓ Troca Grátis</span>
            <span className={styles.pill}>✓ 10x Sem Juros</span>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button className={`${styles.navArrow} ${styles.navArrowLeft}`} onClick={prev} aria-label="Slide anterior">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button className={`${styles.navArrow} ${styles.navArrowRight}`} onClick={next} aria-label="Próximo slide">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Dots */}
      <div className={styles.dots}>
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            style={i === current ? { background: slide.accentColor, width: '28px' } : {}}
          />
        ))}
      </div>
    </section>
  );
}
