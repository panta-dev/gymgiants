'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { animate, stagger } from 'animejs';
import styles from './HeroBanner.module.css';

function useCountdown() {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const calcRemaining = () => {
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
    setTime(calcRemaining());
    const timer = setInterval(() => setTime(calcRemaining()), 1000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

const SLIDES = [
  {
    id: 'promo',
    tag: 'OFERTA DO DIA',
    tagIcon: '🔥',
    heading: ['VISTA-SE', 'COMO UM'],
    accent: 'GIGANTE',
    subtitle: 'Roupas fitness premium com estampas exclusivas. Feitas para quem treina de verdade.',
    cta1: { label: 'Comprar Agora', href: '/loja' },
    cta2: { label: 'Ver Dragon Ball', href: '/colecao/dragon-ball' },
    showCountdown: true,
    images: ['/images/products/fusao_branca.png', '/images/products/fusao_preta.png'],
    accentColor: '#E63946',
    bgFrom: '#0a0a0a',
    bgTo: '#1a0505',
  },
  {
    id: 'dragonball',
    tag: 'COLEÇÃO DRAGON BALL',
    tagIcon: '⚡',
    heading: ['O PODER DOS', 'SAIYAJINS'],
    accent: 'NO TREINO',
    subtitle: 'Estampas épicas que cruzam os limites do poder. Vista o universo Dragon Ball e domine.',
    cta1: { label: 'Ver Dragon Ball', href: '/colecao/dragon-ball' },
    cta2: { label: 'Ver toda a loja', href: '/loja' },
    showCountdown: false,
    images: ['/images/products/majinvegeta.jpg', '/images/products/gokufusao.jpg'],
    accentColor: '#F59E0B',
    bgFrom: '#0a0800',
    bgTo: '#1a1000',
  },
  {
    id: 'giants',
    tag: 'COLEÇÃO GIANTS',
    tagIcon: '👊',
    heading: ['OVERSIZED.', 'DOMINANTE.'],
    accent: 'IMPONENTE.',
    subtitle: 'A linha que os gigantes escolhem. Modelagem Oversized exclusiva — domine a cena dentro e fora da academia.',
    cta1: { label: 'Explorar Giants', href: '/colecao/giants' },
    cta2: { label: 'Ver todas as coleções', href: '/loja' },
    showCountdown: false,
    images: ['/images/products/trembo.jpg', '/images/products/trembo_preta.jpg'],
    accentColor: '#E63946',
    bgFrom: '#0a0a0a',
    bgTo: '#1a0505',
  },
];

export default function HeroBanner() {
  const containerRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const intervalRef = useRef(null);
  const { hours, minutes, seconds } = useCountdown();
  const pad = (n) => String(n).padStart(2, '0');

  const goTo = useCallback((idx) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(idx);
    setTimeout(() => setAnimating(false), 700);
  }, [animating]);

  const next = useCallback(() => goTo((current + 1) % SLIDES.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + SLIDES.length) % SLIDES.length), [current, goTo]);

  // Auto-play
  useEffect(() => {
    intervalRef.current = setInterval(next, 6000);
    return () => clearInterval(intervalRef.current);
  }, [next]);

  const pauseAutoplay = () => clearInterval(intervalRef.current);
  const resumeAutoplay = () => { intervalRef.current = setInterval(next, 6000); };

  // Entrance animation
  useEffect(() => {
    animate('[data-animate="hero-reveal"]', {
      opacity: [0, 1],
      translateY: [30, 0],
      duration: 1000,
      easing: 'easeOutQuad',
      delay: stagger(120, { start: 200 })
    });
  }, [current]);

  // Magnetic buttons
  useEffect(() => {
    const btns = containerRef.current?.querySelectorAll('.btn');
    btns?.forEach(btn => {
      const onMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        animate(btn, { translateX: x * 0.2, translateY: y * 0.2, duration: 400, easing: 'easeOutQuad' });
      };
      const onLeave = () => animate(btn, { translateX: 0, translateY: 0, duration: 600, easing: 'spring(1, 80, 10, 0)' });
      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
      return () => { btn.removeEventListener('mousemove', onMove); btn.removeEventListener('mouseleave', onLeave); };
    });
  }, [current]);

  const slide = SLIDES[current];

  return (
    <section
      className={styles.hero}
      ref={containerRef}
      onMouseEnter={pauseAutoplay}
      onMouseLeave={resumeAutoplay}
      style={{ '--accent': slide.accentColor }}
    >
      {/* Background gradient */}
      <div
        className={styles.bgGradient}
        style={{ background: `linear-gradient(135deg, ${slide.bgFrom} 0%, ${slide.bgTo} 100%)` }}
      />

      <div className={`container ${styles.wrapper}`}>
        {/* Left: Text Content */}
        <div className={styles.textCol}>
          <span className={styles.tag} data-animate="hero-reveal">
            {slide.tagIcon} {slide.tag}
          </span>

          <h1 className={styles.heading} data-animate="hero-reveal">
            {slide.heading.map((line, i) => (
              <span key={i}>{line}<br /></span>
            ))}
            <span className={styles.headingAccent} style={{ color: slide.accentColor }}>
              {slide.accent}
            </span>
          </h1>

          <p className={styles.subtitle} data-animate="hero-reveal">
            {slide.subtitle}
          </p>

          {/* Countdown — only on promo slide */}
          {slide.showCountdown && (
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
          )}

          <div className={styles.actions} data-animate="hero-reveal">
            <Link href={slide.cta1.href} className="btn btn--primary btn--lg">
              {slide.cta1.label}
            </Link>
            <Link href={slide.cta2.href} className="btn btn--white btn--lg">
              {slide.cta2.label}
            </Link>
          </div>

          <div className={styles.trustPills} data-animate="hero-reveal">
            <span className={styles.pill}>✓ Frete Grátis +R$199</span>
            <span className={styles.pill}>✓ Troca Grátis</span>
            <span className={styles.pill}>✓ 10x Sem Juros</span>
          </div>
        </div>

        {/* Right: Product Images */}
        <div className={styles.imageCol}>
          <div className={styles.productImage}>
            <div className={styles.imageGlow} style={{ background: `radial-gradient(ellipse at center, ${slide.accentColor}33 0%, transparent 70%)` }} />
            <div className={styles.sideBySide}>
              {slide.images.map((src, i) => (
                <Image
                  key={`${slide.id}-${i}`}
                  src={src}
                  alt={`${slide.accent} ${i + 1}`}
                  width={1000}
                  height={1250}
                  priority={i === 0}
                  className={styles.sideImg}
                />
              ))}
            </div>
            <div className={styles.floatingBadge}>
              <span className={styles.badgeDiscount}>-10%</span>
              <span className={styles.badgeText}>Hoje</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide navigation arrows */}
      <button className={`${styles.navArrow} ${styles.navArrowLeft}`} onClick={prev} aria-label="Slide anterior">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button className={`${styles.navArrow} ${styles.navArrowRight}`} onClick={next} aria-label="Próximo slide">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
            aria-label={`Ir para slide ${i + 1}`}
            style={i === current ? { background: slide.accentColor } : {}}
          />
        ))}
      </div>
    </section>
  );
}
