import { SlideData } from '../../types/slide';

export const aimTrainerSlide: SlideData = {
  id: 'aim-trainer',
  type: 'standard',
  theme: 'light',
  layout: 'aim-trainer',
  badge: 'Core Gameplay',
  title: 'Oblivity: The Aim Trainer',
  subtitle: '2,400+ scenarios created in-house and by our community',
  totalSteps: 0,
  content: {
    leadText: 'An ultra-responsive aim training sandbox built with raw mouse input polling, sub-millisecond frame rendering, and realistic tactical shooter kinematics.',
    videoClips: [
      {
        id: 'aim-training',
        title: 'Aim Training Core',
        tag: '01 / OVERVIEW',
        description: 'High-fidelity aim training sandbox engineered to replicate authentic tactical FPS gunfights.',
        src: '/assets/AimTraining/Aim%20Training.mp4',
      },
      {
        id: 'angle-switching',
        title: 'Angle Switching',
        tag: '02 / FLICK TIMING',
        description: 'Rapid target acquisition and horizontal angle clearance drills matching competitive layouts.',
        src: '/assets/AimTraining/AngleSwitching.mp4',
      },
      {
        id: 'optimal-mousepath',
        title: 'Optimal Mouse Path',
        tag: '03 / TELEMETRY',
        description: 'Real-time path efficiency visualization comparing actual hand trajectory against optimal vectors.',
        src: '/assets/AimTraining/OptimalMousepath.mp4',
      },
      {
        id: 'scenario-creator',
        title: 'Scenario Creator',
        tag: '04 / SANDBOX',
        description: 'Full modular scenario builder with customizable bot kinematics, map geometry, and hitboxes.',
        src: '/assets/AimTraining/ScenarioCreatorClip.mp4',
      },
      {
        id: 'smart-play',
        title: 'Smart Play Scaling',
        tag: '05 / ADAPTIVE AI',
        description: 'Dynamic difficulty engine automatically scaling target sizes, speed, and patterns to player skill.',
        src: '/assets/AimTraining/SmartPlayGameplay.mp4',
      },
      {
        id: 'sniper-precision',
        title: 'Sniper Precision',
        tag: '06 / MICRO-ADJUST',
        description: 'Sub-pixel micro-correction training engineered for operator and AWP reaction mechanics.',
        src: '/assets/AimTraining/SniperClip.mp4',
      },
      {
        id: 'scenario-selector',
        title: 'Scenario Selector',
        tag: '07 / INTERFACE',
        description: 'Frictionless playlist browser and community scenario hub with instantaneous loading.',
        src: '/assets/AimTraining/ThumbnailTransition.mp4',
      },
    ],
  },
};
