const fs = require('fs');
const path = require('path');

const csvPath = path.join(__dirname, '..', '..', 'produtos-giants.csv');
const outputPath = path.join(__dirname, '..', 'data', 'products.json');

const csv = fs.readFileSync(csvPath, 'utf-8');
const lines = csv.split('\n');

// Parse CSV respecting quoted fields
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

// Collect all lines grouped by handle
const productMap = {};
let currentHandle = '';

for (let i = 1; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;
  
  const fields = parseCSVLine(line);
  const handle = fields[0] || currentHandle;
  currentHandle = handle;
  
  if (!productMap[handle]) {
    productMap[handle] = {
      handle,
      title: fields[1] || '',
      description: (fields[2] || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
      vendor: fields[3] || 'GymGiants',
      type: fields[5] || 'Camiseta',
      tags: (fields[6] || '').split(',').map(t => t.trim()).filter(Boolean),
      variants: [],
      images: []
    };
  }
  
  const product = productMap[handle];
  
  // Parse variant
  const color = fields[9] || '';
  const size = fields[12] || '';
  const sku = fields[17] || '';
  const price = parseFloat(fields[23]) || 0;
  const compareAt = parseFloat(fields[24]) || 0;
  const variantImage = fields[49] || '';
  
  if (size) {
    product.variants.push({ color, size, sku, price, compareAtPrice: compareAt, image: variantImage });
  }
  
  // Parse image
  const imgSrc = fields[31] || '';
  if (imgSrc && !product.images.includes(imgSrc)) {
    product.images.push(imgSrc);
  }
}

// Define collections mapping
const collectionMap = {
  'DragonBall': 'dragon-ball',
  'Jujutsu': 'jujutsu-kaisen',
  'Jujutsukaisen': 'jujutsu-kaisen',
  'naruto': 'naruto',
  'Itachi': 'naruto',
  'Lince': 'essentials',
  'Jesus': 'viral',
  'Toji': 'jujutsu-kaisen',
  'Gojo': 'jujutsu-kaisen',
};

function getCollection(tags, title) {
  for (const [key, col] of Object.entries(collectionMap)) {
    if (tags.some(t => t.toLowerCase().includes(key.toLowerCase()))) return col;
  }
  const titleLower = title.toLowerCase();
  if (titleLower.includes('berserk')) return 'viral';
  if (titleLower.includes('demon') || titleLower.includes('kokushibo') || titleLower.includes('rengoku') || titleLower.includes('inosuke') || titleLower.includes('lua superior')) return 'demon-slayer';
  if (titleLower.includes('florzinha') || titleLower.includes('lindinha') || titleLower.includes('docinho')) return 'viral';
  if (titleLower.includes('trembonizado') || titleLower.includes('gym rat') || titleLower.includes('aesthetic')) return 'viral';
  if (titleLower.includes('giants blue') || titleLower.includes('giants pink') || titleLower.includes('giants white')) return 'essentials';
  if (titleLower.includes('goku') || titleLower.includes('vegeta') || titleLower.includes('broly') || titleLower.includes('boo') || titleLower.includes('majin') || titleLower.includes('saiyajin')) return 'dragon-ball';
  if (titleLower.includes('megumi') || titleLower.includes('maki') || titleLower.includes('choso') || titleLower.includes('toji') || titleLower.includes('gojo')) return 'jujutsu-kaisen';
  if (titleLower.includes('naruto') || titleLower.includes('minato') || titleLower.includes('itachi')) return 'naruto';
  return 'essentials';
}

// Build final products array
const products = Object.values(productMap)
  .filter(p => p.title && p.variants.length > 0)
  .map(p => {
    const mainVariant = p.variants[0];
    const colors = [...new Set(p.variants.map(v => v.color).filter(Boolean))];
    const sizes = [...new Set(p.variants.map(v => v.size).filter(Boolean))];
    
    return {
      id: p.handle,
      slug: p.handle,
      name: p.title.replace(' Giants', '').replace(' GymGiants', ''),
      fullName: p.title,
      description: p.description,
      price: mainVariant.price,
      compareAtPrice: mainVariant.compareAtPrice || null,
      colors,
      sizes,
      collection: getCollection(p.tags, p.title),
      tags: p.tags,
      images: p.images.length > 0 ? p.images : [mainVariant.image].filter(Boolean),
      variants: p.variants,
      isNew: false,
      isBestseller: false,
      material: 'Algodão Premium',
      gender: 'Unissex',
    };
  })
  .filter(p => p.price > 0); // Remove Berserk with R$0

// Mark some as bestsellers / new
const bestsellers = ['camiseta-toji-giants', 'camiseta-gojo-satoru', 'camiseta-majin-vegeta', 'camiseta-itachi-giants', 'camiseta-fusao-vegeta-giants', 'camiseta-trenbonizado-giants', 'camiseta-vegeta-giants', 'camiseta-jesus-is-king-giants'];
const newItems = ['camiseta-naruto-minato-giants', 'camiseta-lua-superior-1-giants', 'camiseta-choso-giants', 'camiseta-infinito-gojo'];

products.forEach(p => {
  if (bestsellers.includes(p.id)) p.isBestseller = true;
  if (newItems.includes(p.id)) p.isNew = true;
});

// Collections metadata
const collections = [
  { id: 'dragon-ball', name: 'Dragon Ball', slug: 'dragon-ball', description: 'O poder dos Saiyajins no seu treino.', count: products.filter(p => p.collection === 'dragon-ball').length },
  { id: 'jujutsu-kaisen', name: 'Jujutsu Kaisen', slug: 'jujutsu-kaisen', description: 'Energia amaldiçoada no shape.', count: products.filter(p => p.collection === 'jujutsu-kaisen').length },
  { id: 'demon-slayer', name: 'Demon Slayer', slug: 'demon-slayer', description: 'A respiração que faltava no seu treino.', count: products.filter(p => p.collection === 'demon-slayer').length },
  { id: 'naruto', name: 'Naruto', slug: 'naruto', description: 'O caminho ninja da evolução.', count: products.filter(p => p.collection === 'naruto').length },
  { id: 'viral', name: 'Viral', slug: 'viral', description: 'As estampas que dominam a internet.', count: products.filter(p => p.collection === 'viral').length },
  { id: 'essentials', name: 'Essentials', slug: 'essentials', description: 'O básico que não é básico.', count: products.filter(p => p.collection === 'essentials').length },
];

const output = { products, collections };

// Ensure data directory exists
const dataDir = path.dirname(outputPath);
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

fs.writeFileSync(outputPath, JSON.stringify(output, null, 2), 'utf-8');
console.log(`✅ Generated ${products.length} products in ${collections.length} collections`);
console.log('Collections:', collections.map(c => `${c.name} (${c.count})`).join(', '));
