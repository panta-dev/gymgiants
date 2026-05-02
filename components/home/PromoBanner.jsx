import Link from 'next/link';
import Image from 'next/image';
import styles from './PromoBanner.module.css';

export default function PromoBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.bgImage}>
        <Image 
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop"
          alt="Gym Giants Training"
          fill
          sizes="100vw"
          className={styles.image}
        />
      </div>
      <div className={styles.container}>
        <h2 className={`text-h1 ${styles.title}`}>
          TREINE. EVOLUA. <span className="text-primary">DOMINE.</span>
        </h2>
        <p className={`text-body-lg ${styles.text}`}>
          Não somos apenas uma marca de roupas. Somos o uniforme de quem não aceita a mediocridade. Vista sua obsessão.
        </p>
        <Link href="/loja" className="btn btn--primary btn--lg">
          Ver Coleção Completa
        </Link>
      </div>
    </section>
  );
}
