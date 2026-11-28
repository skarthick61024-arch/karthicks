export interface PipelineStep {
  step: string;
  stage: 'Cutting' | 'Color Grading' | 'SFX & Audio' | 'Transitions & Finish';
  title: string;
  detail: string;
  timestampLabel: string;
  timestampSec: number;
  swatches?: string[];
}

export interface VideoWork {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  tagline: string;
  subtitle: string;
  client?: string;
  category: 'Freelance' | 'AI & Trailer' | 'Ads & Reels';
  year: string;
  duration: string;
  format: string;
  accentHex: string;
  poster: string;
  videoUrl?: string;
  reelFrames: string[];
  tools: string[];
  tags: string[];
  description: string;
  aspect: 'portrait' | 'landscape';
  isRealVideo?: boolean;
  pipeline: PipelineStep[];
}

export interface EditingTool {
  id: string;
  name: string;
  shortCode: string;
  level: 'Primary Tool' | 'Comfortable';
  role: string;
  description: string;
  accent: string;
  skills: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  detail: string;
  tag: string;
}

export const EDITOR_PROFILE = {
  firstName: 'KARTHICK',
  fullName: 'KARTHICK S',
  role: 'Front-End Dev & Video Editor',
  location: 'Ellis Nagar, Madurai, Tamil Nadu',
  availability: 'Open for Full-Time & Freelance Roles',
  email: 'skarthick06124@gmail.com',
  phone: '+91 74489 34401',
  resumePath: '/Karthick_S_Resume.pdf',
  resumeFileName: 'Karthick_S_Resume.pdf',
  heroSummary:
    'Freelance client edits (OG Box, Heel Toe Turf, Jasin Events), AI cinema trailers, product ad reels & mood color grading.',
  aboutHeadline:
    "Hi, I'm Karthick S — a BCA graduate & Front-End Developer from Madurai with hands-on freelance video editing experience.",
  aboutBio: [
    'By background, I am a Front-End Developer (Fresher) who completed a 4-month internship at Beeyoond Gaming, Madurai (Jul–Nov 2025), where I built responsive React.js interfaces and contributed to Model Viewer 360 — a live 3D e-commerce product viewer.',
    'Alongside web development, I take on freelance video editing and AI creative projects — delivering grand opening teasers for OG Box, sports promos for Heel Toe Turf, wedding reels for Jasin Events Madurai, and cinematic AI thriller trailers.',
  ],
  highlights: [
    { label: 'Internship', value: 'Beeyoond Gaming' },
    { label: 'Education', value: 'BCA · 8.1 CGPA' },
    { label: 'Freelance Clients', value: '3+ Local Brands' },
    { label: 'Creative Scope', value: 'Reels · Ads · AI' },
  ],
  journey: [
    {
      period: 'Jul 2025 – Nov 2025',
      role: 'Front-End Developer Intern',
      organization: 'Beeyoond Gaming, Madurai',
      detail:
        'Built reusable React.js components for Model Viewer 360 (live 3D e-commerce viewer), integrated REST APIs, responsive layouts, and Git team workflows. Awarded Web Development Internship Certificate.',
      tag: 'Internship',
    },
    {
      period: '2025 – Present',
      role: 'Freelance Video Editor (Reels, Events & AI)',
      organization: 'OG Box · Heel Toe Turf · Jasin Events Madurai',
      detail:
        'Delivered brand launch teasers, Silambam sports promos, wedding highlight reels, product ad concepts, and AI trailer cuts with beat-synced pacing, SFX mixing, and color grading.',
      tag: 'Freelance',
    },
    {
      period: '2022 – 2025',
      role: 'Bachelor of Computer Applications (BCA)',
      organization: 'The American College, Madurai',
      detail:
        'Graduated with 8.1 / 10 CGPA. Strong foundation in React.js, JavaScript (ES6+), Tailwind CSS, REST APIs, and AI-assisted creative & coding workflows.',
      tag: 'Education',
    },
  ] as ExperienceItem[],
  socials: [
    {
      label: 'Instagram',
      handle: '@_.k_a_r_t_h_i_c_k.__',
      url: 'https://www.instagram.com/_.k_a_r_t_h_i_c_k.__?hvrq=dW9lNzVsazhmczZz',
    },
    {
      label: 'GitHub',
      handle: '@skarthick61024-arch',
      url: 'https://github.com/skarthick61024-arch',
    },
    {
      label: 'Email',
      handle: 'skarthick06124@gmail.com',
      url: 'mailto:skarthick06124@gmail.com',
    },
  ],
};

export const SELECTED_WORKS: VideoWork[] = [
  {
    id: 'og-box-grand-opening',
    index: '01',
    shortTitle: 'OG Box Launch',
    title: 'OG BOX — GRAND OPENING',
    tagline: 'From atmospheric twilight mist to glowing neon launch celebration.',
    subtitle: 'FREELANCE CLIENT · BRAND LAUNCH TEASER',
    client: 'OG Box',
    category: 'Freelance',
    year: '2026',
    duration: '00:16',
    format: '9:16 Launch Reel',
    accentHex: '#C99B3B',
    poster: '/media/og-box-poster.jpg',
    videoUrl: '/videos/og-box-opening.mp4',
    reelFrames: ['/media/og-box-poster.jpg'],
    tools: ['CapCut', 'Premiere Pro', 'SFX & Motion'],
    tags: ['Freelance Client', 'Grand Opening', 'Brand Teaser'],
    description:
      'High-impact 16-second brand launch teaser edited for OG Box — combining an atmospheric LED signage reveal, festive balloon release, golden spiral fireworks, and a luxury grand-opening invitation finish.',
    aspect: 'portrait',
    isRealVideo: true,
    pipeline: [
      {
        step: '01',
        stage: 'Cutting',
        title: 'Dark Build-Up → High-Energy Launch Climax',
        detail:
          'Paced a suspenseful 5-second dark-to-lit signage intro into crisp punchy launch cuts (hero logo close-up → sky balloons → fireworks → invite card) for maximum 16-second retention.',
        timestampLabel: '0:00',
        timestampSec: 0,
      },
      {
        step: '02',
        stage: 'Color Grading',
        title: 'Warm Gold Highlights & Rich Emerald Contrast',
        detail:
          'Balanced deep nocturnal blacks and tropical palm greens against glowing warm-white LED signage and metallic gold fireworks so the brand feels premium.',
        timestampLabel: '0:06',
        timestampSec: 6,
        swatches: ['#111A14', '#F5E7C4', '#D9A73E', '#C4382E'],
      },
      {
        step: '03',
        stage: 'SFX & Audio',
        title: 'Beat-Drop Launch Score & Celebratory Hits',
        detail:
          'Aligned the musical swell with the LED illumination and dropped crisp rhythmic percussion hits right on the balloon release and firework bursts.',
        timestampLabel: '0:08',
        timestampSec: 8,
      },
      {
        step: '04',
        stage: 'Transitions & Finish',
        title: 'Firework Sparkle Into Luxury Invite Card',
        detail:
          'Blended glowing spiral firework sparks directly into the animated gold-and-emerald Grand Opening invitation card (Sip · Eat · Play · Relax).',
        timestampLabel: '0:13',
        timestampSec: 13,
      },
    ],
  },
  {
    id: 'heel-toe-turf-silambam',
    index: '02',
    shortTitle: 'Heel Toe Turf',
    title: 'HEEL TOE TURF — SILAMBAM',
    tagline: 'Discipline, heritage & floodlit energy on the turf.',
    subtitle: 'FREELANCE CLIENT · SPORTS & MARTIAL ARTS PROMO',
    client: 'Heel Toe Turf',
    category: 'Freelance',
    year: '2026',
    duration: '01:50',
    format: '9:16 Promo Film',
    accentHex: '#43A047',
    poster: '/media/heel-toe-turf-poster.jpg',
    videoUrl: '/videos/heel-toe-turf.mp4',
    reelFrames: ['/media/heel-toe-turf-poster.jpg'],
    tools: ['CapCut', 'Premiere Pro', 'Color Match'],
    tags: ['Freelance Client', 'Sports Promo', 'Silambam Action'],
    description:
      'Freelance promotional showcase edited for Heel Toe Turf — tracking a youth Silambam martial arts session from dusk warmups and synchronized drills to high-speed stick spinning and colorful fan displays under night floodlights.',
    aspect: 'portrait',
    isRealVideo: true,
    pipeline: [
      {
        step: '01',
        stage: 'Cutting',
        title: 'Dusk Warmup → Floodlit Action Progression',
        detail:
          'Structured the 1:50 promo like a story arc: opening formation → stretches & footwork drills → synchronized stick combat → dramatic night floodlight finale.',
        timestampLabel: '0:00',
        timestampSec: 0,
      },
      {
        step: '02',
        stage: 'Color Grading',
        title: 'Dusk-to-Night Lighting & Turf Green Balance',
        detail:
          'Matched shifting sky exposure from cloudy evening light to harsh overhead stadium floodlights while keeping the synthetic turf greens and bright team jerseys consistent.',
        timestampLabel: '0:42',
        timestampSec: 42,
        swatches: ['#4BA83E', '#1F3A52', '#F2D335', '#E8562A'],
      },
      {
        step: '03',
        stage: 'SFX & Audio',
        title: 'Action Rhythm & Momentum Building',
        detail:
          'Built energetic pacing around the fastest Silambam spins and colorful ribbon movements so viewers feel the speed and discipline of the athletes.',
        timestampLabel: '1:02',
        timestampSec: 62,
      },
      {
        step: '04',
        stage: 'Transitions & Finish',
        title: 'Clean Venue Watermark & Dynamic Motion Cuts',
        detail:
          'Maintained crisp top-corner Heel Toe branding throughout and tightened wide-to-action cuts across the floodlit turf finale.',
        timestampLabel: '1:26',
        timestampSec: 86,
      },
    ],
  },
  {
    id: 'the-last-call-ai-trailer',
    index: '03',
    shortTitle: 'The Last Call AI',
    title: 'THE LAST CALL — AI TRAILER',
    tagline: 'Every call has a secret — a 60-second Tamil AI suspense thriller cut.',
    subtitle: 'AI FILMMAKING · 16:9 CINEMA TRAILER CUT',
    category: 'AI & Trailer',
    year: '2026',
    duration: '01:00',
    format: '16:9 Cinema HD',
    accentHex: '#2C4C5B',
    poster: '/media/the-last-call-poster.jpg',
    videoUrl: '/videos/the-last-call-trailer.mp4',
    reelFrames: ['/media/the-last-call-poster.jpg'],
    tools: ['Premiere Pro', 'AI Video Gen', 'Sound Design'],
    tags: ['AI Trailer', 'Thriller Cuts', '16:9 Widescreen'],
    description:
      'A gripping 1-minute widescreen Tamil AI thriller trailer edited with theatrical pacing — weaving a rainy midnight phone call, police interrogation twist, car-headlight smash cut, and warehouse betrayal reveal into a metallic title slam.',
    aspect: 'landscape',
    isRealVideo: true,
    pipeline: [
      {
        step: '01',
        stage: 'Cutting',
        title: '3-Act Thriller Pacing & Smash Cuts to Black',
        detail:
          'Edited classic theatrical trailer beats: eerie rainy opening call (0:00) → police case-file twist (0:10) → flashback car-headlight smash cut (0:27) → rapid warehouse sprint climax (0:45).',
        timestampLabel: '0:00',
        timestampSec: 0,
      },
      {
        step: '02',
        stage: 'Color Grading',
        title: 'Noir Rain Teal & Tense Amber Tungsten Grade',
        detail:
          'Unified AI-generated shots under a cohesive neo-noir thriller palette — stormy green-teal shadows paired with tense amber desk lamps and street reflections.',
        timestampLabel: '0:10',
        timestampSec: 10,
        swatches: ['#10262B', '#2C585E', '#D69A42', '#090B0C'],
      },
      {
        step: '03',
        stage: 'SFX & Audio',
        title: 'Thunder, Phone Buzz, Dialogue & Cinema Braams',
        detail:
          'Layered heavy rain ambience, phone vibration, dramatic Tamil voice lines, screeching tires, and deep orchestral hits to build real theatrical suspense.',
        timestampLabel: '0:27',
        timestampSec: 27,
      },
      {
        step: '04',
        stage: 'Transitions & Finish',
        title: 'Betrayal Reveal Into Metallic Title Slam',
        detail:
          'Timed the final plot-twist line directly into a high-impact brushed-steel THE LAST CALL title slam with lingering reverb.',
        timestampLabel: '0:54',
        timestampSec: 54,
      },
    ],
  },
  {
    id: 'jasin-events-madurai',
    index: '04',
    shortTitle: 'Jasin Reception',
    title: 'JASIN EVENTS — RECEPTION',
    tagline: 'Celebrating Madurai weddings with energy, rhythm & grand moments.',
    subtitle: 'FREELANCE CLIENT · WEDDING RECEPTION REEL',
    client: 'Jasin Events, Madurai',
    category: 'Freelance',
    year: '2026',
    duration: '00:44',
    format: '9:16 Client Reel',
    accentHex: '#D49A2A',
    poster: '/media/jasin-events-poster.jpg',
    videoUrl: '/videos/jasin-events.mp4',
    reelFrames: ['/media/jasin-events-poster.jpg'],
    tools: ['CapCut', 'Premiere Pro', 'Beat Sync'],
    tags: ['Freelance Client', 'Event Highlight', 'Transitions'],
    description:
      'Freelance reception & event highlight reel edited for Jasin Events, Madurai — capturing bridal & groom entries, fireworks, food stalls, and high-energy DJ dance floor moments with custom transitions and branded logo overlay.',
    aspect: 'portrait',
    isRealVideo: true,
    pipeline: [
      {
        step: '01',
        stage: 'Cutting',
        title: 'Event Story Flow & Dance Beat Cuts',
        detail:
          'Structured the full wedding experience in 44 seconds: venue welcome → bride aarthi → groom procession → fireworks → stalls → reception DJ & family dance climax.',
        timestampLabel: '0:00',
        timestampSec: 0,
      },
      {
        step: '02',
        stage: 'Color Grading',
        title: 'Vibrant Festive Warmth & Neon DJ Glow',
        detail:
          'Kept rich silk saree golds, vibrant floral purples, and golden fireworks bright while letting cool blue-violet DJ stage lighting pop during the dance drop.',
        timestampLabel: '0:17',
        timestampSec: 17,
        swatches: ['#E5B23A', '#8E5AD1', '#E34A27', '#3B42E6'],
      },
      {
        step: '03',
        stage: 'SFX & Audio',
        title: 'Tamil Celebration Song Beat Sync',
        detail:
          'Timed every major transition, fireworks burst, and DJ dance cut tightly to the percussive beats and vocal energy of the celebration soundtrack.',
        timestampLabel: '0:28',
        timestampSec: 28,
      },
      {
        step: '04',
        stage: 'Transitions & Finish',
        title: 'Ring Wipe, Light Leaks & Brand Watermark',
        detail:
          'Added shutter-blur intro, custom wedding ring transition (0:05), orange light-leak cuts on stalls (0:14), radial zoom-blur dance hits, and persistent Jasin Events branding.',
        timestampLabel: '0:05',
        timestampSec: 5,
      },
    ],
  },
  {
    id: 'jasin-events-ceremony',
    index: '05',
    shortTitle: 'Jasin Muhurtham',
    title: 'JASIN EVENTS — MUHURTHAM',
    tagline: 'From floral canopy vows to live Chenda Melam beats — pure Madurai wedding joy.',
    subtitle: 'FREELANCE CLIENT · CEREMONY & CHENDA MELAM',
    client: 'Jasin Events, Madurai',
    category: 'Freelance',
    year: '2026',
    duration: '00:44',
    format: '9:16 Client Reel',
    accentHex: '#B83227',
    poster: '/media/jasin-events-2-poster.jpg',
    videoUrl: '/videos/jasin-events-2.mp4',
    reelFrames: ['/media/jasin-events-2-poster.jpg'],
    tools: ['CapCut', 'Premiere Pro', 'Color Match'],
    tags: ['Freelance Client', 'Wedding Ceremony', 'B&W Beat Cut'],
    description:
      'Second freelance highlight reel delivered for Jasin Events, Madurai — opening with a letterboxed monochrome teaser before transitioning into floral canopy vows, live Chenda Melam percussion, DJ moments, and candid family smiles.',
    aspect: 'portrait',
    isRealVideo: true,
    pipeline: [
      {
        step: '01',
        stage: 'Cutting',
        title: 'Letterbox Teaser → Ceremony Highlight Flow',
        detail:
          'Opened with a cinematic letterboxed monochrome prep shot before expanding full-screen into the couple floral canopy entry, stage portraits, and candid guest reactions.',
        timestampLabel: '0:00',
        timestampSec: 0,
      },
      {
        step: '02',
        stage: 'Color Grading',
        title: 'Monochrome Flash Cuts & Natural Festive Tones',
        detail:
          'Used crisp black-and-white contrast moments on dance beats to break pacing while preserving warm silk reds, marigold garlands, and clean natural skin tones.',
        timestampLabel: '0:20',
        timestampSec: 20,
        swatches: ['#1F1F1F', '#C9302C', '#E6B33D', '#8C52C4'],
      },
      {
        step: '03',
        stage: 'SFX & Audio',
        title: 'Live Chenda Melam & DJ Rhythm Cuts',
        detail:
          'Cut traditional on-stage Chenda Melam drummers and live DJ console shots right on the percussion peaks for nonstop celebratory momentum.',
        timestampLabel: '0:15',
        timestampSec: 15,
      },
      {
        step: '04',
        stage: 'Transitions & Finish',
        title: 'Candid Family Reactions & Clean Export',
        detail:
          'Balanced high-energy dance & drum clips with heartwarming family & kids smiles, exported cleanly in crisp 9:16 vertical HD for Instagram Reels.',
        timestampLabel: '0:33',
        timestampSec: 33,
      },
    ],
  },
  {
    id: 'happy-earth-ad',
    index: '06',
    shortTitle: 'Happy Earth Ad',
    title: 'HAPPY EARTH — PRODUCT AD',
    tagline: 'From scorching summer heat to instant chilled refreshment.',
    subtitle: 'COMMERCIAL REEL · BEVERAGE AD EDIT',
    category: 'Ads & Reels',
    year: '2026',
    duration: '00:28',
    format: '9:16 Ad Reel',
    accentHex: '#00A8C6',
    poster: '/media/happy-earth-poster.jpg',
    videoUrl: '/videos/happy-earth-ad.mp4',
    reelFrames: ['/media/happy-earth-poster.jpg'],
    tools: ['CapCut', 'Premiere Pro', 'Sound FX'],
    tags: ['Product Ad', 'Warm-to-Cool Grade', 'SFX & VO Sync'],
    description:
      'A refreshing 9:16 Tamil product commercial reel for Happy Earth Organic Coconut Water — built around a warm-to-cool color story, crisp SFX cuts, and clean commercial pacing.',
    aspect: 'portrait',
    isRealVideo: true,
    pipeline: [
      {
        step: '01',
        stage: 'Cutting',
        title: 'Hook & Commercial Cut Pacing',
        detail:
          'Opens with a relatable summer-heat hook (0:00–0:03), then hard-cuts straight to the chilled coconut water reveal to keep viewer retention locked.',
        timestampLabel: '0:00',
        timestampSec: 0,
      },
      {
        step: '02',
        stage: 'Color Grading',
        title: 'Warm Summer Heat → Cool Cyan Refresh',
        detail:
          'Shifted the color mood from warm sunlit yellow street tones into vibrant, crisp cyan-turquoise studio highlights so viewers visually feel the cooling effect.',
        timestampLabel: '0:05',
        timestampSec: 5,
        swatches: ['#E8A838', '#FFF4D6', '#00B5D8', '#0D5E72'],
      },
      {
        step: '03',
        stage: 'SFX & Audio',
        title: 'Dialogue, VO & Refreshing SFX Mix',
        detail:
          'Layered crisp cap-twist clicks, vapor hiss, sip reaction, and splash impact SFX underneath clear Tamil dialogue, narrator VO, and upbeat ad music.',
        timestampLabel: '0:12',
        timestampSec: 12,
      },
      {
        step: '04',
        stage: 'Transitions & Finish',
        title: 'Splash Reveal & Packshot Closing',
        detail:
          'Timed the slow-motion split coconut splash into a clean three-bottle hero packshot with final brand VO for a broadcast-ready 9:16 social ad.',
        timestampLabel: '0:21',
        timestampSec: 21,
      },
    ],
  },
  {
    id: 'royal-heritage-cut',
    index: '07',
    shortTitle: 'Mysore Palace',
    title: 'MYSORE PALACE — HERITAGE',
    tagline: 'Where timeless palace architecture meets classical rhythm.',
    subtitle: 'ARCHITECTURE REEL · TEAL & GOLD GRADE',
    category: 'Ads & Reels',
    year: '2026',
    duration: '00:20',
    format: '9:16 Heritage Reel',
    accentHex: '#135B63',
    poster: '/media/mysore-palace-poster.jpg',
    videoUrl: '/videos/mysore-palace.mp4',
    reelFrames: ['/media/mysore-palace-poster.jpg'],
    tools: ['CapCut', 'VN Editor', 'Color Look'],
    tags: ['Architecture Reel', 'Teal & Gold Grade', 'Speed Ramps'],
    description:
      'Where timeless palace architecture meets classical rhythm — a 9:16 Mysore Palace reel combining whip-pan speed ramps, ornate Durbar Hall pillar reveals, classical percussion beat sync, and a rich teal-and-antique-gold color grade.',
    aspect: 'portrait',
    isRealVideo: true,
    pipeline: [
      {
        step: '01',
        stage: 'Cutting',
        title: 'Rhythmic Architectural Reveal Cuts',
        detail:
          'Built a regal visual cadence gliding from carved pillars and glowing chandeliers out to grand palace domes, matching every shot change to classical vocal & percussion hits.',
        timestampLabel: '0:00',
        timestampSec: 0,
      },
      {
        step: '02',
        stage: 'Color Grading',
        title: 'Royal Emerald-Teal & Antique Gold Look',
        detail:
          'Pushed deep jewel-toned teal across the sky and Durbar Hall pillars while warming brass lamps, arches, and palace stone into rich antique gold.',
        timestampLabel: '0:06',
        timestampSec: 6,
        swatches: ['#135B63', '#0D2F33', '#D99B26', '#A64D2D'],
      },
      {
        step: '03',
        stage: 'SFX & Audio',
        title: 'Classical Swaras & Percussion Sync',
        detail:
          'Synced fast symmetrical corridor cuts and exterior dome reveals tightly to rapid classical vocal runs and tabla-driven rhythm transitions.',
        timestampLabel: '0:10',
        timestampSec: 10,
      },
      {
        step: '04',
        stage: 'Transitions & Finish',
        title: 'Whip-Pan Blur & Speed-Ramp Flow',
        detail:
          'Used directional whip-pan motion blur (0:03) and smooth speed curves between interior chandeliers and flower-framed palace exterior closing shots.',
        timestampLabel: '0:03',
        timestampSec: 3,
      },
    ],
  },
  {
    id: 'wanderlust-travel-reel',
    index: '08',
    shortTitle: 'Wanderlust Reel',
    title: 'WANDERLUST — TRAVEL REEL',
    tagline: 'From a quiet midnight station to endless horizons.',
    subtitle: 'TRAVEL STORYTELLING · COLOR GRADING',
    category: 'Ads & Reels',
    year: '2026',
    duration: '00:22',
    format: '9:16 Travel Reel',
    accentHex: '#0E5A78',
    poster: '/media/travel-reel-poster.jpg',
    videoUrl: '/videos/travel-reel.mp4',
    reelFrames: ['/media/travel-reel-poster.jpg'],
    tools: ['CapCut', 'VN Editor', 'Color Look'],
    tags: ['Travel Reel', 'Color Grading', 'Beat Sync'],
    description:
      'An atmospheric 9:16 travel montage opening on a moody blue-hour railway platform before dropping into beat-synced mountains, turquoise waters, forest train, sunset, and misty road frames.',
    aspect: 'portrait',
    isRealVideo: true,
    pipeline: [
      {
        step: '01',
        stage: 'Cutting',
        title: 'Story Build-Up & Beat-Synced Cuts',
        detail:
          'Held a calm 4-second railway station establishing shot to build anticipation, then matched fast scenic cuts precisely to each melodic beat hit.',
        timestampLabel: '0:00',
        timestampSec: 0,
      },
      {
        step: '02',
        stage: 'Color Grading',
        title: 'Moody Teal-Blue & Golden Sunset Grade',
        detail:
          'Balanced deep twilight blue & misty forest teal tones against vibrant turquoise water and rich warm orange sunset silhouettes for cinematic consistency.',
        timestampLabel: '0:07',
        timestampSec: 7,
        swatches: ['#123A5E', '#10898D', '#F28C28', '#1C3E3B'],
      },
      {
        step: '03',
        stage: 'SFX & Audio',
        title: 'Station Ambience Into Flute Drop',
        detail:
          'Used authentic railway announcement audio as an immersive cold open, blending seamlessly into an emotional flute track at the 0:04 transition.',
        timestampLabel: '0:04',
        timestampSec: 4,
      },
      {
        step: '04',
        stage: 'Transitions & Finish',
        title: 'Misty Road Climax & Fade Out',
        detail:
          'Slowed the pacing in the final third with foggy hill-station bike rides and friends walking together, closing smoothly on a clean fade-to-black.',
        timestampLabel: '0:17',
        timestampSec: 17,
      },
    ],
  },
];

export const EDITING_TOOLS: EditingTool[] = [
  {
    id: 'capcut',
    name: 'CapCut',
    shortCode: 'Cc',
    level: 'Primary Tool',
    role: 'Reels, Event Edits & Brand Teasers',
    description:
      'My daily go-to for 9:16 Instagram Reels, freelance event highlights, launch teasers, smooth speed ramps, color adjustments, and beat-synced cuts.',
    accent: '#FF6B00',
    skills: ['Beat Sync', 'Speed Ramps', 'Color Look'],
  },
  {
    id: 'premiere',
    name: 'Adobe Premiere Pro',
    shortCode: 'Pr',
    level: 'Primary Tool',
    role: 'Trailer Pacing, Cutting & Audio Mix',
    description:
      'Used for clean multi-clip cutting, widescreen trailer pacing, dialogue & voiceover syncing, SFX layering, and crisp HD exports.',
    accent: '#9999FF',
    skills: ['Timeline Cuts', 'VO & SFX Mix', '16:9 Trailers'],
  },
  {
    id: 'vn',
    name: 'VN Video Editor',
    shortCode: 'VN',
    level: 'Comfortable',
    role: 'Quick Vertical Edits & Rhythm',
    description:
      'Great for fast social turnarounds, clean keyframe zooms, custom speed curves, and smooth beat-matched travel & heritage reels.',
    accent: '#38BDF8',
    skills: ['Quick Reels', 'Keyframes', 'Transitions'],
  },
  {
    id: 'canva-ai',
    name: 'Canva & AI Tools',
    shortCode: 'AI',
    level: 'Comfortable',
    role: 'AI Visuals, Invites & Thumbnails',
    description:
      'Combining modern AI video & image tools for trailer concepts alongside clean grand-opening invite cards, Reel covers, and thumbnails.',
    accent: '#2DD4BF',
    skills: ['AI Video Gen', 'Reel Covers', 'Title Cards'],
  },
];
