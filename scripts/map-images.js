const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, '..', 'data', 'products.json');
const imagesDir = path.join(__dirname, '..', 'public', 'images', 'products');

const productsData = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));
const files = fs.readdirSync(imagesDir);

// Mapping from handle/name to image filename base
// Based on CSV analysis and common sense
const manualMap = {
  'camiseta-naruto-minato-giants': 'minato',
  'camiseta-lua-superior-1-giants': 'kokushibou',
  'camiseta-lua-superior-giants': 'luasuperior',
  'camiseta-megumi-giants': 'mahoraga',
  'camiseta-toji-zenin-giants': 'tojifushi',
  'camiseta-maki': 'maki',
  'camiseta-inosuke': 'inosuke',
  'camiseta-fusao-vegeta-giants': 'vegetafusao',
  'camiseta-fusao-goku-giants': 'gokufusao',
  'camiseta-vegeta-suco-giants': 'vegetasuco',
  'camiseta-lendario-saiyajin-giants': 'lendariosaiajyn',
  'camiseta-majin-vegeta': 'majinvegeta',
  'camiseta-broly-giants': 'broly',
  'camiseta-vegeta-giants': 'vegeta',
  'camiseta-rengoku-giants': 'rengoku',
  'camiseta-berserk-giants': 'berzerk',
  'camiseta-uchiha-itachi': 'itachi',
  'camiseta-demon-giants': 'kokushibou',
  'camiseta-aesthetic-giants': 'zyzz',
  'camiseta-gojo-satoru': 'gojoou',
  'camiseta-itachi-giants': 'itachisi',
  'camiseta-choso-giants': 'choso',
  'camiseta-trenbonizado-giants': 'trembo',
  'camiseta-trembonizado-giants': 'trembo',
  'camiseta-toji-giants': 'toji',
  'camiseta-boo-giants': 'boo',
  'camiseta-infinito-gojo': 'infinito',
  'camiseta-florzinha-giants': 'florzinha',
  'camiseta-lindinha-giants': 'lindinha',
  'camiseta-docinho-giants': 'docinho',
  'camiseta-jesus-is-king-giants': 'jesus',
  'camiseta-gym-rat-giants': 'gymrat',
  'camiseta-giants-blue': 'giantsazulclaro-branco',
  'camiseta-giants-pink': 'giantsrosa-branco',
  'camiseta-giants-white': 'giantsbranco-preto',
  'camiseta-lince-black-giants': 'gatopreto-branco',
  'camiseta-lince-white-giants': 'gatobranco-preto'
};

function findFile(baseName) {
  // Try exact match with any extension
  const match = files.find(f => {
    const name = path.parse(f).name.toLowerCase();
    return name === baseName.toLowerCase() || name.startsWith(baseName.toLowerCase() + '_');
  });
  return match ? `/images/products/${match}` : null;
}

productsData.products.forEach(product => {
  const baseName = manualMap[product.id] || product.id.replace('camiseta-', '').replace('-giants', '');
  const imagePath = findFile(baseName);
  
  if (imagePath) {
    product.images = [imagePath];
    // Add generic back view if it exists
    const backImage = product.colors.includes('branco') ? findFile('costas_branca') : findFile('costas');
    if (backImage && !product.images.includes(backImage)) {
      product.images.push(backImage);
    }
    
    // Update variants
    product.variants.forEach(variant => {
      variant.image = imagePath;
    });
    
    console.log(`✅ Matched ${product.id} -> ${imagePath}`);
  } else {
    console.warn(`❌ No image found for ${product.id} (tried ${baseName})`);
  }
});

fs.writeFileSync(productsPath, JSON.stringify(productsData, null, 2), 'utf-8');
console.log('Done!');
