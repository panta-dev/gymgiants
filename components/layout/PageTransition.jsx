'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

// Fade-in apenas no primeiro carregamento da página.
// Navegações internas (cliques) trocam o conteúdo instantaneamente,
// sem fade, sem exit e sem espera.
export default function PageTransition({ children }) {
  const pathname = usePathname();
  const firstPathname = useRef(pathname);
  const hasNavigated = useRef(false);

  useEffect(() => {
    if (pathname !== firstPathname.current) {
      hasNavigated.current = true;
    }
  }, [pathname]);

  const animateFirstLoad = pathname === firstPathname.current && !hasNavigated.current;

  return (
    <motion.div
      key={pathname}
      initial={animateFirstLoad ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={animateFirstLoad ? { duration: 0.4, ease: 'easeInOut' } : { duration: 0 }}
    >
      {children}
    </motion.div>
  );
}
