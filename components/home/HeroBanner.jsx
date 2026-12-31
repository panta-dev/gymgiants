'use client';
import { useRef, useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './HeroBanner.module.css';

const SLIDES = [
  {
    id: 'promo',
    bgDesktop: '/images/hero/hero-1-desktop.webp',
    bgMobile: '/images/hero/hero-1-mobile.webp',
    tag: '🔥 OFERTA DO DIA',
    heading: 'VISTA-SE COMO UM',
    accent: 'GIGANTE',
    subtitle: 'Roupas fitness premium com estampas exclusivas de anime. Feitas para quem treina de verdade.',
    cta1: { label: 'Comprar Agora', href: '/loja' },
    cta2: { label: 'Ver Coleções', href: '/colecao/dragon-ball' },
    accentColor: '#E63946',
  },
  {
    id: 'dragonball',
    bgDesktop: '/images/hero/hero-2-desktop.webp',
    bgMobile: '/images/hero/hero-2-mobile.webp',
    tag: '⚡ COLEÇÃO VIRAL',
    heading: 'TREINE COM',
    accent: 'ATITUDE',
    subtitle: 'As estampas que dominam a internet, em oversized pesado com caimento de verdade.',
    cta1: { label: 'Ver Viral', href: '/colecao/viral' },
    cta2: { label: 'Ver toda a loja', href: '/loja' },
    accentColor: '#DC143C',
  },
  {
    id: 'giants',
    bgDesktop: '/images/hero/hero-3-desktop.webp',
    bgMobile: '/images/hero/hero-3-mobile.webp',
    tag: '👊 COLEÇÃO GIANTS',
    heading: 'OVERSIZED. DOMINANTE.',
    accent: 'IMPONENTE.',
    subtitle: 'A linha que os gigantes escolhem. Modelagem Oversized exclusiva — domine dentro e fora da academia.',
    cta1: { label: 'Explorar Giants', href: '/colecao/giants' },
    cta2: { label: 'Ver toda a loja', href: '/loja' },
    accentColor: '#E63946',
  },
];

const bgVariants = {
  enter: { opacity: 0, scale: 1.04 },
  center: { opacity: 1, scale: 1, transition: { duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:  { opacity: 0, scale: 1.02, transition: { duration: 0.7, ease: 'easeIn' } },
};

const contentVariants = {
  enter: { opacity: 0, y: 28 },
  center: {
    opacity: 1, y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
  },
  exit: { opacity: 0, y: -16, transition: { duration: 0.35, ease: 'easeIn' } },
};

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef(null);
  const isAnimating = useRef(false);

  const goTo = useCallback((idx) => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
    setTimeout(() => { isAnimating.current = false; }, 800);
  }, [current]);

  const next = useCallback(() => goTo((current + 1) % SLIDES.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + SLIDES.length) % SLIDES.length), [current, goTo]);

  const startInterval = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, 6000);
  }, [next]);

  useEffect(() => {
    startInterval();
    return () => clearInterval(intervalRef.current);
  }, [startInterval]);

  const pause  = () => clearInterval(intervalRef.current);
  const resume = () => startInterval();

  const slide = SLIDES[current];

  return (
    <section
      className={styles.hero}
      onMouseEnter={pause}
      onMouseLeave={resume}
      aria-label="Banner principal"
    >
      {/* Background cross-fade */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${slide.id}`}
          className={styles.bgSlide}
          variants={bgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          style={{ willChange: 'opacity, transform' }}
        >
          <Image
            src={slide.bgDesktop}
            alt={slide.heading}
            fill
            priority={current === 0}
            sizes="100vw"
            className={`${styles.bgImg} ${styles.bgDesktop}`}
          />
          <Image
            src={slide.bgMobile}
            alt={slide.heading}
            fill
            priority={current === 0}
            sizes="100vw"
            className={`${styles.bgImg} ${styles.bgMobile}`}
          />
          <div className={styles.bgOverlay} />
        </motion.div>
      </AnimatePresence>

      {/* Content cross-fade */}
      <div className={`container ${styles.wrapper}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${slide.id}`}
            className={styles.content}
            variants={contentVariants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{ willChange: 'opacity, transform' }}
          >
            <span
              className={styles.tag}
              style={{
                borderColor: `${slide.accentColor}60`,
                background: `${slide.accentColor}18`,
                color: slide.accentColor,
              }}
            >
              {slide.tag}
            </span>

            <h1 className={styles.heading}>
              {slide.heading}<br />
              <span className={styles.headingAccent} style={{ color: slide.accentColor }}>
                {slide.accent}
              </span>
            </h1>

            <p className={styles.subtitle}>{slide.subtitle}</p>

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
              <span className={styles.pill}>✓ Troca Fácil</span>
              <span className={styles.pill}>✓ 10x Sem Juros</span>
            </div>
          </motion.div>
        </AnimatePresence>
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
            style={i === current ? { background: slide.accentColor } : {}}
          />
        ))}
      </div>
    </section>
  );
}
