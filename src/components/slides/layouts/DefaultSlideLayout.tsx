import React from 'react';
import { SlideData } from '../../../config/slides.config';
import { SlideHeader } from '../SlideHeader';
import { CheckCircle2 } from 'lucide-react';

interface LayoutProps {
  slide: SlideData;
}

export const DefaultSlideLayout: React.FC<LayoutProps> = ({ slide }) => {
  return (
    <div className="max-w-5xl mx-auto w-full px-6">
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />
      {slide.content.leadText && (
        <p className="text-lg text-gray-300 font-light leading-relaxed mb-6">
          {slide.content.leadText}
        </p>
      )}
      <div className="space-y-4">
        {slide.content.bulletPoints?.map((pt, idx) => (
          <div key={idx} className="p-4 rounded-lg bg-dark-surface1 border border-white/10 flex items-start gap-3 shadow-md">
            <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
            <p className="text-gray-200 font-light">{pt}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
