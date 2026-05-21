'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ReviewsCarousel.module.css';

const REVIEWS = [
  {
    id: 1,
    name: 'João Silva',
    role: 'Bodybuilder',
    content: 'Qualidade absurda! O tecido é muito confortável e o caimento é perfeito para o treino. Superou todas as expectativas.',
    rating: 5,
    avatar: 'https://i.pinimg.com/736x/89/a4/40/89a44075efbee138f3268e9eee04c799.jpg'
  },
  {
    id: 2,
    name: 'Pedro Ramos',
    role: 'Atleta Pro',
    content: 'As estampas são impecáveis. Finalmente uma marca que une anime e lifestyle maromba com estilo e seriedade.',
    rating: 5,
    avatar: 'https://i.pinimg.com/736x/10/93/98/1093989ccd4728d23c3599ae91c83938.jpg'
  },
  {
    id: 3,
    name: 'Lucas Mendes',
    role: 'Entusiasta Fitness',
    content: 'Entrega super rápida e o atendimento foi nota 10. A modelagem valoriza muito o shape. Recomendo demais!',
    rating: 5,
    avatar: 'https://i.pinimg.com/736x/fb/ef/98/fbef980b2a17b14e92a27436ce172cab.jpg'
  },
  {
    id: 4,
    name: 'Felipe Amorim',
    role: 'Crossfitter',
    content: 'O logo da Gym Giants é irado. A camiseta branca não é transparente, material de primeira qualidade mesmo.',
    rating: 5,
    avatar: 'https://i.pinimg.com/736x/cf/37/d6/cf37d61d59f07c627f883a5657d5f5f8.jpg'
  }
];

export default function ReviewsCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.section}>
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">O que dizem os GIGANTES</h2>
          <p className="section__subtitle">A satisfação de quem já faz parte do time.</p>
        </div>

        <div className={styles.carouselContainer}>
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
              className={styles.reviewCard}
            >
              <div className={styles.stars}>
                {[...Array(REVIEWS[index].rating)].map((_, i) => (
                  <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              
              <p className={styles.content}>"{REVIEWS[index].content}"</p>
              
              <div className={styles.author}>
                <div className={styles.avatar}>
                  <img src={REVIEWS[index].avatar} alt={REVIEWS[index].name} />
                </div>
                <div className={styles.authorInfo}>
                  <h4 className={styles.name}>{REVIEWS[index].name}</h4>
                  <p className={styles.role}>{REVIEWS[index].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className={styles.dots}>
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`${styles.dot} ${index === i ? styles.dotActive : ''}`}
                aria-label={`Ir para depoimento ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
