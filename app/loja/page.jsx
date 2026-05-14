import LojaClient from '../../components/loja/LojaClient';
import { getProducts } from '../../lib/products';

export const metadata = {
  title: 'Todos os Produtos | Gym Giants',
  description: 'Confira todas as coleções de roupas fitness premium da Gym Giants. Vista sua obsessão e domine o treino.',
};

export default async function Loja() {
  const data = await getProducts();
  const { products } = data;
  
  return (
    <div className="container" style={{ padding: 'var(--space-2xl) 0' }}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
        <h1 className="text-h1">Todos os Produtos</h1>
        <p className="text-body-lg text-gray" style={{ marginTop: 'var(--space-xs)' }}>
          Todas as coleções. O shape fala por si.
        </p>
      </div>
      
      <LojaClient products={products} />
    </div>
  );
}
