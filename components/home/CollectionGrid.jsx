import Link from 'next/link';
import Image from 'next/image';
import styles from './CollectionGrid.module.css';

const COLLECTIONS = [
  {
    id: 'dragon-ball',
    name: 'Dragon Ball',
    desc: 'O poder dos Saiyajins',
    image: '/images/collections/dragonball.png',
  },
  {
    id: 'jujutsu-kaisen',
    name: 'Jujutsu Kaisen',
    desc: 'Energia amaldiçoada no shape',
    image: '/images/collections/jujutsu.png',
  },
  {
    id: 'demon-slayer',
    name: 'Demon Slayer',
    desc: 'Respiração focada no treino',
    image: '/images/collections/demonslayer.png',
  },
  {
    id: 'naruto',
    name: 'Naruto',
    desc: 'O caminho ninja da evolução',
    image: '/images/collections/naruto.png',
  },
  {
    id: 'viral',
    name: 'Viral',
    desc: 'As estampas que dominam a internet',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'essentials',
    name: 'Essentials',
    desc: 'O básico que não é básico',
    image: 'https://images.unsplash.com/photo-1526506114642-54eff3143c16?q=80&w=1000&auto=format&fit=crop',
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

        <div className={styles.grid}>
          {COLLECTIONS.map((col) => (
            <Link key={col.id} href={`/colecao/${col.id}`} className={styles.card} aria-label={`Ver coleção ${col.name}`}>
              <div className={styles.imageWrap}>
                <Image 
                  src={col.image} 
                  alt={col.name} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={styles.image} 
                />
                <div className={styles.overlay} />
              </div>
              <div className={styles.content}>
                <h3 className={styles.name}>{col.name}</h3>
                <p className={styles.desc}>{col.desc}</p>
                <span className={styles.btn} aria-hidden="true">Ver Coleção →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
