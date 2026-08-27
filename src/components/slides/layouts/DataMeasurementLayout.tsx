import React from 'react';
import { SlideData } from '../../../config/slides.config';
import { SlideHeader } from '../SlideHeader';

interface LayoutProps {
  slide: SlideData;
}

export const DataMeasurementLayout: React.FC<LayoutProps> = ({ slide }) => {
  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-4">
        {/* Movement Segmentation Timeline Diagram */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-dark-surface1 border border-white/10 space-y-4 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-display text-white uppercase tracking-wider font-light">
                Engagement Movement Segmentation
              </h4>
              <span className="text-xs font-mono text-brand">Millisecond Resolution</span>
            </div>

            {/* Timeline phases */}
            <div className="space-y-2 font-mono text-xs">
              <div className="p-2.5 rounded-lg bg-dark-surface2/80 border border-white/5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-gray-300">Visual Reaction</span>
                </div>
                <span className="text-emerald-400">~140ms</span>
              </div>

              <div className="p-2.5 rounded-lg bg-dark-surface2/80 border border-white/5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand" />
                  <span className="text-gray-300">Initial Flick Impulse</span>
                </div>
                <span className="text-brand">3.2 px/ms</span>
              </div>

              <div className="p-2.5 rounded-lg bg-dark-surface2/80 border border-white/5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <span className="text-gray-300">Correction & Micro-Vector</span>
                </div>
                <span className="text-cyan-400">&lt; 38ms</span>
              </div>

              <div className="p-2.5 rounded-lg bg-dark-surface2/80 border border-white/5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="text-gray-300">Click Timing Precision</span>
                </div>
                <span className="text-amber-400">Exact Frame Hit</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-center">
              {slide.content.metrics?.map((m, idx) => (
                <div key={idx} className="p-2 rounded-md bg-white/5 shadow-sm">
                  <div className="text-base font-display font-light text-brand">{m.value}</div>
                  <div className="text-[10px] text-gray-400">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pro Scatter Benchmark Plot (Casual vs Monesy vs Nocries) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-dark-surface1 border border-white/10 space-y-4 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-display text-white uppercase tracking-wider font-light">
                  Pro vs Casual Speed / Distance Benchmark
                </h4>
                <p className="text-[11px] text-gray-400 font-light">Speed (px/ms) over Target Distance (px)</p>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-mono">
                <span className="flex items-center gap-1 text-cyan-400">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" /> Nocries
                </span>
                <span className="flex items-center gap-1 text-purple-400">
                  <span className="w-2 h-2 rounded-full bg-purple-400" /> Monesy
                </span>
                <span className="flex items-center gap-1 text-pink-500">
                  <span className="w-2 h-2 rounded-full bg-pink-500" /> Casual
                </span>
              </div>
            </div>

            {/* Scatter Simulation Grid */}
            <div className="h-48 w-full bg-dark-surface2/50 rounded-lg p-3 relative border border-white/5 overflow-hidden flex flex-col justify-between shadow-inner">
              {/* Diagonal regression trendlines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Pro Trendline */}
                <line x1="10%" y1="90%" x2="90%" y2="15%" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
                {/* Casual Trendline */}
                <line x1="10%" y1="85%" x2="90%" y2="45%" stroke="#EC4899" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
              </svg>

              {/* Simulated Scatter Nodes */}
              <div className="relative w-full h-full">
                {/* Nocries nodes (Blue) */}
                <div className="absolute top-[35%] left-[55%] w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38BDF8]" />
                <div className="absolute top-[25%] left-[70%] w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38BDF8]" />
                <div className="absolute top-[65%] left-[30%] w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38BDF8]" />
                <div className="absolute top-[18%] left-[82%] w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#38BDF8]" />

                {/* Monesy nodes (Purple) */}
                <div className="absolute top-[28%] left-[62%] w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_#C084FC]" />
                <div className="absolute top-[48%] left-[45%] w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_#C084FC]" />
                <div className="absolute top-[75%] left-[22%] w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_#C084FC]" />

                {/* Casual nodes (Pink) */}
                <div className="absolute top-[52%] left-[40%] w-2 h-2 rounded-full bg-pink-500 opacity-80" />
                <div className="absolute top-[60%] left-[60%] w-2 h-2 rounded-full bg-pink-500 opacity-80" />
                <div className="absolute top-[70%] left-[50%] w-2 h-2 rounded-full bg-pink-500 opacity-80" />
                <div className="absolute top-[82%] left-[28%] w-2 h-2 rounded-full bg-pink-500 opacity-80" />
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 pt-1">
                <span>0 px Distance</span>
                <span>400 px Distance</span>
              </div>
            </div>

            <p className="text-xs text-gray-400 font-light">
              Pro aimers exhibit significantly higher velocity slope with near-zero trajectory variance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
