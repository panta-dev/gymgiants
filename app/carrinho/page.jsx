import { getProducts } from '../../lib/products';
import CarrinhoClient from '../../components/cart/CarrinhoClient';

export const metadata = {
  title: 'Seu Carrinho | Gym Giants',
  description: 'Confira os itens no seu carrinho e finalize sua compra.',
};

export default async function CarrinhoPage() {
  const data = await getProducts();
  
  return <CarrinhoClient products={data.products} />;
}
