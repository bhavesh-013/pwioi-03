/**
 * Local static documentary photography and verified PWIOI institutional brand assets.
 * Notice: Do not represent illustrative campus mood photographs as specific named
 * students or faculty members.
 */
export const CAMPUS_MEDIA = {
  heroCollaboration: '/src/assets/images/hero_campus_collaboration_1798690215322.jpg',
  bengaluru: '/src/assets/images/campus_bengaluru_mood_1798690215526.jpg',
  noida: '/src/assets/images/campus_noida_mood_1798690216272.jpg',
  pune: '/src/assets/images/campus_pune_mood_1798690216650.jpg',
  lucknow: '/src/assets/images/campus_lucknow_mood_1798690216925.jpg',
  academicWorkshop: '/src/assets/images/academic_studio_workshop_1798690216094.jpg',
} as const;

export const BRAND_MEDIA = {
  logo: '/src/assets/brand/pwioi-logo.webp',
  leaders: {
    gopal: '/src/assets/brand/leader-gopal.jpg',
    fraz: '/src/assets/brand/leader-fraz.png',
    sapna: '/src/assets/brand/leader-sapna.jpg',
  },
} as const;

export interface HeroVideoAsset {
  mp4: string;
  fallbackMp4?: string;
}

/**
 * Verified PWIOI campus footage from official brand media.
 * Per-campus slots accept verified MP4/WebM assets when available;
 * null entries seamlessly use the verified institutional reel with the campus's poster image.
 */
export const HERO_VIDEOS = {
  default: {
    mp4: '/assets/video/pwioi-hero.mp4',
    fallbackMp4:
      'https://ik.imagekit.io/s0kb1s3cx3/PWIOI/PW%20IOI%20Snippet%20F1%20(1).mp4?updatedAt=1751352519382',
  } as HeroVideoAsset,
  byCampus: {
    all: null,
    bengaluru: null,
    noida: null,
    pune: null,
    lucknow: null,
  } as Record<'all' | 'bengaluru' | 'noida' | 'pune' | 'lucknow', HeroVideoAsset | null>,
} as const;

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  objectPosition: string;
  featured?: boolean;
  linkedinUrl: string;
}

/**
 * Verified leadership profiles from PWIOI.club (SOT, SOM & Core Leadership only;
 * School of Healthcare is excluded per institutional scope).
 */
export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: 'lead-gopal',
    name: 'Gopal Sharma',
    role: 'Chief Operating Officer',
    bio: 'Gold Medalist from IIT-BHU and COO at Physics Wallah, passionate about learning, growth, and transforming practical higher education across India.',
    image: BRAND_MEDIA.leaders.gopal,
    objectPosition: '76% 24%',
    featured: true,
    linkedinUrl: 'https://www.linkedin.com/school/pw-ioi/',
  },
  {
    id: 'lead-fraz',
    name: 'Mohammad Fraz',
    role: 'Head of Academics',
    bio: 'Leads academic architecture and engineering pedagogy across PW Institute of Innovation, aligning semester milestones with real-world problem solving.',
    image: BRAND_MEDIA.leaders.fraz,
    objectPosition: '50% 18%',
    linkedinUrl: 'https://www.linkedin.com/school/pw-ioi/',
  },
  {
    id: 'lead-sapna',
    name: 'Dr. Sapna Nibsaiya',
    role: 'Head, School of Management',
    bio: 'Guides the School of Management curriculum, case practicums, and leadership readiness across PWIOI campuses.',
    image: BRAND_MEDIA.leaders.sapna,
    objectPosition: '50% 16%',
    linkedinUrl: 'https://www.linkedin.com/school/pw-ioi/',
  },
];
