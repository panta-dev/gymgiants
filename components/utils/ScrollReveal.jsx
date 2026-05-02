'use client';

import { useEffect, useRef } from 'react';

export default function ScrollReveal({ children, animation = 'fade-up', delay = 0, duration = 800 }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  const styles = {
    transitionDelay: `${delay}ms`,
    transitionDuration: `${duration}ms`
  };

  return (
    <div 
      ref={elementRef} 
      className={`reveal reveal-${animation}`} 
      style={styles}
    >
      {children}
    </div>
  );
}
