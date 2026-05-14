const fs = require('fs');
const path = require('path');

const productsPath = path.join(process.cwd(), 'data', 'products.json');
const productsData = JSON.parse(fs.readFileSync(productsPath, 'utf8'));

productsData.products.forEach(p => {
  p.sizes = ["p", "m", "g", "gg"];
});

fs.writeFileSync(productsPath, JSON.stringify(productsData, null, 2));
console.log('Sizes updated successfully!');
