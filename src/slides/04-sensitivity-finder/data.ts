import { SlideData } from '../../types/slide';

export const sensitivityFinderSlide: SlideData = {
  id: 'sensitivity-finder',
  type: 'standard',
  layout: 'sensitivity',
  badge: 'Pioneering Algorithm',
  title: 'Oblivity: Sensitivity Finder',
  subtitle: 'We invented the algorithmic sensitivity finder — backed by empirical data',
  totalSteps: 3,
  content: {
    leadText: 'Rather than guessing mouse DPI and sensitivity, Oblivity measures your micro-corrections and tracking stability across multiple days.',
    bulletPoints: [
      'Dynamic Multi-Sensitivity Benchmark — Tests a spectrum of sensitivities while evaluating mouse speed, accuracy, and smoothness.',
      'Biomechanical Performance Curve — Generates a mathematical bell curve pinpointing your optimal eDPI range.',
      'Game-Specific Calibration — Calibrates different profiles for precision tactical click-timing vs. high-velocity tracking games.',
      'Multi-Day Statistical Convergence — Evaluates performance across fatigue levels and sessions for permanent consistency.',
    ],
  },
};
