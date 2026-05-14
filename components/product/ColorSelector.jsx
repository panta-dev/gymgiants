'use client';

import styles from './ColorSelector.module.css';

// Map color names to hex codes for UI
const COLOR_MAP = {
  'preto': '#000000',
  'branco': '#FFFFFF',
  'cinza': '#808080',
  'vermelho': '#DC143C',
  'azul': '#0000FF',
  'rosa': '#FFC0CB',
  'verde': '#008000',
  'amarelo': '#FFFF00',
};

export default function ColorSelector({ colors, selectedColor, onSelect }) {
  if (!colors || colors.length === 0) return null;

  return (
    <div className={styles.container}>
      <span className={styles.label}>Cor: <strong>{selectedColor ? selectedColor.charAt(0).toUpperCase() + selectedColor.slice(1).toLowerCase() : 'Selecione'}</strong></span>
      <div className={styles.grid}>
        {colors.map(color => {
          const hex = COLOR_MAP[color.toLowerCase()] || '#cccccc';
          const capitalizedColor = color.charAt(0).toUpperCase() + color.slice(1).toLowerCase();
          return (
            <button
              key={color}
              className={`${styles.btn} ${selectedColor === color ? styles.active : ''}`}
              onClick={() => onSelect(color)}
              aria-pressed={selectedColor === color}
              aria-label={`Cor ${capitalizedColor}`}
              title={capitalizedColor}
            >
              <span 
                className={styles.swatch} 
                style={{ backgroundColor: hex }} 
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
