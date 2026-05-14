'use client';

import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      gap: 'var(--space-md)'
    }}>
      <motion.div
        animate={{
          rotate: 360
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'linear'
        }}
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '3px solid var(--color-gray-200)',
          borderTopColor: 'var(--color-primary)'
        }}
      />
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.875rem',
        color: 'var(--color-gray-600)',
        letterSpacing: '0.05em'
      }}>
        CARREGANDO...
      </p>
    </div>
  );
}
