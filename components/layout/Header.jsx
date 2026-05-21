'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../cart/CartContext';
import AnnouncementBar from './AnnouncementBar';
import styles from './Header.module.css';
import productsData from '../../data/products.json';

const products = productsData.products;

const NAV_LINKS = [
  { label: 'Início', href: '/' },
  { label: 'Loja', href: '/loja' },
  {
    label: 'Coleções', href: '/loja',
    children: [
      { label: 'Dragon Ball', href: '/colecao/dragon-ball' },
      { label: 'Jujutsu Kaisen', href: '/colecao/jujutsu-kaisen' },
      { label: 'Demon Slayer', href: '/colecao/demon-slayer' },
      { label: 'Naruto', href: '/colecao/naruto' },
      { label: 'Viral', href: '/colecao/viral' },
      { label: 'Essentials', href: '/colecao/essentials' },
    ]
  },
  { label: 'Giants', href: '/colecao/giants', accent: true },
  { label: 'Sobre', href: '/sobre' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const { cartCount, toggleCart } = useCart();
  const pathname = usePathname();
  const isHome = pathname === '/';
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim() === '') {
      setSearchResults([]);
      return;
    }
    const filtered = products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.collection.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
    setSearchResults(filtered);
  };

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = (mobileOpen || searchOpen) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen, searchOpen]);

  const headerClasses = [
    styles.header,
    scrolled ? styles.scrolled : '',
    isHome && !scrolled ? styles.transparent : ''
  ].join(' ');

  const announcementClasses = [
    styles.announcementTransparent,
    isHome && !scrolled ? styles.textWhite : styles.textDark,
    scrolled ? styles.announcementHidden : ''
  ].join(' ');

  return (
    <>
      <header className={headerClasses}>
        <AnnouncementBar className={announcementClasses} />
        <div className={`container ${styles.inner}`}>
          {/* Mobile menu button */}
          <button
            className={`${styles.hamburger} hide-desktop`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Fechar Menu" : "Abrir Menu"}
            aria-expanded={mobileOpen}
          >
            <span className={`${styles.hamburgerLine} ${mobileOpen ? styles.open : ''}`} aria-hidden="true" />
            <span className={`${styles.hamburgerLine} ${mobileOpen ? styles.open : ''}`} aria-hidden="true" />
            <span className={`${styles.hamburgerLine} ${mobileOpen ? styles.open : ''}`} aria-hidden="true" />
          </button>

          {/* Logo - Dynamic switching */}
          <Link href="/" className={styles.logoContainer} aria-label="Gym Giants - Início">
            <img 
              src={isHome && !scrolled ? "/logo-footer.png" : "/logo-dark.png"} 
              alt="Gym Giants Logo" 
              className={styles.logoImg} 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className={`${styles.nav} hide-mobile`}>
            {NAV_LINKS.map((link) => (
              <div
                key={link.label}
                className={styles.navItem}
                onMouseEnter={() => link.children && setDropdownOpen(link.label)}
                onMouseLeave={() => setDropdownOpen(null)}
              >
                {link.children ? (
                  <button 
                    className={styles.navLink}
                    aria-expanded={dropdownOpen === link.label}
                    aria-haspopup="true"
                    onClick={() => setDropdownOpen(dropdownOpen === link.label ? null : link.label)}
                  >
                    {link.label}
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className={styles.chevron}>
                      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    className={`${styles.navLink} ${link.accent ? styles.navLinkAccent : ''}`}
                  >
                    {link.label}
                  </Link>
                )}
                {link.children && dropdownOpen === link.label && (
                  <div className={styles.dropdown}>
                    {link.children.map((child) => (
                      <Link key={child.label} href={child.href} className={styles.dropdownLink}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className={styles.actions}>
            <button className={styles.iconBtn} onClick={() => setSearchOpen(true)} aria-label="Buscar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            <button className={styles.iconBtn} onClick={toggleCart} aria-label="Carrinho">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div className={styles.searchModal}>
          <div className={styles.searchOverlay} onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}></div>
          <div className={styles.searchContainer}>
            <form className={styles.searchForm} onSubmit={(e) => { e.preventDefault(); window.location.href = `/loja?search=${searchQuery}`; }}>
              <input 
                type="text" 
                placeholder="Buscar produtos, coleções..." 
                className={styles.searchInput} 
                autoFocus 
                value={searchQuery}
                onChange={handleSearchChange}
              />
              <button type="submit" className={styles.searchBtn}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              </button>
            </form>
            
            {searchResults.length > 0 && (
              <div className={styles.searchResults}>
                {searchResults.map(p => (
                  <Link 
                    key={p.id} 
                    href={`/produto/${p.slug}`} 
                    className={styles.searchResultItem}
                    onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}
                  >
                    <div className={styles.searchResultImgWrap}>
                      <img src={p.images[0]} alt={p.name} className={styles.searchResultImg} />
                    </div>
                    <div className={styles.searchResultInfo}>
                      <span className={styles.searchResultName}>{p.name}</span>
                      <span className={styles.searchResultPrice}>R$ {p.price.toFixed(2)}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
            
            {searchQuery.trim() !== '' && searchResults.length === 0 && (
              <div className={styles.noResults}>
                Nenhum produto encontrado para "{searchQuery}"
              </div>
            )}

            <button className={styles.searchClose} onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}>
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div 
              className="overlay is-active" 
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div 
              className={styles.mobileMenu}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <nav className={styles.mobileNav}>
                {NAV_LINKS.map((link) => (
                  <div key={link.label}>
                    {link.children ? (
                      <>
                        <button
                          className={styles.mobileNavLink}
                          onClick={() => setDropdownOpen(dropdownOpen === link.label ? null : link.label)}
                          aria-expanded={dropdownOpen === link.label}
                        >
                          {link.label}
                          <svg 
                            width="12" height="8" viewBox="0 0 10 6" fill="none" 
                            className={`${styles.chevron} ${dropdownOpen === link.label ? styles.chevronOpen : ''}`}
                          >
                            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                        <AnimatePresence>
                          {dropdownOpen === link.label && (
                            <motion.div 
                              className={styles.mobileSubnav}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              {link.children.map((child) => (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  className={styles.mobileSubnavLink}
                                  onClick={() => setMobileOpen(false)}
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={link.href}
                        className={`${styles.mobileNavLink} ${link.accent ? styles.mobileNavLinkAccent : ''}`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {link.label}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
