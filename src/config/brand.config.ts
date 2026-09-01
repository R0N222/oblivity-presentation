import logoWordmarkWhite from '../assets/brand/logo-wordmark-white.png';
import logoWordmarkRed from '../assets/brand/logo-wordmark-red.png';
import logoComboRedGray from '../assets/brand/logo-combo-red-gray.png';
import logoComboRed from '../assets/brand/logo-combo-red.png';
import logoIconMarkRed from '../assets/brand/logo-icon-mark-red.png';
import logoIconMarkWhite from '../assets/brand/logo-icon-mark-white.png';
import targetEnvironment from '../assets/images/oblivity-target-environment.png';
import targetShatterClose from '../assets/images/oblivity-target-shatter-close.png';
import targetShatterWide from '../assets/images/oblivity-target-shatter-wide.png';

import { getMediaUrl } from '../utils/media';

export const brandConfig = {
  name: 'Oblivity',
  tagline: 'Precision. Impact. Clarity.',
  colors: {
    primary: '#FA142F',
    bright: '#FF334B',
    dark: '#B50B1D',
    subtle: 'rgba(250, 20, 47, 0.12)',
    glow: 'rgba(250, 20, 47, 0.35)',
    canvas: '#0E1117',
    surface1: '#161922',
    surface2: '#1F2330',
  },
  typography: {
    display: 'Switzer',
    sans: 'Geist',
    mono: 'Geist Mono',
    style: 'Thin & Light font weights for clean modern elegance',
  },
  assets: {
    logoWordmarkWhite,
    logoWordmarkRed,
    logoComboRedGray,
    logoComboRed,
    logoIconMarkRed,
    logoIconMarkWhite,
    targetEnvironment,
    targetShatterClose,
    targetShatterWide,
  },
  videos: {
    aimTraining: getMediaUrl('/assets/AimTraining/Aim%20Training.mp4'),
    angleSwitching: getMediaUrl('/assets/AimTraining/AngleSwitching.mp4'),
    optimalMousepath: getMediaUrl('/assets/AimTraining/OptimalMousepath.mp4'),
    scenarioCreator: getMediaUrl('/assets/AimTraining/ScenarioCreatorClip.mp4'),
    smartPlay: getMediaUrl('/assets/AimTraining/SmartPlayGameplay.mp4'),
    sniperClip: getMediaUrl('/assets/AimTraining/SniperClip.mp4'),
    thumbnailTransition: getMediaUrl('/assets/AimTraining/ThumbnailTransition.mp4'),
  }
};
