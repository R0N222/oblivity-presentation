import { SlideData } from '../../types/slide';

export const aimTrackerDataSlide: SlideData = {
  id: 'aim-tracker-data',
  type: 'standard',
  layout: 'data-measurement',
  badge: 'Telemetry & Benchmarks',
  title: 'Movement Segmentation & Pro Telemetry',
  subtitle: 'Deconstructing every gunfight into millisecond-accurate mechanical phases',
  totalSteps: 3,
  content: {
    bulletPoints: [
      'Crosshair Placement: Distance in pixels between resting crosshair and appearing enemy.',
      'Visual Reaction Time: Exact millisecond delay from enemy visibility to first mouse impulse.',
      'Movement Segmentation: Breaking flicks into Initial Impulse, Correction Vector, and Micro-adjustment.',
      'Path Efficiency & Over/Undershoot: Calculating cursor trajectory deviation against the optimal direct line.',
      'Click Timing Precision: Time window between crosshair entering hitbox and shot initiation.',
    ],
    metrics: [
      { value: '142ms', label: 'Pro Visual Reaction', detail: 'Top tier reaction baseline' },
      { value: '94.2%', label: 'Pro Path Efficiency', detail: 'Near-linear flick vectors' },
      { value: '<18ms', label: 'Click Window Delta', detail: 'Optimal trigger discipline' },
    ],
  },
};
