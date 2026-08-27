import { SlideData } from '../../types/slide';

export const aimTrainerSlide: SlideData = {
  id: 'aim-trainer',
  type: 'standard',
  layout: 'tiles',
  badge: 'Core Gameplay',
  title: 'Oblivity: The Aim Trainer',
  subtitle: 'Sleek user interface and scenario tiles engineered for tactical shooters',
  totalSteps: 3,
  content: {
    leadText: 'An intuitive tile-based scenario selector designed to replicate genuine tactical FPS gunfights.',
    bulletPoints: [
      'Modern Tile Interface ("Kacheln") — Instant access to curated and community scenario playlists.',
      'Tactical FPS Simulation — Scenarios matching Valorant & CS2 angles, timings, and player movement physics.',
      'Visual Clarity & Customization — Clean minimalist aesthetic with custom crosshairs, FOV, and target meshes.',
    ],
    pillars: [
      {
        icon: 'LayoutGrid',
        title: 'Scenario Tiles (Kacheln)',
        description: 'Modular playlist cards allowing frictionless practice of specific aim sub-skills.',
      },
      {
        icon: 'Crosshair',
        title: 'Tac FPS Realism',
        description: 'Customized geometry matching Valorant sites, head-level angles, and peeker dynamics.',
      },
      {
        icon: 'Sliders',
        title: 'Hyper-Tuned Engine',
        description: 'Raw mouse input polling with sub-millisecond frame rendering and zero artificial smoothing.',
      },
    ],
  },
};
