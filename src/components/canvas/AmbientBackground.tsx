import React from 'react';
import { motion } from 'framer-motion';

export const AmbientBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#0E1117]">
      {/* Primary Brand Red Glow Accent (Top-Right) */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.14, 0.22, 0.14],
          x: [0, 20, 0],
          y: [0, -15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[#FA142F] blur-[140px]"
      />

      {/* Secondary Deep Slate Orb (Bottom-Left) */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.35, 0.5, 0.35],
          x: [0, -25, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-40 -left-40 w-[700px] h-[700px] rounded-full bg-[#1A2234] blur-[160px]"
      />

      {/* Subtle Central Brand Accent Ambient */}
      <motion.div
        animate={{
          opacity: [0.03, 0.07, 0.03],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-[#FA142F] blur-[180px]"
      />

      {/* Subtle Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />
    </div>
  );
};
