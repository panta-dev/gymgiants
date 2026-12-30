'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../product/ProductCard';
import styles from './LojaClient.module.css';

const COLLECTIONS = [
  { id: 'dragon-ball', label: 'Dragon Ball' },
  { id: 'jujutsu-kaisen', label: 'Jujutsu Kaisen' },
  { id: 'demon-slayer', label: 'Demon Slayer' },
  { id: 'naruto', label: 'Naruto' },
  { id: 'viral', label: 'Viral' },
  { id: 'essentials', label: 'Essentials' },
  { id: 'giants', label: 'Giants' },
];

const SIZES = ['p', 'm', 'g', 'gg'];

const PRICE_RANGES = [
  { id: 'all', label: 'Todos', min: 0, max: Infinity },
  { id: 'under80', label: 'Até R$80', min: 0, max: 80 },
  { id: '80to100', label: 'R$80 - R$100', min: 80, max: 100 },
  { id: 'over100', label: 'Acima de R$100', min: 100, max: Infinity },
];

const SORT_OPTIONS = [
  { id: 'newest', label: 'Mais Recentes' },
  { id: 'price-asc', label: 'Menor Preço' },
  { id: 'price-desc', label: 'Maior Preço' },
  { id: 'name-asc', label: 'A — Z' },
];

export default function LojaClient({ products }) {
  const [selectedCollections, setSelectedCollections] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleCollection = (id) => {
    setSelectedCollections(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const toggleSize = (size) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const clearFilters = () => {
    setSelectedCollections([]);
    setSelectedSizes([]);
    setPriceRange('all');
    setSortBy('newest');
  };

  const hasFilters = selectedCollections.length > 0 || selectedSizes.length > 0 || priceRange !== 'all';

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by collection
    if (selectedCollections.length > 0) {
      result = result.filter(p => selectedCollections.includes(p.collection));
    }

    // Filter by size
    if (selectedSizes.length > 0) {
      result = result.filter(p =>
        p.sizes?.some(s => selectedSizes.includes(s))
      );
    }

    // Filter by price range
    const range = PRICE_RANGES.find(r => r.id === priceRange);
    if (range && range.id !== 'all') {
      result = result.filter(p => p.price >= range.min && p.price < range.max);
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default: // newest
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [products, selectedCollections, selectedSizes, priceRange, sortBy]);

  const activeFilterCount = selectedCollections.length + selectedSizes.length + (priceRange !== 'all' ? 1 : 0);

  const FiltersContent = () => (
    <div className={styles.filtersInner}>
      {/* Collections */}
      <div className={styles.filterGroup}>
        <h3 className={styles.filterTitle}>Coleções</h3>
        <div className={styles.filterOptions}>
          {COLLECTIONS.map(col => {
            const count = products.filter(p => p.collection === col.id).length;
            const isActive = selectedCollections.includes(col.id);
            return (
              <button
                key={col.id}
                className={`${styles.filterChip} ${isActive ? styles.filterChipActive : ''}`}
                onClick={() => toggleCollection(col.id)}
              >
                {col.label}
                <span className={styles.filterCount}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sizes */}
      <div className={styles.filterGroup}>
        <h3 className={styles.filterTitle}>Tamanhos</h3>
        <div className={styles.sizeOptions}>
          {SIZES.map(size => {
            const isActive = selectedSizes.includes(size);
            return (
              <button
                key={size}
                className={`${styles.sizeChip} ${isActive ? styles.sizeChipActive : ''}`}
                onClick={() => toggleSize(size)}
              >
                {size.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className={styles.filterGroup}>
        <h3 className={styles.filterTitle}>Preço</h3>
        <div className={styles.priceOptions}>
          {PRICE_RANGES.map(range => (
            <label key={range.id} className={styles.radioLabel}>
              <input
                type="radio"
                name="price"
                value={range.id}
                checked={priceRange === range.id}
                onChange={() => setPriceRange(range.id)}
                className={styles.radioInput}
              />
              <span className={styles.radioCustom} />
              {range.label}
            </label>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button className={styles.clearBtn} onClick={clearFilters}>
          Limpar Filtros
        </button>
      )}
    </div>
  );

  return (
    <div className={styles.layout}>
      {/* Desktop Sidebar */}
      <aside className={styles.sidebar}>
        <FiltersContent />
      </aside>

      {/* Main Content */}
      <div className={styles.mainCol}>
        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.toolbarLeft}>
            <button
              className={styles.mobileFilterBtn}
              onClick={() => setMobileFiltersOpen(true)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="16" y2="12" /><line x1="4" y1="18" x2="12" y2="18" />
              </svg>
              Filtros
              {activeFilterCount > 0 && (
                <span className={styles.filterBadge}>{activeFilterCount}</span>
              )}
            </button>
            <span className={styles.resultCount}>
              {filteredProducts.length} {filteredProducts.length === 1 ? 'produto' : 'produtos'}
            </span>
          </div>

          <select
            className={styles.sortSelect}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.id} value={opt.id}>{opt.label}</option>
            ))}
          </select>
        </div>

        {/* Active Filters Chips */}
        {hasFilters && (
          <div className={styles.activeFilters}>
            {selectedCollections.map(col => (
              <span key={col} className={styles.activeChip}>
                {COLLECTIONS.find(c => c.id === col)?.label}
                <button onClick={() => toggleCollection(col)} aria-label="Remover filtro">✕</button>
              </span>
            ))}
            {selectedSizes.map(size => (
              <span key={size} className={styles.activeChip}>
                Tam: {size.toUpperCase()}
                <button onClick={() => toggleSize(size)} aria-label="Remover filtro">✕</button>
              </span>
            ))}
            {priceRange !== 'all' && (
              <span className={styles.activeChip}>
                {PRICE_RANGES.find(r => r.id === priceRange)?.label}
                <button onClick={() => setPriceRange('all')} aria-label="Remover filtro">✕</button>
              </span>
            )}
            <button className={styles.clearAllBtn} onClick={clearFilters}>Limpar tudo</button>
          </div>
        )}

        {/* Product Grid */}
        <div className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(product => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className={styles.emptyState}>
            <p>Nenhum produto encontrado com os filtros selecionados.</p>
            <button className="btn btn--outline" onClick={clearFilters}>Limpar Filtros</button>
          </div>
        )}
      </div>

      {/* Mobile Filter Sheet */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              className={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              className={styles.mobileSheet}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <div className={styles.sheetHeader}>
                <h3>Filtros</h3>
                <button onClick={() => setMobileFiltersOpen(false)} aria-label="Fechar filtros">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <FiltersContent />
              <div className={styles.sheetFooter}>
                <button
                  className="btn btn--primary btn--full btn--lg"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  Ver {filteredProducts.length} Produtos
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
