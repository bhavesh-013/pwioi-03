export type CampusId = 'all' | 'bengaluru' | 'noida' | 'pune' | 'lucknow';
export type CityCampusId = Exclude<CampusId, 'all'>;
export type SchoolId = 'SOT' | 'SOM';
export type CohortCode = "Class of '27" | "Class of '28" | "Class of '29";

export type RoutePath =
  | '/'
  | '/campuses'
  | '/events'
  | '/academics'
  | '/campus-life'
  | '/clubs'
  | '/main-characters'
  | '/faculty'
  | '/gallery'
  | '/login';

export interface CampusInfo {
  id: CityCampusId;
  name: string;
  cityState: string;
  regionLabel: string;
  established: string;
  clubCount: number;
  studentCount: number;
  sotCount: number;
  somCount: number;
  mentorCount: number;
  eventCount: number;
  galleryCount: number;
  image: string;
  imageAlt: string;
  primaryColor: string;
  backgroundColor: string;
  secondaryColor: string;
  darkColor: string;
  summary: string;
  addressNote: string;
  highlights: string[];
}

export type ShowcaseCategory = 'Internships' | 'Startups' | 'Projects' | 'Placements';
export type PlacementStatus = 'Full-Time Placed' | 'Active Internship' | 'Ready to Hire';

export interface StudentExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface StudentShowcaseItem {
  id: string;
  name: string;
  initials: string;
  school: SchoolId;
  campus: CityCampusId;
  graduationYear: number | null;
  cohort: CohortCode;
  status: PlacementStatus;
  category: ShowcaseCategory;
  role: string;
  organization: string;
  shortIntro: string;
  headlineAchievement: string;
  story: string;
  achievements: string[];
  experience: StudentExperienceItem[];
  linkedProjectIds?: string[];
  skills: string[];
  hasConsent: boolean;
  isIllustrativeRecord: boolean;
  links?: {
    linkedin?: string;
    github?: string;
    portfolio?: string;
    resume?: string;
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  type: 'Internal Project' | 'External Project' | 'Startup';
  school: SchoolId;
  campus: CityCampusId;
  cohort: CohortCode;
  summary: string;
  stack: string[];
  buildersLabel: string;
  leadStudentId?: string;
  url?: string;
}

export interface EventScheduleItem {
  time: string;
  title: string;
  detail: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: string;
  timing: 'upcoming' | 'past';
  dateISO: string;
  dateDisplay: string;
  timeIST: string;
  campus: CityCampusId;
  clubId?: string;
  clubName: string;
  venue: string;
  shortDescription: string;
  fullDescription?: string;
  schedule?: EventScheduleItem[];
  recapNotes?: string;
  image?: string;
  imageAlt: string;
  isFeatured?: boolean;
  rsvpCount?: number;
  hostedByPresident?: string;
  attendeeCount?: number;
  fromPrototypeApproval?: boolean;
}

export interface ClubMemberHighlight {
  name: string;
  role: string;
  cohort: CohortCode;
}

export interface ClubItem {
  id: string;
  name: string;
  campus: CityCampusId;
  category: string;
  shortDescription: string;
  presidentName: string;
  presidentCohort: CohortCode;
  memberCount: number;
  activities: string[];
  achievements: string[];
  featuredMembers: ClubMemberHighlight[];
  approvedEvents: number;
  verifiedGalleryRecaps: number;
  monthlyWorkLogs: number;
  attendanceMilestones: number;
  points: number;
  monthPoints: number;
  semesterPoints: number;
  recentActivity: string;
}

export interface MentorItem {
  id: string;
  name: string;
  initials: string;
  designation: string;
  companyHistory: string;
  qualification: string;
  school: SchoolId | 'Core Leadership';
  campuses: CityCampusId[];
  mentoredSubjects: string;
  yearsLabel: string;
  linkedinUrl?: string;
  bio: string;
  isIllustrativeRecord: boolean;
}

export interface CurriculumModule {
  code: string;
  title: string;
  credits: number;
  hoursPerWeek: number;
  assessmentFormat: string;
  what: string;
  why: string;
  outcomes: string;
  syllabusTopics: string[];
  tools: string[];
  mentorIds: string[];
}

export interface CurriculumSemester {
  year: 1 | 2 | 3 | 4;
  semester: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  theme: string;
  status: 'published' | 'in_review';
  summary: string;
  modules: CurriculumModule[];
}

export interface GalleryItem {
  id: string;
  title: string;
  campus: CityCampusId;
  eventTitle: string;
  clubName: string;
  year: number;
  caption: string;
  altText: string;
  image?: string;
  aspect: 'portrait' | 'landscape' | 'tall';
  isIllustrative: boolean;
  fromPrototypeApproval?: boolean;
}

export type SubmissionType = 'Event & Recap' | 'Monthly Work Log';
export type SubmissionStatus =
  | 'Draft'
  | 'Submitted'
  | 'In Review'
  | 'Revision Requested'
  | 'Approved'
  | 'Published'
  | 'Rejected';

export interface ClubSubmission {
  id: string;
  type: SubmissionType;
  title: string;
  clubId: string;
  clubName: string;
  campus: CityCampusId;
  presidentName: string;
  dateISO: string;
  venue: string;
  attendeeCount: number;
  summary: string;
  proofUrl: string;
  photoCount: number;
  photoNames: string[];
  outcomes?: string;
  nextMonthPlan?: string;
  status: SubmissionStatus;
  adminNote?: string;
  featuredOnHome?: boolean;
  pointsPreview: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuditEntry {
  id: string;
  submissionId: string;
  submissionTitle: string;
  actor: string;
  role: string;
  oldState: SubmissionStatus;
  newState: SubmissionStatus;
  note: string;
  timestamp: string;
}

export type DemoRole = 'student' | 'president' | 'campus_admin' | 'global_admin';
