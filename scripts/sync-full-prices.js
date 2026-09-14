const fs = require('fs');
const path = require('path');

const YAMPI_TOKEN = 'WoKrRkAsc85JHmk5TAykUgOU0SgCs5uVrEOKl16C';
const YAMPI_SECRET = 'sk_ZrPzi2BvRzfoKnmTfUN88ILnGlqmuV5GtdIR1';
const ALIAS = 'gym-giants';
const BASE_URL = `https://api.dooki.com.br/v2/${ALIAS}`;

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function syncAll() {
  const productsFilePath = path.join(__dirname, '../data/products.json');
  const yampiBackupPath = path.join(__dirname, '../data/yampi-products.json');
  
  const localData = JSON.parse(fs.readFileSync(productsFilePath, 'utf8'));

  console.log('1. Buscando todos os produtos e SKUs atuais da Yampi...');
  let allYampiProducts = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const res = await fetch(`${BASE_URL}/catalog/products?include=skus,images&page=${page}&limit=50`, {
      headers: {
        'User-Token': YAMPI_TOKEN,
        'User-Secret-Key': YAMPI_SECRET,
      }
    });

    if (!res.ok) {
      throw new Error(`Erro ao buscar página ${page}: ${res.status}`);
    }

    const data = await res.json();
    if (data.data && data.data.length > 0) {
      allYampiProducts = allYampiProducts.concat(data.data);
    }

    if (data.meta?.pagination?.total_pages > page) {
      page++;
    } else {
      hasMore = false;
    }
  }

  console.log(`Total de produtos obtidos da Yampi: ${allYampiProducts.length}`);

  let updatedSkusCount = 0;

  for (let i = 0; i < allYampiProducts.length; i++) {
    const yp = allYampiProducts[i];
    const lp = localData.products.find(p => String(p.id) === String(yp.id));

    if (!lp) {
      console.log(`Pulando produto Yampi sem correspondente local: ${yp.name}`);
      continue;
    }

    const targetPrice = lp.price; // ex: 109.90
    const targetCompareAtPrice = lp.compareAtPrice; // ex: 129.90

    console.log(`\n[${i + 1}/${allYampiProducts.length}] Atualizando: ${yp.name} -> R$ ${targetPrice} (de: R$ ${targetCompareAtPrice})`);

    const skus = yp.skus?.data || [];
    for (const sku of skus) {
      const variationIds = (sku.variations || []).map(v => v.value_id).filter(Boolean);

      const updatePayload = {
        product_id: sku.product_id,
        sku: sku.sku,
        title: sku.title,
        price_cost: sku.price_cost || 0,
        price_sale: targetCompareAtPrice,
        price_discount: targetPrice,
        variations_values_ids: variationIds
      };

      try {
        const putRes = await fetch(`${BASE_URL}/catalog/skus/${sku.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'User-Token': YAMPI_TOKEN,
            'User-Secret-Key': YAMPI_SECRET,
          },
          body: JSON.stringify(updatePayload)
        });

        if (putRes.ok) {
          updatedSkusCount++;
          process.stdout.write('.');
          // Atualiza o objeto na memória
          sku.price_sale = targetCompareAtPrice;
          sku.price_discount = targetPrice;
        } else {
          const err = await putRes.text();
          console.error(`\nErro no SKU ${sku.id}: ${putRes.status} - ${err.substring(0, 100)}`);
        }
      } catch (err) {
        console.error(`\nExceção no SKU ${sku.id}:`, err.message);
      }

      await sleep(70);
    }
  }

  console.log(`\n\nTotal de SKUs atualizados na Yampi: ${updatedSkusCount}`);

  // Atualiza também o cache local yampi-products.json
  fs.writeFileSync(yampiBackupPath, JSON.stringify(allYampiProducts, null, 2), 'utf8');
  console.log('✅ yampi-products.json atualizado com os novos preços da Yampi!');
}

syncAll().catch(console.error);
