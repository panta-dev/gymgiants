// Script to fetch Yampi products and SKU IDs via the correct API
// Usage: node scripts/fetch-yampi-skus.js

const YAMPI_TOKEN = 'WoKrRkAsc85JHmk5TAykUgOU0SgCs5uVrEOKl16C';
const YAMPI_SECRET = 'sk_ZrPzi2BvRzfoKnmTfUN88ILnGlqmuV5GtdIR1';
const ALIAS = 'gym-giants';
const BASE_URL = `https://api.dooki.com.br/v2/${ALIAS}`;

async function fetchAllProducts() {
  let page = 1;
  let allProducts = [];
  let hasMore = true;

  while (hasMore) {
    const url = `${BASE_URL}/catalog/products?include=skus&page=${page}&limit=50`;
    console.log(`Fetching page ${page}...`);
    
    const res = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        'User-Token': YAMPI_TOKEN,
        'User-Secret-Key': YAMPI_SECRET,
      }
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(`API Error (${res.status}):`, text.substring(0, 500));
      throw new Error(`API returned ${res.status}`);
    }

    const data = await res.json();
    
    if (data.data && data.data.length > 0) {
      allProducts = allProducts.concat(data.data);
      console.log(`  Got ${data.data.length} products (total: ${allProducts.length})`);
    }

    // Check pagination
    if (data.meta?.pagination?.total_pages > page) {
      page++;
    } else {
      hasMore = false;
    }
  }

  return allProducts;
}

async function main() {
  try {
    console.log('=== Yampi SKU Fetcher ===');
    console.log(`API Base: ${BASE_URL}`);
    console.log('');

    const products = await fetchAllProducts();
    console.log(`\nTotal products fetched: ${products.length}\n`);

    // Print each product with its SKUs
    for (const product of products) {
      console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
      console.log(`Product: ${product.name}`);
      console.log(`  ID: ${product.id}`);
      console.log(`  Slug: ${product.slug}`);
      console.log(`  Active: ${product.is_active}`);
      
      if (product.skus?.data) {
        console.log(`  SKUs (${product.skus.data.length}):`);
        for (const sku of product.skus.data) {
          const variations = sku.variations?.data?.map(v => `${v.name}: ${v.value}`).join(', ') || 'no variations';
          console.log(`    - SKU ID: ${sku.id} | Code: ${sku.sku} | Price: R$${sku.price_sale || sku.price_cost} | ${variations}`);
        }
      }
    }

    // Save raw data for mapping
    const fs = require('fs');
    const outputPath = require('path').join(__dirname, '..', 'data', 'yampi-products.json');
    fs.writeFileSync(outputPath, JSON.stringify(products, null, 2));
    console.log(`\nRaw data saved to: ${outputPath}`);

  } catch (err) {
    console.error('Fatal error:', err.message);
    process.exit(1);
  }
}

main();
