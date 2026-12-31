import { CampusId } from '../types';

/**
 * Configurable Showcase navigation & section label.
 */
export const SHOWCASE_LABEL = 'Students';
export const SHOWCASE_SLUG = '/students';

export const INSTITUTION_NAME = 'PW Institute of Innovation';
export const SHORT_BRAND = 'PWIOI';
export const COPYRIGHT_YEAR = 2026;
export const CONTACT_EMAIL = 'studentsuccess@pwioi.com';
export const OFFICIAL_SITE_URL = 'https://www.pwioi.club';

export const OFFICIAL_ADDRESS = {
  title: 'PWIOI Campus, Bengaluru',
  line: '12th Floor, Brigade Signature Tower, Old Madras Rd, Sannatammanahalli, Bengaluru, Karnataka 560049',
};

export const OFFICIAL_PORTALS = {
  student: 'https://app.pwioi.club/auth/student/login',
  teacher: 'https://app.pwioi.club/auth/teacher/login',
  admin: 'https://app.pwioi.club/auth/admin/login',
};

export const OFFICIAL_SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com/PWIOI' },
  { label: 'Instagram', href: 'https://www.instagram.com/pw_ioi' },
  { label: 'YouTube', href: 'https://youtube.com/@pw-ioi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/school/pw-ioi/' },
] as const;

export const CORE_POLICIES = [
  {
    label: 'Code of Conduct',
    href: 'https://drive.google.com/file/d/1GJRLD1LiBNI0-kN9IHBKNRToOCdYjtNw/view?usp=sharing',
  },
  {
    label: 'Attendance Policy',
    href: 'https://drive.google.com/file/d/1lv3-vPzostvvHCLLhooXRIl4pd5lEXfw/view?usp=sharing',
  },
  {
    label: 'Scholarship Policy',
    href: 'https://drive.google.com/file/d/1yZnQDkKua2D1oWQBtHU_xRq8auXrKtGu/view?usp=sharing',
  },
  {
    label: 'Examination Policy',
    href: 'https://drive.google.com/file/d/1wxkUKD_MFo22ZPpxEDy8CgKdTuHN16wP/view?usp=sharing',
  },
] as const;

export const OTHER_POLICIES = [
  {
    label: 'Library Policy',
    href: 'https://drive.google.com/file/d/1TN_2XOzlgvgFMcewR_LnYdMRfuY0KGOv/view?usp=sharing',
  },
  {
    label: 'Klib Rules',
    href: 'https://drive.google.com/file/d/14XRHr6I1h8oHipR9tbdXJdahoN21Almb/view?usp=sharing',
  },
  {
    label: 'Sexual Harassment Policy',
    href: 'https://drive.google.com/file/d/1rwl0LJtZlq9W_LsKuJ6tmKDbA8YyiHle/view?usp=sharing',
  },
  {
    label: 'Anti-Ragging Policy',
    href: 'https://drive.google.com/file/d/1K8Z4nVVk6_Py8ja_uC3gmYEtNP9owuYM/view?usp=sharing',
  },
  {
    label: 'Social Media Policy',
    href: 'https://drive.google.com/file/d/1dSdkRn0HPCpyjITGtBvvrYjrNe1icvEj/view?usp=sharing',
  },
  {
    label: 'Career Services Policy',
    href: 'https://drive.google.com/file/d/1mf76AtfWKcxtYJJIjedBTXR5XHreT49L/view?usp=sharing',
  },
] as const;

export const ACTIVE_CAMPUS_STORAGE_KEY = 'pwioi_active_campus';
export const PROTOTYPE_SUBMISSIONS_KEY = 'pwioi_prototype_submissions_v1';
export const PROTOTYPE_EVENTS_KEY = 'pwioi_prototype_events_v1';
export const PROTOTYPE_GALLERY_KEY = 'pwioi_prototype_gallery_v1';
export const PROTOTYPE_AUDIT_KEY = 'pwioi_prototype_audit_v1';

export const VALID_CAMPUSES: CampusId[] = ['all', 'bengaluru', 'noida', 'pune', 'lucknow'];
export const CITY_CAMPUSES: Exclude<CampusId, 'all'>[] = ['bengaluru', 'noida', 'pune', 'lucknow'];

/**
 * Normalizes URL query parameters and legacy campus names (e.g., "Bangalore" -> "bengaluru").
 * Falls back silently to "all" on any invalid value.
 */
export function normalizeCampusId(raw: string | null | undefined): CampusId {
  if (!raw) return 'all';
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === 'bangalore' || cleaned === 'blr' || cleaned === 'bengaluru') return 'bengaluru';
  if (cleaned === 'noida' || cleaned === 'noi') return 'noida';
  if (cleaned === 'pune' || cleaned === 'pnq') return 'pune';
  if (cleaned === 'lucknow' || cleaned === 'lko') return 'lucknow';
  if (cleaned === 'all' || cleaned === 'all-campuses') return 'all';
  return 'all';
}

/**
 * Strict cohort label formatter enforcing PRD Section 4.9:
 * Always displays concise apostrophe format ("Class of '27", "Class of '28", "Class of '29").
 * Rejects malformed database values (false, null, undefined, "yyyy").
 */
export function formatCohortLabel(yearOrLabel: string | number | null | undefined): string | null {
  if (yearOrLabel === null || yearOrLabel === undefined || typeof yearOrLabel === 'boolean') {
    return null;
  }
  const str = String(yearOrLabel).trim();
  if (!str || str.toLowerCase() === 'false' || str.toLowerCase() === 'null' || str.toLowerCase() === 'yyyy') {
    return null;
  }
  const fourDigitMatch = str.match(/20(\d{2})/);
  if (fourDigitMatch) {
    return `Class of '${fourDigitMatch[1]}`;
  }
  const shortMatch = str.match(/'(\d{2})/);
  if (shortMatch) {
    return `Class of '${shortMatch[1]}`;
  }
  return null;
}

/**
 * Sanitizes strings against legacy encoding artifacts (e.g., "PWIOI ‚Äì" -> "PWIOI —")
 * and raw database labels (e.g., "CLUB_EVENT" -> "Club Event").
 */
export function sanitizeDisplayLabel(value: string | null | undefined): string {
  if (!value) return '';
  return value
    .replace(/‚Äì|Ã¢â‚¬â€œ|Ã—/g, '—')
    .replace(/\batPWIOI\b/g, 'at PWIOI')
    .replace(/_/g, ' ')
    .replace(/\bCLUB EVENT\b/gi, 'Club Event')
    .trim();
}
