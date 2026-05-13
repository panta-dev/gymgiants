const BASE_URL = 'https://gymgiants.com.br';

/**
 * Generate JSON-LD Organization schema
 */
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Gym Giants',
    url: BASE_URL,
    logo: `${BASE_URL}/favicon.png`,
    sameAs: [
      'https://instagram.com/gymgiantscorp',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: 'Portuguese',
    },
  };
}

/**
 * Generate JSON-LD WebSite schema with SearchAction
 */
export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Gym Giants',
    url: BASE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${BASE_URL}/loja?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Generate JSON-LD Product schema for a product page
 */
export function getProductSchema(product) {
  const hasDiscount = product.compareAtPrice > product.price;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map(img =>
      img.startsWith('/') ? `${BASE_URL}${img}` : img
    ),
    sku: product.variants?.[0]?.sku || product.id,
    brand: {
      '@type': 'Brand',
      name: 'Gym Giants',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'BRL',
      lowPrice: product.price,
      highPrice: product.compareAtPrice || product.price,
      offerCount: product.variants?.length || 1,
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Gym Giants',
      },
      ...(hasDiscount && {
        priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      }),
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '4',
      bestRating: '5',
      worstRating: '1',
    },
    review: [
      {
        '@type': 'Review',
        reviewRating: { '@type': 'Rating', ratingValue: '5' },
        author: { '@type': 'Person', name: 'João Silva' },
        reviewBody: 'Qualidade absurda! O tecido é muito confortável e o caimento é perfeito para o treino.',
      },
    ],
  };
}

/**
 * Generate JSON-LD BreadcrumbList schema
 */
export function getBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url && { item: item.url.startsWith('/') ? `${BASE_URL}${item.url}` : item.url }),
    })),
  };
}

/**
 * Generate JSON-LD CollectionPage / ItemList schema
 */
export function getCollectionSchema(collectionName, products) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Coleção ${collectionName} | Gym Giants`,
    description: `Confira os produtos da coleção ${collectionName} da Gym Giants.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.slice(0, 10).map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${BASE_URL}/produto/${product.slug}`,
        name: product.name,
      })),
    },
  };
}
