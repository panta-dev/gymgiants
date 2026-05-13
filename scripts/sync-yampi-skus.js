/**
 * Sync Yampi SKU IDs into products.json
 * 
 * Maps each variant in products.json to its corresponding Yampi numeric SKU ID
 * by matching product ID + size + color.
 */

const fs = require('fs');
const path = require('path');

const yampiProducts = require('../data/yampi-products.json');
const localData = require('../data/products.json');

function normalizeSize(size) {
  return (size || '').toLowerCase().trim();
}

function normalizeColor(color) {
  return (color || '').toLowerCase().trim();
}

function getYampiVariation(sku, name) {
  if (!sku.variations) return null;
  // Handle both array and {data: [...]} formats
  const variations = Array.isArray(sku.variations) ? sku.variations : sku.variations.data || sku.variations;
  const v = variations.find(v => v.name?.toLowerCase() === name.toLowerCase());
  return v ? v.value?.toLowerCase().trim() : null;
}

let matched = 0;
let unmatched = 0;

for (const localProduct of localData.products) {
  // Find matching Yampi product by ID
  const yampiProduct = yampiProducts.find(yp => String(yp.id) === String(localProduct.id));
  
  if (!yampiProduct) {
    console.warn(`⚠ No Yampi product found for: ${localProduct.name} (ID: ${localProduct.id})`);
    continue;
  }

  const yampiSkus = yampiProduct.skus?.data || [];
  
  if (!localProduct.variants || localProduct.variants.length === 0) {
    // Product without variants — match to first SKU
    if (yampiSkus.length > 0) {
      localProduct.yampiSkuId = yampiSkus[0].id;
      console.log(`✓ ${localProduct.name} → SKU ID: ${yampiSkus[0].id} (no variants)`);
      matched++;
    }
    continue;
  }

  for (const variant of localProduct.variants) {
    const localSize = normalizeSize(variant.size);
    const localColor = normalizeColor(variant.color);

    // Find matching Yampi SKU by size + color
    const matchingSku = yampiSkus.find(sku => {
      const yampiSize = getYampiVariation(sku, 'Tamanho');
      const yampiColor = getYampiVariation(sku, 'Cor');
      
      return normalizeSize(yampiSize) === localSize && 
             normalizeColor(yampiColor) === localColor;
    });

    if (matchingSku) {
      variant.yampiSkuId = matchingSku.id;
      variant.yampiSkuCode = matchingSku.sku;
      console.log(`  ✓ ${localProduct.name} [${localColor}/${localSize}] → SKU ID: ${matchingSku.id}`);
      matched++;
    } else {
      // Try matching by size only (if product has single color)
      const sizeOnlyMatch = yampiSkus.find(sku => {
        const yampiSize = getYampiVariation(sku, 'Tamanho');
        return normalizeSize(yampiSize) === localSize;
      });

      if (sizeOnlyMatch) {
        variant.yampiSkuId = sizeOnlyMatch.id;
        variant.yampiSkuCode = sizeOnlyMatch.sku;
        console.log(`  ✓ ${localProduct.name} [${localSize}] → SKU ID: ${sizeOnlyMatch.id} (size-only match)`);
        matched++;
      } else {
        console.warn(`  ✗ ${localProduct.name} [${localColor}/${localSize}] → NO MATCH`);
        unmatched++;
      }
    }
  }
}

// Save updated products.json
const outputPath = path.join(__dirname, '..', 'data', 'products.json');
fs.writeFileSync(outputPath, JSON.stringify(localData, null, 2));

console.log('\n════════════════════════════════════════');
console.log(`Matched: ${matched} | Unmatched: ${unmatched}`);
console.log(`Updated: ${outputPath}`);
console.log('════════════════════════════════════════');
