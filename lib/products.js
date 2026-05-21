import data from '../data/products.json';
import yampiBackupData from '../data/yampi-products.json';

const YAMPI_TOKEN = process.env.YAMPI_TOKEN;
const YAMPI_SECRET = process.env.YAMPI_SECRET_KEY;
const ALIAS = process.env.YAMPI_ALIAS;
const BASE_URL = `https://api.dooki.com.br/v2/${ALIAS}`;

const SIZE_ORDER = ['p', 'm', 'g', 'gg', 'xg', 'xxg', 'eg', 'eeg'];

function getYampiVariation(sku, name) {
  if (!sku.variations) return null;
  const variations = Array.isArray(sku.variations) ? sku.variations : sku.variations.data || sku.variations;
  const v = variations.find(v => v.name?.toLowerCase() === name.toLowerCase());
  return v ? v.value?.toLowerCase().trim() : null;
}

function mapYampiProduct(localProduct, yampiProduct) {
  // Extract images
  const images = yampiProduct.images?.data?.map(img => img.large?.url).filter(Boolean) || [];

  // Extract variants from Yampi SKUs
  const yampiSkus = yampiProduct.skus?.data || [];
  
  let variants = [];
  if (yampiSkus.length > 0) {
    variants = yampiSkus.map(sku => {
      const size = getYampiVariation(sku, 'Tamanho');
      const color = getYampiVariation(sku, 'Cor');

      // Try to find a matching local variant to reuse its local image if needed
      const localVariant = localProduct.variants?.find(lv => {
        const localSize = (lv.size || '').toLowerCase().trim();
        const localColor = (lv.color || '').toLowerCase().trim();
        return (!size || localSize === size) && (!color || localColor === color);
      });

      // Sku image from API if it exists, or local variant image, or first product image
      const skuImage = sku.image?.data?.url || localVariant?.image || images[0] || localProduct.images[0];

      return {
        color: color || 'preto',
        size: size || 'm',
        sku: sku.sku || String(sku.id),
        price: Number(sku.price_discount) || localProduct.price,
        compareAtPrice: Number(sku.price_sale) || localProduct.compareAtPrice,
        image: skuImage,
        yampiSkuId: sku.id,
        yampiSkuCode: sku.sku
      };
    });
  } else {
    // Fallback to local variants if no SKUs exist in Yampi
    variants = localProduct.variants || [];
  }

  // Extract unique sizes and colors from the actual Yampi variants
  const sizesSet = new Set();
  const colorsSet = new Set();
  variants.forEach(v => {
    if (v.size) sizesSet.add(v.size);
    if (v.color) colorsSet.add(v.color);
  });

  const sizes = sizesSet.size > 0 
    ? Array.from(sizesSet).sort((a, b) => {
        const indexA = SIZE_ORDER.indexOf(a.toLowerCase().trim());
        const indexB = SIZE_ORDER.indexOf(b.toLowerCase().trim());
        if (indexA === -1 && indexB === -1) return a.localeCompare(b);
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      })
    : localProduct.sizes || [];

  const colors = colorsSet.size > 0 ? Array.from(colorsSet) : localProduct.colors || [];

  // Extract prices from first sku or yampiProduct defaults
  const firstSku = yampiSkus[0];
  const price = firstSku ? Number(firstSku.price_discount) : localProduct.price;
  const compareAtPrice = firstSku ? Number(firstSku.price_sale) : localProduct.compareAtPrice;

  return {
    ...localProduct,
    name: yampiProduct.name || localProduct.name,
    images: images.length > 0 ? images : localProduct.images,
    price: price || localProduct.price,
    compareAtPrice: compareAtPrice || localProduct.compareAtPrice,
    variants,
    colors,
    sizes
  };
}

export async function getProducts() {
  try {
    let yampiProducts = [];
    
    // If credentials are missing, fall back to yampi-products.json cache
    if (!YAMPI_TOKEN || !YAMPI_SECRET) {
      console.warn('Yampi credentials missing, using local yampi-products.json backup data');
      yampiProducts = yampiBackupData;
    } else {
      const res = await fetch(`${BASE_URL}/catalog/products?include=skus,images&limit=100`, {
        headers: {
          'User-Token': YAMPI_TOKEN,
          'User-Secret-Key': YAMPI_SECRET,
        },
        next: { revalidate: 60 } // Revalidate every minute
      });

      if (!res.ok) {
        console.error(`Yampi API Error: ${res.status}`);
        yampiProducts = yampiBackupData; // Fallback to local cache on API failure
      } else {
        const yampiData = await res.json();
        yampiProducts = yampiData.data || [];
      }
    }

    // Map and merge
    const mergedProducts = data.products.map(localProduct => {
      const yampiProduct = yampiProducts.find(yp => String(yp.id) === String(localProduct.id));
      let product = localProduct;
      if (yampiProduct) {
        product = mapYampiProduct(localProduct, yampiProduct);
      }
      
      const nameLower = (product.name || '').toLowerCase();
      if (nameLower.includes('oversized') || nameLower.includes('oversize')) {
        product.collection = 'giants';
      }
      return product;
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
