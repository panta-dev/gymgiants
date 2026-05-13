import data from '../data/products.json';

const BASE_URL = 'https://gymgiants.com.br';

export default function sitemap() {
  const { products } = data;

  // Static pages
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/loja`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/sobre`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/contato`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/faq`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${BASE_URL}/guia-tamanhos`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${BASE_URL}/rastreamento`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE_URL}/trocas`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
  ];

  // Collection pages
  const collections = [...new Set(products.map(p => p.collection))];
  const collectionPages = collections.map(col => ({
    url: `${BASE_URL}/colecao/${col}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Product pages
  const productPages = products.map(product => ({
    url: `${BASE_URL}/produto/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticPages, ...collectionPages, ...productPages];
}
