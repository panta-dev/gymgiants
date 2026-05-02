import { notFound } from 'next/navigation';
import ProductDetails from '../../../components/product/ProductDetails';
import ProductCarousel from '../../../components/home/ProductCarousel';

// Mock data fetching, this is SSG so it runs at build time
import data from '../../../data/products.json';

// Generate static params for SSG
export function generateStaticParams() {
  return data.products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const product = data.products.find(p => p.slug === resolvedParams.slug);
  
  if (!product) {
    return {
      title: 'Produto não encontrado | Gym Giants'
    };
  }

  return {
    title: `${product.name} | Gym Giants`,
    description: product.description.substring(0, 160),
    openGraph: {
      title: `${product.name} | Gym Giants`,
      description: product.description.substring(0, 160),
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({ params }) {
  const resolvedParams = await params;
  const product = data.products.find(p => p.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }
  
  // Related products from the same collection
  const relatedProducts = data.products
    .filter(p => p.collection === product.collection && p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <section className="container">
        <ProductDetails product={product} />
      </section>
      
      {relatedProducts.length > 0 && (
        <section style={{ backgroundColor: 'var(--color-gray-100)', padding: 'var(--space-xl) 0' }}>
          <ProductCarousel title="Você também vai gostar" products={relatedProducts} />
        </section>
      )}
    </>
  );
}
