import { SlideData } from '../../types/slide';

export const hardwareTrackingSlide: SlideData = {
  id: 'hardware-tracking',
  type: 'standard',
  layout: 'hardware-tracking',
  badge: 'Peripherals & Ergonomics',
  title: 'Expanding Telemetry: Peripherals & Ergonomics',
  subtitle: 'Correlating mouse hardware, grip styles, and hand dimensions with in-game precision',
  totalSteps: 3,
  content: {
    leadText: 'Unlocking a new dimension of esports analytics: understanding how physical hardware shape and grip mechanics dictate aiming outcomes.',
    bulletPoints: [
      'Mouse Onboarding Profiling — Gathering mouse model, weight, sensor settings, and mousepad friction profiles.',
      'Ergonomic Correlation Matrix — Analyzing correlations between mouse shape (hump placement, grip width), hand dimensions, and aim efficiency.',
      'Universal Strength & Weakness Index — Tracking player tendencies across different game engines, angles, and speeds.',
    ],
    pillars: [
      {
        icon: 'Mouse',
        title: 'Mouse Shape & Grip Styles',
        description: 'Claw vs Palm vs Fingertip performance data across flick speed and micro-corrections.',
      },
      {
        icon: 'Hand',
        title: 'Hand Dimensions & Ergonomics',
        description: 'Correlating hand length/width with vertical path stability and fatigue onset.',
      },
      {
        icon: 'Brain',
        title: 'Tension & Fatigue Analytics',
        description: 'Detecting physical tension bottlenecks during prolonged high-pressure clutch situations.',
      },
    ],
  },
};
