import React from 'react';
import { motion } from 'framer-motion';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 20, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
