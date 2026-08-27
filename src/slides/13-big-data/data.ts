import { SlideData } from '../../types/slide';

export const bigDataSlide: SlideData = {
  id: 'big-data',
  type: 'standard',
  layout: 'big-data',
  badge: 'Statistical Depth',
  title: 'Big Data Makes It Possible',
  subtitle: 'Recording full-resolution telemetry and benchmarking against global skill tiers',
  totalSteps: 3,
  content: {
    leadText: 'Every frame and mouse impulse is captured in a high-density replay store, enabling unprecedented statistical depth.',
    bulletPoints: [
      'Full Resolution Recording — Frame-by-frame mouse telemetry, acceleration curves, and sub-pixel deviation.',
      'Multi-Subsystem Analysis — Automated isolation of overshoot, undershoot, path jitter, and tension hesitation.',
      'Global Peer Benchmarking — "You make this micro-correction error 10% more frequently than other aimers in your skill tier."',
    ],
    metrics: [
      { value: '1000Hz', label: 'Polling Ingestion Rate', detail: 'Sub-millisecond data fidelity' },
      { value: '10+', label: 'Aim Sub-Systems Analyzed', detail: 'Flick, micro, tracking, etc.' },
      { value: 'Top 1%', label: 'Percentile Benchmarking', detail: 'Against competitive rank data' },
    ],
  },
};
