import data from '../data/products.json';

const YAMPI_TOKEN = process.env.YAMPI_TOKEN;
const YAMPI_SECRET = process.env.YAMPI_SECRET_KEY;
const ALIAS = process.env.YAMPI_ALIAS;
const BASE_URL = `https://api.dooki.com.br/v2/${ALIAS}`;

export async function getProducts() {
  try {
    // If credentials are missing, return local data
    if (!YAMPI_TOKEN || !YAMPI_SECRET) {
      console.warn('Yampi credentials missing, using local products data');
      return data;
    }

    const res = await fetch(`${BASE_URL}/catalog/products?include=skus,images&limit=100`, {
      headers: {
        'User-Token': YAMPI_TOKEN,
        'User-Secret-Key': YAMPI_SECRET,
      },
      next: { revalidate: 60 } // Revalidate every minute
    });

    if (!res.ok) {
      console.error(`Yampi API Error: ${res.status}`);
      return data; // Fallback to local data
    }

    const yampiData = await res.json();
    const yampiProducts = yampiData.data || [];

    // Map and merge
    const mergedProducts = data.products.map(localProduct => {
      const yampiProduct = yampiProducts.find(yp => String(yp.id) === String(localProduct.id));

      if (!yampiProduct) return localProduct;

      // Extract images
      const images = yampiProduct.images?.data?.map(img => img.large?.url).filter(Boolean) || [];
      
      // Extract prices from SKUs (or use product default if available)
      const firstSku = yampiProduct.skus?.data?.[0];
      const price = firstSku?.price_discount || localProduct.price;
      const compareAtPrice = firstSku?.price_sale || localProduct.compareAtPrice;

      // Map variants
      const variants = localProduct.variants.map(localVariant => {
        const matchingSku = yampiProduct.skus?.data?.find(sku => {
          const size = sku.variations?.data?.find(v => v.name === 'Tamanho')?.value?.toLowerCase().trim();
          const color = sku.variations?.data?.find(v => v.name === 'Cor')?.value?.toLowerCase().trim();
          
          const localSize = localVariant.size?.toLowerCase().trim();
          const localColor = localVariant.color?.toLowerCase().trim();
          
          return size === localSize && color === localColor;
        });

        if (!matchingSku) return localVariant;

        return {
          ...localVariant,
          price: matchingSku.price_discount || localVariant.price,
          compareAtPrice: matchingSku.price_sale || localVariant.compareAtPrice,
          yampiSkuId: matchingSku.id,
          yampiSkuCode: matchingSku.sku,
        };
      });

      return {
        ...localProduct,
        name: yampiProduct.name || localProduct.name,
        images: images.length > 0 ? images : localProduct.images,
        price,
        compareAtPrice,
        variants,
      };
    });

    return { products: mergedProducts };
  } catch (error) {
    console.error('Error fetching from Yampi:', error);
    return data;
  }
}

export async function getProductBySlug(slug) {
  const data = await getProducts();
  return data.products.find(p => p.slug === slug);
}
