import { SlideData } from '../../types/slide';

export const aimTrackerTechSlide: SlideData = {
  id: 'aim-tracker-tech',
  type: 'standard',
  layout: 'tech-pipeline',
  badge: 'Computer Vision & ML',
  title: 'Aim Tracker: The Technical Pipeline',
  subtitle: 'Multiple custom machine learning models working in unison to build a comprehensive understanding of gameplay',
  totalSteps: 0,
  content: {
    heroVariant: 'segment',
    tagline: 'Video input -> Interpretation -> Aim Mechanics Performance Data',
    leadText: 'Using computer vision and custom labeled datasets, Aim Tracker inspects gameplay without requiring intrusive game-client hooks.',
    detectionSystems: [
      {
        id: 'player-detection',
        title: 'Player Detection',
        color: '#FA145F',
        description: 'Detects T, CT, corpses, and player heads frame-by-frame.',
      },
      {
        id: 'team-detection',
        title: 'Team Detection',
        color: '#14FA17',
        description: 'Interprets the HUD to understand whether T or CT is the enemy.',
      },
      {
        id: 'kill-death-detection',
        title: 'Kill & Death Detection',
        color: '#FAE314',
        description: 'Kill animations identify when a duel was successful.',
      },
      {
        id: 'shot-detection',
        title: 'Shot Detection',
        color: '#1436FA',
        description: 'Shots are detected through real-time changes in the ammo counter.',
      },
    ],
  },
};
