import ProductCard from '../../components/product/ProductCard';
import data from '../../data/products.json';
import styles from './Loja.module.css';

export const metadata = {
  title: 'Todos os Produtos | Gym Giants',
  description: 'Confira todas as coleções de roupas fitness premium da Gym Giants. Vista sua obsessão e domine o treino.',
};

export default async function Loja({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const { products } = data;
  
  // Basic filtering based on searchParams if needed in the future
  // As this is SSG, dynamic filtering on the client is better, but we'll do a simple server render
  
  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0' }}>
      <div className={styles.header}>
        <h1 className="text-h1">Todos os Produtos</h1>
        <p className="text-body-lg text-gray-600">Todas as coleções. O shape fala por si.</p>
      </div>
      
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.filterGroup}>
            <h3>Coleções</h3>
            <ul>
              <li><a href="/colecao/dragon-ball">Dragon Ball</a></li>
              <li><a href="/colecao/jujutsu-kaisen">Jujutsu Kaisen</a></li>
              <li><a href="/colecao/demon-slayer">Demon Slayer</a></li>
              <li><a href="/colecao/naruto">Naruto</a></li>
              <li><a href="/colecao/viral">Viral</a></li>
              <li><a href="/colecao/essentials">Essentials</a></li>
            </ul>
          </div>
        </aside>
        
        <div className={styles.grid}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
