import React from 'react';
import { motion } from 'framer-motion';
import { usePresentation } from '../../context/PresentationContext';

export const ProgressBar: React.FC = () => {
  const { progressPercent } = usePresentation();

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-white/5 overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-brand-bright to-brand shadow-[0_0_12px_rgba(250,20,47,0.8)]"
        initial={{ width: '0%' }}
        animate={{ width: `${progressPercent}%` }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      />
    </div>
  );
};
