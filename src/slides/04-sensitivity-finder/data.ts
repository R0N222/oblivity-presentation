import { SlideData } from '../../types/slide';

export const sensitivityFinderSlide: SlideData = {
  id: 'sensitivity-finder',
  type: 'standard',
  layout: 'sensitivity',
  title: 'We invented the Sensitivity Finder',
  totalSteps: 2,
  content: {
    sensitivityPhases: [
      {
        phaseNumber: '01',
        title: 'Setting Up a Profile',
        items: [
          {
            id: 'select-game',
            stepNumber: '1',
            title: 'Select Game',
            videoUrl: '/assets/Features/Sens Finder/SelectGame.mp4',
            description: 'Select your tactical FPS title',
          },
          {
            id: 'select-aim-style',
            stepNumber: '2',
            title: 'Select Aim Style',
            videoUrl: '/assets/Features/Sens Finder/SelectAimStyle.mp4',
            description: 'Wrist, mixed, or forearm aiming',
          },
          {
            id: 'scan-mousepad',
            stepNumber: '3',
            title: 'Scan Mousepad',
            videoUrl: '/assets/Features/Sens Finder/ScanMousepad.mp4',
            description: 'Scan active mousepad bounds',
          },
        ],
      },
      {
        phaseNumber: '02',
        title: 'Multi-Day Game Specific Scenarios',
        items: [
          {
            id: 'angle-tracking',
            stepNumber: '1',
            title: 'Angle Tracking',
            videoUrl: '/assets/Features/Sens Finder/AngleTracking.mp4',
            description: 'Angle tracking benchmarking',
          },
          {
            id: 'horizontal-heads',
            stepNumber: '2',
            title: 'Horizontal Heads',
            videoUrl: '/assets/Features/Sens Finder/Horizontal Heads.mp4',
            description: 'Horizontal head precision click-timing',
          },
          {
            id: 'reactive-flick',
            stepNumber: '3',
            title: 'Reactive Flick',
            videoUrl: '/assets/Features/Sens Finder/ReactiveFlickScenario.mp4',
            description: 'High-speed reactive target acquisition',
          },
          {
            id: 'stretched-microflick',
            stepNumber: '4',
            title: 'Stretched Microflick',
            videoUrl: '/assets/Features/Sens Finder/Stretched Microflick.mp4',
            description: 'Micro-adjustment precision control',
          },
        ],
      },
      {
        phaseNumber: '03',
        title: 'Finding the Optimal Sensitivity',
        items: [
          {
            id: 'final-sensitivity',
            stepNumber: '1',
            title: 'Final Sensitivity',
            videoUrl: '/assets/Features/Sens Finder/FinalSensitivity.mp4',
            description: 'Final optimal sensitivity calculation',
          },
          {
            id: 'performance-chart',
            stepNumber: '2',
            title: 'Performance Chart',
            videoUrl: '/assets/Features/Sens Finder/PerformanceChart.mp4',
            description: 'Performance across sensitivity spectrum',
          },
          {
            id: 'sens-finder-completion',
            stepNumber: '3',
            title: 'Sens Finder Completion',
            videoUrl: '/assets/Features/Sens Finder/SensFinderCompletion.mp4',
            description: 'Empirical optimal sensitivity determined',
          },
        ],
      },
    ],
  },
};


