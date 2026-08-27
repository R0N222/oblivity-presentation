import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePresentation } from '../../context/PresentationContext';

export const AmbientBackground: React.FC = () => {
  const { currentSlide } = usePresentation();
  const isWhiteMode = currentSlide?.theme === 'light' || currentSlide?.id === 'aim-trainer';

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#0E1016]">
      <AnimatePresence mode="wait">
        {isWhiteMode ? (
          /* White Mode: Smooth Offwhite Matte Surface with Soft Studio Radial Illumination */
          <motion.div
            key="white-mode"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[#E8EAEF]"
            style={{
              background: `
                radial-gradient(ellipse 90% 70% at 50% 25%, #F4F6F9 0%, #E6E9EE 55%, #D6DAE2 100%)
              `
            }}
          >
            {/* Subtle matte texture overlay */}
            <div 
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
                backgroundSize: '24px 24px'
              }}
            />
            {/* Soft vignette along viewport edges */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/[0.02] via-transparent to-black/[0.06]" />
          </motion.div>
        ) : (
          /* Dark Mode: Smooth Dark Grey Matte Surface with Soft Radial Center Illumination */
          <motion.div
            key="dark-mode"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[#0E1016]"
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
        )}
      </AnimatePresence>
    </div>
  );
};
