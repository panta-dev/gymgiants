import data from '../../../data/products.json';

// Feed de produtos para o Google Merchant Center.
// Gerado a partir do mesmo catálogo que alimenta o site, para preço,
// título e disponibilidade baterem com a página de destino.
// URL pública: /feed/google

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://gymgiants.vercel.app').replace(/\/$/, '');

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function absoluteUrl(path) {
  if (!path) return '';
  return path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

function money(value) {
  return `${Number(value).toFixed(2)} BRL`;
}

export function GET() {
  const items = [];

  for (const product of data.products) {
    const variants = product.variants?.length
      ? product.variants
      : [{ sku: product.id, color: product.colors?.[0], size: product.sizes?.[0], price: product.price, compareAtPrice: product.compareAtPrice }];

    for (const variant of variants) {
      const price = Number(variant.price ?? product.price);
      const compareAt = Number(variant.compareAtPrice ?? product.compareAtPrice ?? 0);
      const onSale = compareAt > price;
      const color = variant.color || product.colors?.[0] || '';
      const size = (variant.size || '').toUpperCase();
      const title = [product.fullName || product.name, color, size].filter(Boolean).join(' - ');
      const image = absoluteUrl(variant.image || product.images?.[0]);

      items.push(`    <item>
      <g:id>${escapeXml(variant.sku || `${product.id}-${color}-${size}`)}</g:id>
      <g:item_group_id>${escapeXml(product.id)}</g:item_group_id>
      <g:title>${escapeXml(title.slice(0, 150))}</g:title>
      <g:description>${escapeXml((product.description || product.fullName || product.name).slice(0, 5000))}</g:description>
      <g:link>${escapeXml(`${SITE_URL}/produto/${product.slug}`)}</g:link>
      <g:image_link>${escapeXml(image)}</g:image_link>
      <g:availability>in_stock</g:availability>
      <g:price>${money(onSale ? compareAt : price)}</g:price>${onSale ? `
      <g:sale_price>${money(price)}</g:sale_price>` : ''}
      <g:brand>Gym Giants</g:brand>
      <g:condition>new</g:condition>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>Apparel &amp; Accessories &gt; Clothing &gt; Shirts &amp; Tops &gt; T-Shirts</g:google_product_category>
      <g:color>${escapeXml(color)}</g:color>
      <g:size>${escapeXml(size)}</g:size>
      <g:gender>unisex</g:gender>
      <g:age_group>adult</g:age_group>${product.material ? `
      <g:material>${escapeXml(product.material)}</g:material>` : ''}
    </item>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Gym Giants</title>
    <link>${SITE_URL}</link>
    <description>Camisetas oversized Gym Giants</description>
${items.join('\n')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
