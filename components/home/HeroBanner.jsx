'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { animate, stagger } from 'animejs';
import Image from 'next/image';
import styles from './HeroBanner.module.css';

export default function HeroBanner() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Simple fade-in for v4
    animate('[data-animate="hero-reveal"]', {
      opacity: [0, 1],
      duration: 1500,
      easing: 'easeOutQuad',
      delay: stagger(200, { start: 500 })
    });

    // Extremely subtle background scale
    animate(`.${styles.hero}`, {
      scale: [1.05, 1],
      duration: 4000,
      easing: 'easeOutQuad'
    });

    // Magnetic effect for buttons
    const btns = containerRef.current.querySelectorAll('.btn');
    btns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        animate(btn, {
          translateX: x * 0.3,
          translateY: y * 0.3,
          duration: 400,
          easing: 'easeOutQuad'
        });
      });

      btn.addEventListener('mouseleave', () => {
        animate(btn, {
          translateX: 0,
          translateY: 0,
          duration: 600,
          easing: 'spring(1, 80, 10, 0)' // v4 spring syntax
        });
      });
    });
  }, []);

  return (
    <section className={styles.hero} ref={containerRef}>
      <div className={styles.bgImage}>
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop"
          alt="Academia Gym Giants"
          fill
          priority
          className={styles.image}
        />
      </div>
      <div className={styles.overlay} />
      <div className={`container ${styles.content}`}>
        <h1 className="text-hero text-white" data-animate="hero-reveal">
          VISTA-SE<br /> COMO UM<br /> <span className="text-primary">GIGANTE</span>
        </h1>
        <p className={styles.subtitle} data-animate="hero-reveal">
          Roupas fitness premium com a atitude que você precisa para dominar o treino.
        </p>
        <div className={styles.actions} data-animate="hero-reveal">
          <Link href="/loja" className="btn btn--primary btn--lg">
            Comprar Agora
          </Link>
          <Link href="/loja?sort=newest" className="btn btn--outline btn--white btn--lg">
            Ver Lançamentos
          </Link>
        </div>
      </div>
    </section>
  );
}
