'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './CollectionGrid.module.css';

const COLLECTIONS = [
  {
    id: 'dragon-ball',
    name: 'Dragon Ball',
    desc: 'O poder dos Saiyajins',
    image: '/images/collections/dragonball.webp',
  },
  {
    id: 'jujutsu-kaisen',
    name: 'Jujutsu Kaisen',
    desc: 'Energia amaldiçoada no shape',
    image: '/images/collections/jujutsu.webp',
  },
  {
    id: 'demon-slayer',
    name: 'Demon Slayer',
    desc: 'Respiração focada no treino',
    image: '/images/collections/demonslayer.webp',
  },
  {
    id: 'naruto',
    name: 'Naruto',
    desc: 'O caminho ninja da evolução',
    image: '/images/collections/naruto.webp',
  },
  {
    id: 'viral',
    name: 'Viral',
    desc: 'As estampas que dominam a internet',
    image: '/images/collections/viral.webp',
  },
  {
    id: 'essentials',
    name: 'Essentials',
    desc: 'O básico que não é básico',
    image: '/images/collections/essentials.webp',
  },
  {
    id: 'giants',
    name: 'Giants',
    desc: 'Camisetas Oversized oficiais da Gym Giants',
    image: '/images/hero/hero-3-desktop.webp',
    imagePosition: 'center 18%',
    wide: true,
  },
];

export default function CollectionGrid() {
  return (
    <section className="section section--gray">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Coleções</h2>
          <p className="section__subtitle">Encontre o universo que mais combina com o seu treino.</p>
        </div>

        <motion.div 
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {COLLECTIONS.map((col) => (
            <motion.div
              key={col.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <Link href={`/colecao/${col.id}`} className={styles.card} aria-label={`Ver coleção ${col.name}`}>
                <div className={styles.imageWrap}>
                  <Image 
                    src={col.image} 
                    alt={col.name} 
                    fill 
                    sizes={col.wide ? "(max-width: 768px) 100vw, 1280px" : "(max-width: 768px) 50vw, (max-width: 1024px) 50vw, 33vw"}
                    quality={col.wide ? 92 : 75}
                    className={styles.image}
                    style={col.imagePosition ? { objectPosition: col.imagePosition } : undefined}
                  />
                  <div className={`${styles.overlay} ${col.wide ? styles.overlayWide : ''}`} />
                </div>
                <div className={styles.content}>
                  <h3 className={styles.name}>{col.name}</h3>
                  <p className={styles.desc}>{col.desc}</p>
                  <span className={styles.btn} aria-hidden="true">Ver Coleção →</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
