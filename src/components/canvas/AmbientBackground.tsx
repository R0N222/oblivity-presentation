import React from 'react';
import { motion } from 'framer-motion';

export const AmbientBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#0E1016]">
      {/* Smooth Dark Grey Matte Studio Surface with Soft Radial Center Illumination */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 85% 65% at 50% 32%, #262B37 0%, #1A1E27 48%, #10131A 82%, #0A0C10 100%)
          `
        }}
      >
        {/* Very subtle matte studio surface texture */}
        <div 
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(#FFF 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
        {/* Soft edge shading */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40 pointer-events-none" />
      </motion.div>
    </div>
  );
};
