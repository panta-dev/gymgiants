'use client';

import styles from './ColorSelector.module.css';

// Map color names to hex codes for UI
const COLOR_MAP = {
  'Preto': '#000000',
  'Branco': '#FFFFFF',
  'Cinza': '#808080',
  'Vermelho': '#DC143C',
  'Azul': '#0000FF',
  'Rosa': '#FFC0CB',
  'Verde': '#008000',
  'Amarelo': '#FFFF00',
};

export default function ColorSelector({ colors, selectedColor, onSelect }) {
  if (!colors || colors.length === 0) return null;

  return (
    <div className={styles.container}>
      <span className={styles.label}>Cor: <strong>{selectedColor || 'Selecione'}</strong></span>
      <div className={styles.grid}>
        {colors.map(color => {
          const hex = COLOR_MAP[color] || '#cccccc';
          return (
            <button
              key={color}
              className={`${styles.btn} ${selectedColor === color ? styles.active : ''}`}
              onClick={() => onSelect(color)}
              aria-pressed={selectedColor === color}
              aria-label={`Cor ${color}`}
              title={color}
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
