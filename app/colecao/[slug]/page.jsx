import { notFound } from 'next/navigation';
import ProductCard from '../../../components/product/ProductCard';
import { getProducts } from '../../../lib/products';
import { getCollectionSchema, getBreadcrumbSchema } from '../../../lib/schema';
import styles from '../../loja/Loja.module.css';

const COLLECTIONS_META = {
  'dragon-ball': { title: 'Coleção Dragon Ball | Gym Giants', desc: 'O poder dos Saiyajins. Roupas fitness exclusivas de Dragon Ball.' },
  'jujutsu-kaisen': { title: 'Coleção Jujutsu Kaisen | Gym Giants', desc: 'Expansão de domínio no treino. Roupas fitness exclusivas de Jujutsu.' },
  'demon-slayer': { title: 'Coleção Demon Slayer | Gym Giants', desc: 'Respiração focada. Roupas fitness exclusivas de Demon Slayer.' },
  'naruto': { title: 'Coleção Naruto | Gym Giants', desc: 'O caminho ninja. Roupas fitness exclusivas de Naruto.' },
  'viral': { title: 'Coleção Viral | Gym Giants', desc: 'As estampas que dominam a internet.' },
  'essentials': { title: 'Coleção Essentials | Gym Giants', desc: 'O básico que não é básico.' },
  'giants': { title: 'Coleção Giants | Gym Giants', desc: 'As camisetas Oversized oficiais da Gym Giants.' },
};

export async function generateStaticParams() {
  const data = await getProducts();
  const collections = [...new Set([...data.products.map(p => p.collection), 'giants'])];
  return collections.map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const meta = COLLECTIONS_META[slug] || {
    title: `${slug.replace('-', ' ').toUpperCase()} | Gym Giants`,
    description: `Confira os produtos da coleção ${slug.replace('-', ' ')}.`
  };
  
  return {
    title: meta.title,
    description: meta.desc,
  };
}

export default async function Colecao({ params }) {
  const { slug } = await params;
  const data = await getProducts();
  const GIANTS_SLUGS = ['camiseta-giants-blue', 'camiseta-giants-pink', 'camiseta-giants-white', 'camiseta-giants-azul-florescente', 'camiseta-giants-preto'];
  const collectionProducts = slug === 'giants'
    ? data.products.filter(p => GIANTS_SLUGS.includes(p.slug))
    : data.products.filter(p => p.collection === slug);

  if (collectionProducts.length === 0) {
    notFound();
  }
  
  const title = slug.replace('-', ' ').toUpperCase();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getCollectionSchema(title, collectionProducts)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema([
          { name: 'Início', url: '/' },
          { name: 'Loja', url: '/loja' },
          { name: title },
        ])) }}
      />
    <div className="container" style={{ padding: 'var(--space-2xl) 0' }}>
      <div className={styles.header}>
        <h1 className="text-h1">{title}</h1>
        <p className="text-body-lg text-gray-600">
          {COLLECTIONS_META[slug]?.desc || 'A coleção perfeita para o seu treino.'}
        </p>
      </div>
      
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.filterGroup}>
            <h3>Outras Coleções</h3>
            <ul>
              <li><a href="/loja">Ver Todas</a></li>
              <li><a href="/colecao/dragon-ball">Dragon Ball</a></li>
              <li><a href="/colecao/jujutsu-kaisen">Jujutsu Kaisen</a></li>
              <li><a href="/colecao/demon-slayer">Demon Slayer</a></li>
              <li><a href="/colecao/naruto">Naruto</a></li>
              <li><a href="/colecao/viral">Viral</a></li>
              <li><a href="/colecao/essentials">Essentials</a></li>
              <li><a href="/colecao/giants">Giants</a></li>
            </ul>
          </div>
        </aside>
        
        <div className={styles.grid}>
          {collectionProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
