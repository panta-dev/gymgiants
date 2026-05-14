import { notFound } from 'next/navigation';
import ProductDetails from '../../../components/product/ProductDetails';
import ProductCarousel from '../../../components/home/ProductCarousel';
import { getProductSchema, getBreadcrumbSchema } from '../../../lib/schema';

import { getProducts, getProductBySlug } from '../../../lib/products';

const BASE_URL = 'https://gymgiants.com.br';

// Generate static params for SSG
export async function generateStaticParams() {
  const data = await getProducts();
  return data.products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);
  
  if (!product) {
    return {
      title: 'Produto não encontrado | Gym Giants'
    };
  }

  const imageUrl = product.images[0]?.startsWith('/')
    ? `${BASE_URL}${product.images[0]}`
    : product.images[0];

  return {
    title: `${product.name} | Gym Giants`,
    description: product.description.substring(0, 160),
    alternates: {
      canonical: `${BASE_URL}/produto/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} — R$${product.price.toFixed(2)} | Gym Giants`,
      description: product.description.substring(0, 160),
      url: `${BASE_URL}/produto/${product.slug}`,
      siteName: 'Gym Giants',
      locale: 'pt_BR',
      type: 'website',
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 1000,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | Gym Giants`,
      description: product.description.substring(0, 160),
      images: [imageUrl],
    },
  };
}

export default async function ProductPage({ params }) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    notFound();
  }
  
  const data = await getProducts();
  // Related products from the same collection
  const relatedProducts = data.products
    .filter(p => p.collection === product.collection && p.id !== product.id)
    .slice(0, 4);

  const collectionName = product.collection.replace(/-/g, ' ');

  const breadcrumbItems = [
    { name: 'Início', url: '/' },
    { name: collectionName.charAt(0).toUpperCase() + collectionName.slice(1), url: `/colecao/${product.collection}` },
    { name: product.name },
  ];

  return (
    <>
      {/* Product JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getProductSchema(product)) }}
      />
      {/* Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema(breadcrumbItems)) }}
      />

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
