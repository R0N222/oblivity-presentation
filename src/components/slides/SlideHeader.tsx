import React from 'react';

interface SlideHeaderProps {
  title: string;
  subtitle?: string;
}

export const SlideHeader: React.FC<SlideHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="space-y-3 mb-6">
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-light md:font-normal tracking-tight text-white leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-3xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};
