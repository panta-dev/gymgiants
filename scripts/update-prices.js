const fs = require('fs');
const path = require('path');

const YAMPI_TOKEN = 'WoKrRkAsc85JHmk5TAykUgOU0SgCs5uVrEOKl16C';
const YAMPI_SECRET = 'sk_ZrPzi2BvRzfoKnmTfUN88ILnGlqmuV5GtdIR1';
const ALIAS = 'gym-giants';
const BASE_URL = `https://api.dooki.com.br/v2/${ALIAS}`;

const PRICE_TIERS = [
  { price: 109.90, compareAtPrice: 129.90 },
  { price: 119.90, compareAtPrice: 139.90 },
  { price: 129.90, compareAtPrice: 149.90 },
  { price: 139.90, compareAtPrice: 159.90 },
  { price: 149.90, compareAtPrice: 169.90 },
];

async function updateYampiSkuPrice(skuId, price, promotionalPrice) {
  const url = `${BASE_URL}/catalog/skus/${skuId}`;
  try {
    const res = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'User-Token': YAMPI_TOKEN,
        'User-Secret-Key': YAMPI_SECRET,
      },
      body: JSON.stringify({
        price: price,
        promotional_price: promotionalPrice,
      }),
    });
    return res.ok;
  } catch (err) {
    return false;
  }
}

async function updateYampiProductPrice(productId, price, promotionalPrice) {
  const url = `${BASE_URL}/catalog/products/${productId}`;
  try {
    const res = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'User-Token': YAMPI_TOKEN,
        'User-Secret-Key': YAMPI_SECRET,
      },
      body: JSON.stringify({
        price: price,
        promotional_price: promotionalPrice,
      }),
    });
    return res.ok;
  } catch (err) {
    return false;
  }
}

async function main() {
  const productsFilePath = path.join(__dirname, '../data/products.json');
  const productsData = JSON.parse(fs.readFileSync(productsFilePath, 'utf8'));

  console.log(`Iniciando atualização de ${productsData.products.length} produtos...`);

  for (let i = 0; i < productsData.products.length; i++) {
    const product = productsData.products[i];
    
    let tier;
    const nameLower = product.name.toLowerCase();
    if (nameLower.includes('oversized') || product.isBestseller) {
      tier = PRICE_TIERS[3 + (i % 2)]; // 139.90 ou 149.90
    } else {
      tier = PRICE_TIERS[i % 3]; // 109.90, 119.90 ou 129.90
    }

    product.price = tier.price;
    product.compareAtPrice = tier.compareAtPrice;

    console.log(`[${i + 1}/${productsData.products.length}] ${product.name} -> R$ ${tier.price.toFixed(2)} (de: R$ ${tier.compareAtPrice.toFixed(2)})`);

    if (product.id) {
      await updateYampiProductPrice(product.id, tier.compareAtPrice, tier.price);
    }

    if (product.variants && product.variants.length > 0) {
      for (const variant of product.variants) {
        variant.price = tier.price;
        variant.compareAtPrice = tier.compareAtPrice;

        if (variant.yampiSkuId) {
          await updateYampiSkuPrice(variant.yampiSkuId, tier.compareAtPrice, tier.price);
          await new Promise(r => setTimeout(r, 60));
        }
      }
    }
  }

  fs.writeFileSync(productsFilePath, JSON.stringify(productsData, null, 2), 'utf8');
  console.log('CONCLUIDO_COM_SUCESSO');
}

main().catch(console.error);
