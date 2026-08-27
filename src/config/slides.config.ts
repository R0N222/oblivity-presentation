export type SlideType = 'hero' | 'standard';

export interface PillarItem {
  icon: string;
  title: string;
  description: string;
  highlight?: string;
}

export interface MetricItem {
  value: string;
  label: string;
  change?: string;
  detail?: string;
}

export interface PipelineStep {
  step: string;
  title: string;
  description: string;
  tag?: string;
}

export interface SocialChannel {
  platform: 'tiktok' | 'instagram' | 'youtube';
  handle: string;
  views: string;
  followers: string;
  videos: string;
  highlight: string;
  color: string;
}

export interface ScatterPoint {
  player: 'Casual' | 'Monesy' | 'Nocries';
  distance: number;
  speed: number;
}

export interface SlideData {
  id: string;
  type: SlideType;
  layout?: 
    | 'about' 
    | 'tiles' 
    | 'sensitivity' 
    | 'gallery' 
    | 'tech-pipeline' 
    | 'data-measurement' 
    | 'next-gen' 
    | 'training-path' 
    | 'mistake-recognition' 
    | 'big-data' 
    | 'hardware-tracking' 
    | 'social-stats' 
    | 'sponsorship';
  badge?: string;
  segmentNumber?: string;
  title: string;
  subtitle?: string;
  totalSteps: number;
  content: {
    heroVariant?: 'front' | 'segment';
    tagline?: string;
    leadText?: string;
    bulletPoints?: string[];
    pillars?: PillarItem[];
    metrics?: MetricItem[];
    pipelineSteps?: PipelineStep[];
    socialChannels?: SocialChannel[];
    ctaButtonText?: string;
    ctaWebsite?: string;
    notes?: string;
    additionalDetails?: Record<string, any>;
  };
}

export const initialSlides: SlideData[] = [
  // 1. Hero: Oblivity front slide
  {
    id: 'hero-front',
    type: 'hero',
    badge: 'Precision Aim Ecosystem',
    title: 'Oblivity',
    subtitle: 'The Scientific Approach to Aim Training, Telemetry & Coaching',
    totalSteps: 0,
    content: {
      heroVariant: 'front',
      tagline: 'Precision. Impact. Clarity.',
      ctaButtonText: 'Begin Presentation'
    }
  },

  // 2. About Oblivity
  {
    id: 'about-oblivity',
    type: 'standard',
    layout: 'about',
    badge: 'Oblivity 1.0 Heritage',
    title: 'About Us — Oblivity v1',
    subtitle: 'From a high school passion project to an industry-disrupting aim platform',
    totalSteps: 3,
    content: {
      leadText: 'Oblivity was born to solve a fundamental problem: standard aim trainers isolate mechanics in artificial environments without measuring true biomechanical data.',
      bulletPoints: [
        'Started in school as a software engineering experiment dedicated to precision mouse tracking.',
        'Official Steam release in 2022, rapidly building a dedicated competitive following.',
        'Over 200,000+ all-time players with a Very Positive review rating from hardcore aimers.'
      ],
      metrics: [
        { value: '200K+', label: 'All-Time Players', detail: 'Organic Steam community' },
        { value: '2022', label: 'Initial Launch', detail: 'Self-published release' },
        { value: '167M+', label: 'Media Impressions', detail: 'Across social ecosystem' }
      ]
    }
  },

  // 3. Aim Trainer
  {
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
        'Visual Clarity & Customization — Clean minimalist aesthetic with custom crosshairs, FOV, and target meshes.'
      ],
      pillars: [
        {
          icon: 'LayoutGrid',
          title: 'Scenario Tiles (Kacheln)',
          description: 'Modular playlist cards allowing frictionless practice of specific aim sub-skills.'
        },
        {
          icon: 'Crosshair',
          title: 'Tac FPS Realism',
          description: 'Customized geometry matching Valorant sites, head-level angles, and peeker dynamics.'
        },
        {
          icon: 'Sliders',
          title: 'Hyper-Tuned Engine',
          description: 'Raw mouse input polling with sub-millisecond frame rendering and zero artificial smoothing.'
        }
      ]
    }
  },

  // 4. Sensitivity Finder
  {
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
        'Multi-Day Statistical Convergence — Evaluates performance across fatigue levels and sessions for permanent consistency.'
      ]
    }
  },

  // 5. Oblivity Feature Gallery
  {
    id: 'feature-gallery',
    type: 'standard',
    layout: 'gallery',
    badge: 'Feature Arsenal',
    title: 'Peak Performance Features',
    subtitle: 'We’ve built a wide selection of features, all with one goal: reach peak performance ingame.',
    totalSteps: 0,
    content: {}
  },

  // 6. Hero: Aim Tracker
  {
    id: 'hero-aim-tracker',
    type: 'hero',
    badge: 'Segment 02',
    segmentNumber: '02 / 04',
    title: 'Aim Tracker',
    subtitle: 'In-Game Computer Vision & Machine Learning for Tactical FPS Analysis',
    totalSteps: 0,
    content: {
      heroVariant: 'segment',
      tagline: 'Video Input -> Computer Vision -> Objective Aiming Telemetry',
      ctaButtonText: 'Explore Aim Tracker'
    }
  },

  // 7. Aim Tracker Tech
  {
    id: 'aim-tracker-tech',
    type: 'standard',
    layout: 'tech-pipeline',
    badge: 'Computer Vision & ML',
    title: 'Aim Tracker: The Technical Pipeline',
    subtitle: 'Extracting granular mechanical data directly from raw gameplay video',
    totalSteps: 4,
    content: {
      leadText: 'Using computer vision and custom labeled datasets, Aim Tracker inspects gameplay without requiring intrusive game-client hooks.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Video Capture Stream',
          description: 'High-framerate gameplay video feed ingested directly from user screen recordings or live OBS streams.',
          tag: 'Input Layer'
        },
        {
          step: '02',
          title: 'Roboflow ML Detection',
          description: 'Fine-tuned convolutional & YOLO models detect enemy hitboxes, head positions, and crosshairs frame-by-frame.',
          tag: 'Model Inference'
        },
        {
          step: '03',
          title: 'Trajectory Segmentation',
          description: 'Mathematical segmentation of the mouse path: isolating reaction latency, flick velocity, and micro-corrections.',
          tag: 'Algorithmic Decomposition'
        },
        {
          step: '04',
          title: 'Objective Aim Telemetry',
          description: 'Generates structured mechanical metrics: path efficiency, click timing, over/undershoot percentages.',
          tag: 'Data Output'
        }
      ]
    }
  },

  // 8. Aim Tracker Data Measurement and Content Examples
  {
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
        'Click Timing Precision: Time window between crosshair entering hitbox and shot initiation.'
      ],
      metrics: [
        { value: '142ms', label: 'Pro Visual Reaction', detail: 'Top tier reaction baseline' },
        { value: '94.2%', label: 'Pro Path Efficiency', detail: 'Near-linear flick vectors' },
        { value: '<18ms', label: 'Click Window Delta', detail: 'Optimal trigger discipline' }
      ]
    }
  },

  // 9. Hero: Oblivity Coach
  {
    id: 'hero-oblivity-coach',
    type: 'hero',
    badge: 'Segment 03',
    segmentNumber: '03 / 04',
    title: 'Oblivity Coach',
    subtitle: 'Oblivity 2.0: The AI-Powered Digital Aim Coach & Ecosystem',
    totalSteps: 0,
    content: {
      heroVariant: 'segment',
      tagline: 'Automated Diagnostics. Intelligent Lectures. Big Data Mastery.',
      ctaButtonText: 'Discover Oblivity 2.0'
    }
  },

  // 10. Next Gen Aim Trainer
  {
    id: 'next-gen-aim-trainer',
    type: 'standard',
    layout: 'next-gen',
    badge: 'Oblivity 2.0 Vision',
    title: 'Building the Next Gen Aim Trainer',
    subtitle: 'Transitioning to a Freemium model with an intelligent automated AI Coach',
    totalSteps: 4,
    content: {
      leadText: 'Oblivity 2.0 transforms aim training from manual repetition into an automated, guided educational journey.',
      pillars: [
        {
          icon: 'Unlock',
          title: 'Going Freemium',
          description: 'Lowering the barrier to entry to onboard millions of competitive players into the Oblivity ecosystem.'
        },
        {
          icon: 'Bot',
          title: 'The Digital Aim Coach',
          description: 'An AI mentor that diagnoses your specific mechanics, explains your mistakes, and structures daily training.'
        },
        {
          icon: 'MessageSquareText',
          title: 'Text -> Scenario AI',
          description: 'Natural language generator: prompt "Valorant Bind B-Site retake with fast jiggle peaks" to instantly spawn drills.'
        },
        {
          icon: 'Repeat',
          title: 'Deterministic Replay Loop',
          description: 'Instantly replay the exact round you missed with identical target speeds to build muscle memory.'
        }
      ]
    }
  },

  // 11. Training Path
  {
    id: 'training-path',
    type: 'standard',
    layout: 'training-path',
    badge: 'Gamified Progression',
    title: 'Duolingo-Style Adaptive Path',
    subtitle: 'Individualized skill progression tree dynamically adapted to your weaknesses',
    totalSteps: 3,
    content: {
      leadText: 'A visual, gamified learning path that replaces guesswork with clear, structured milestones.',
      bulletPoints: [
        'Personalized Skill Tree — Branching curriculum covering Click-Timing, Speed Flicking, Dynamic Tracking, and Target Switching.',
        'Adaptive Lesson Generation — When you struggle with micro-adjustments, the system branches into specialized remedy drills.',
        'Bite-Sized Interactive Units — Daily 10-15 minute routines optimized for neuroplasticity and habit retention.',
        'Multiplayer Progression & Leagues — Weekly competitive tier ladders and head-to-head async challenges.'
      ]
    }
  },

  // 12. Aiming Mistake Recognition
  {
    id: 'mistake-recognition',
    type: 'standard',
    layout: 'mistake-recognition',
    badge: 'Automated Diagnosis',
    title: 'Aiming Mistake Recognition Engine',
    subtitle: 'Real-time diagnostic feedback loop with instant round replay injection',
    totalSteps: 3,
    content: {
      leadText: 'Instead of generic scorecards, Oblivity Coach analyzes your mechanical errors immediately after each session.',
      bulletPoints: [
        'Post-Session Coach Callout — "We noticed consistent under-shooting on wide left flicks during Phase 2. Would you like to fix this?"',
        'Exact Mistake Round Replay — 1-click jump to replay the exact missed targets with ghost overlay comparison.',
        'Automated Lecture Re-weighting — Automatically injects 3 custom remediation drills into your next training session.'
      ]
    }
  },

  // 13. Oblivity Coach Big Data
  {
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
        'Global Peer Benchmarking — "You make this micro-correction error 10% more frequently than other aimers in your skill tier."'
      ],
      metrics: [
        { value: '1000Hz', label: 'Polling Ingestion Rate', detail: 'Sub-millisecond data fidelity' },
        { value: '10+', label: 'Aim Sub-Systems Analyzed', detail: 'Flick, micro, tracking, etc.' },
        { value: 'Top 1%', label: 'Percentile Benchmarking', detail: 'Against competitive rank data' }
      ]
    }
  },

  // 14. Data Tracking and Case Study Examples
  {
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
        'Universal Strength & Weakness Index — Tracking player tendencies across different game engines, angles, and speeds.'
      ],
      pillars: [
        {
          icon: 'Mouse',
          title: 'Mouse Shape & Grip Styles',
          description: 'Claw vs Palm vs Fingertip performance data across flick speed and micro-corrections.'
        },
        {
          icon: 'Hand',
          title: 'Hand Dimensions & Ergonomics',
          description: 'Correlating hand length/width with vertical path stability and fatigue onset.'
        },
        {
          icon: 'Brain',
          title: 'Tension & Fatigue Analytics',
          description: 'Detecting physical tension bottlenecks during prolonged high-pressure clutch situations.'
        }
      ]
    }
  },

  // 15. Hero: Oblivity Social Media
  {
    id: 'hero-social-media',
    type: 'hero',
    badge: 'Segment 04',
    segmentNumber: '04 / 04',
    title: 'Oblivity Social Media',
    subtitle: 'Massive Organic Reach, Viral Traction & Dedicated Community',
    totalSteps: 0,
    content: {
      heroVariant: 'segment',
      tagline: '167.6M+ Views Across TikTok, Instagram & YouTube',
      ctaButtonText: 'View Social Metrics'
    }
  },

  // 16. Channel and Achievement Overview
  {
    id: 'social-channels',
    type: 'standard',
    layout: 'social-stats',
    badge: 'Audience & Reach',
    title: 'Oblivity: Grew Our Channels',
    subtitle: 'A dominant organic presence across all major short-form and long-form video platforms',
    totalSteps: 4,
    content: {
      leadText: 'Oblivity established massive brand equity through authentic, educational aim content and viral comparison videos.',
      socialChannels: [
        {
          platform: 'tiktok',
          handle: '@oblivity',
          views: '73.8M',
          followers: '215.6K',
          videos: '460',
          highlight: 'Viral short-form aim tests & pro sensitivity debates',
          color: '#00F2FE'
        },
        {
          platform: 'instagram',
          handle: '@oblivity_official',
          views: '64.1M',
          followers: '43.6K',
          videos: '151',
          highlight: 'High-engagement reels and mechanical breakdown slides',
          color: '#E1306C'
        },
        {
          platform: 'youtube',
          handle: '@oblivityofficial',
          views: '29.7M',
          followers: '45.0K',
          videos: '233',
          highlight: 'Deep-dive analysis, YouTube Shorts & feature reveals',
          color: '#FF0000'
        }
      ],
      metrics: [
        { value: '167.6M', label: 'Total Video Views', detail: '100% Organic Reach' },
        { value: '304K+', label: 'Combined Followers', detail: 'High-intent competitive players' },
        { value: '844', label: 'Published Videos', detail: 'Consistent weekly cadence' }
      ]
    }
  },

  // 17. Potential Zowie and Oblivity sponsorship collaborations
  {
    id: 'zowie-collaboration',
    type: 'standard',
    layout: 'sponsorship',
    badge: 'Strategic Partnership',
    title: 'How Zowie & Oblivity Align',
    subtitle: 'Connecting esports-grade peripheral engineering with the most dedicated aim nerds in gaming',
    totalSteps: 4,
    content: {
      leadText: 'Oblivity players are the most discerning peripheral enthusiasts in the world—constantly seeking the ultimate mouse shape, sensor consistency, and esports performance.',
      pillars: [
        {
          icon: 'Users',
          title: 'Perfect Demographic Overlap',
          description: 'Our 200k+ players and 167M+ social viewers obsess over mouse shapes, sensor latency, and peripheral details.',
          highlight: 'Core Target Audience'
        },
        {
          icon: 'Video',
          title: 'Integrated Video Formats',
          description: 'Dedicated sponsored review segments and organic gear show-offs in high-retention viral content.',
          highlight: 'High ROI Brand Visibility'
        },
        {
          icon: 'Trophy',
          title: '"Prince to Faceit 10" Series',
          description: 'Narrative content series: Prince grinding to Faceit Level 10 equipped exclusively with full Zowie gear.',
          highlight: 'Compelling Narrative'
        },
        {
          icon: 'Compass',
          title: 'Zowie Facility & EMG Case Study',
          description: 'Behind-the-scenes multi-part video at Zowie R&D facility tracking grip tension management using EMG biomechanical sensors.',
          highlight: 'Scientific Co-Branding'
        }
      ]
    }
  }
];
