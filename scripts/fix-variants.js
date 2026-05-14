const fs = require('fs');
const path = require('path');
const productsPath = path.join(process.cwd(), 'data', 'products.json');
const productsData = JSON.parse(fs.readFileSync(productsPath, 'utf8'));

productsData.products.forEach(p => {
  if (!p.variants) return;
  
  // Ensure variants exist for all sizes in p.sizes for each color in p.colors
  const colors = p.colors || [''];
  const sizes = p.sizes || [];
  
  colors.forEach(color => {
    sizes.forEach(size => {
      const exists = p.variants.find(v => (v.color || '') === color && (v.size || '') === size);
      if (!exists) {
        // Find a template variant of the same color (or first variant) to copy properties like image, price
        const template = p.variants.find(v => (v.color || '') === color) || p.variants[0];
        
        if (template) {
          const newVariant = { ...template };
          newVariant.size = size;
          newVariant.color = color;
          // Clean up yampi data so sync script can fill it fresh
          delete newVariant.yampiSkuId;
          delete newVariant.yampiSkuCode;
          // Modify local SKU slightly (e.g., GGNM00-1 for P)
          // We don't strictly need accurate local sku as Yampi handles checkout, but we'll try
          newVariant.sku = template.sku ? template.sku.replace(/-\d+$/, '-' + (sizes.indexOf(size) + 1)) : '';
          
          p.variants.push(newVariant);
        }
      }
    });
  });
});

fs.writeFileSync(productsPath, JSON.stringify(productsData, null, 2));
console.log('Fixed missing variants!');
