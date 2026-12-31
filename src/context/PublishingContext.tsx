import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  PROTOTYPE_AUDIT_KEY,
  PROTOTYPE_EVENTS_KEY,
  PROTOTYPE_GALLERY_KEY,
  PROTOTYPE_SUBMISSIONS_KEY,
} from '../config/site';
import {
  CLUBS_DATA,
  SEED_AUDIT_LOG,
  SEED_EVENTS,
  SEED_GALLERY,
  SEED_SUBMISSIONS,
} from '../data/campusData';
import { CAMPUS_MEDIA } from '../data/media';
import {
  AuditEntry,
  ClubItem,
  ClubSubmission,
  DemoRole,
  EventItem,
  GalleryItem,
  SubmissionStatus,
} from '../types';

interface PublishingContextValue {
  submissions: ClubSubmission[];
  events: EventItem[];
  gallery: GalleryItem[];
  clubs: ClubItem[];
  auditLog: AuditEntry[];
  demoRole: DemoRole;
  setDemoRole: (role: DemoRole) => void;
  createSubmission: (input: Omit<ClubSubmission, 'id' | 'status' | 'createdAt' | 'updatedAt' | 'pointsPreview'>, submitNow: boolean) => ClubSubmission;
  resubmitSubmission: (id: string, summary: string, proofUrl: string) => void;
  reviewSubmission: (params: {
    id: string;
    action: 'approve' | 'revise' | 'reject';
    note: string;
    actorRole: DemoRole;
    actorCampusScope: 'all' | 'bengaluru' | 'noida' | 'pune' | 'lucknow';
    featureOnHome?: boolean;
  }) => { ok: boolean; error?: string };
  resetPrototypeData: () => void;
}

const PublishingContext = createContext<PublishingContextValue | null>(null);

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function calculateSubmissionPoints(sub: Pick<ClubSubmission, 'type' | 'photoCount' | 'attendeeCount'>): number {
  if (sub.type === 'Monthly Work Log') return 30;
  let pts = 50; // Hosted Event cap +50
  if (sub.photoCount >= 5) pts += 20; // Verified Gallery Recap >= 5 photos
  if (sub.attendeeCount >= 50) pts += 25; // Attendance Milestone >= 50 verified attendees
  return pts;
}

function nowISTLabel() {
  const now = new Date();
  return `${now.toISOString().slice(0, 10)} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} IST`;
}

export function PublishingProvider({ children }: { children: React.ReactNode }) {
  const [submissions, setSubmissions] = useState<ClubSubmission[]>(() => safeLoad(PROTOTYPE_SUBMISSIONS_KEY, SEED_SUBMISSIONS));
  const [prototypeEvents, setPrototypeEvents] = useState<EventItem[]>(() => safeLoad(PROTOTYPE_EVENTS_KEY, []));
  const [prototypeGallery, setPrototypeGallery] = useState<GalleryItem[]>(() => safeLoad(PROTOTYPE_GALLERY_KEY, []));
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(() => safeLoad(PROTOTYPE_AUDIT_KEY, SEED_AUDIT_LOG));
  const [demoRole, setDemoRole] = useState<DemoRole>('president');

  useEffect(() => {
    try { window.localStorage.setItem(PROTOTYPE_SUBMISSIONS_KEY, JSON.stringify(submissions)); } catch { /* noop */ }
  }, [submissions]);

  useEffect(() => {
    try { window.localStorage.setItem(PROTOTYPE_EVENTS_KEY, JSON.stringify(prototypeEvents)); } catch { /* noop */ }
  }, [prototypeEvents]);

  useEffect(() => {
    try { window.localStorage.setItem(PROTOTYPE_GALLERY_KEY, JSON.stringify(prototypeGallery)); } catch { /* noop */ }
  }, [prototypeGallery]);

  useEffect(() => {
    try { window.localStorage.setItem(PROTOTYPE_AUDIT_KEY, JSON.stringify(auditLog)); } catch { /* noop */ }
  }, [auditLog]);

  const events = useMemo(() => {
    return [...prototypeEvents, ...SEED_EVENTS];
  }, [prototypeEvents]);

  const gallery = useMemo(() => {
    return [...prototypeGallery, ...SEED_GALLERY];
  }, [prototypeGallery]);

  // Dynamically recompute clubs leaderboard scores whenever new submissions publish in prototype mode
  const clubs = useMemo(() => {
    const publishedSubs = submissions.filter(
      (s) => s.status === 'Published' && s.id !== 'sub-03' // seed sub-03 already reflected in baseline
    );
    return CLUBS_DATA.map((club) => {
      const additions = publishedSubs.filter((s) => s.clubId === club.id);
      if (additions.length === 0) return club;
      const addPoints = additions.reduce((acc, s) => acc + s.pointsPreview, 0);
      const addEvents = additions.filter((s) => s.type === 'Event & Recap').length;
      const addLogs = additions.filter((s) => s.type === 'Monthly Work Log').length;
      const addRecaps = additions.filter((s) => s.type === 'Event & Recap' && s.photoCount >= 5).length;
      const addMilestones = additions.filter((s) => s.type === 'Event & Recap' && s.attendeeCount >= 50).length;
      return {
        ...club,
        approvedEvents: club.approvedEvents + addEvents,
        monthlyWorkLogs: club.monthlyWorkLogs + addLogs,
        verifiedGalleryRecaps: club.verifiedGalleryRecaps + addRecaps,
        attendanceMilestones: club.attendanceMilestones + addMilestones,
        points: club.points + addPoints,
        monthPoints: club.monthPoints + addPoints,
        semesterPoints: club.semesterPoints + addPoints,
        recentActivity: `Published: ${additions[0].title}`,
      };
    });
  }, [submissions]);

  const createSubmission = useCallback(
    (
      input: Omit<ClubSubmission, 'id' | 'status' | 'createdAt' | 'updatedAt' | 'pointsPreview'>,
      submitNow: boolean
    ): ClubSubmission => {
      const status: SubmissionStatus = submitNow ? 'Submitted' : 'Draft';
      const now = new Date().toISOString();
      const newSub: ClubSubmission = {
        ...input,
        id: `sub-${Date.now()}`,
        status,
        pointsPreview: calculateSubmissionPoints(input),
        createdAt: now,
        updatedAt: now,
      };
      setSubmissions((prev) => [newSub, ...prev]);
      if (submitNow) {
        setAuditLog((prev) => [
          {
            id: `aud-${Date.now()}`,
            submissionId: newSub.id,
            submissionTitle: newSub.title,
            actor: newSub.presidentName,
            role: 'Club President',
            oldState: 'Draft',
            newState: 'Submitted',
            note: 'Submitted for campus admin review (local preview).',
            timestamp: nowISTLabel(),
          },
          ...prev,
        ]);
      }
      return newSub;
    },
    []
  );

  const resubmitSubmission = useCallback((id: string, summary: string, proofUrl: string) => {
    setSubmissions((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        return {
          ...s,
          summary,
          proofUrl,
          status: 'Submitted',
          adminNote: undefined,
          updatedAt: new Date().toISOString(),
        };
      })
    );
  }, []);

  const reviewSubmission = useCallback(
    ({
      id,
      action,
      note,
      actorRole,
      actorCampusScope,
      featureOnHome,
    }: {
      id: string;
      action: 'approve' | 'revise' | 'reject';
      note: string;
      actorRole: DemoRole;
      actorCampusScope: 'all' | 'bengaluru' | 'noida' | 'pune' | 'lucknow';
      featureOnHome?: boolean;
    }): { ok: boolean; error?: string } => {
      const target = submissions.find((s) => s.id === id);
      if (!target) return { ok: false, error: 'Submission not found.' };

      // Enforce PRD cross-campus admin isolation
      if (actorRole === 'campus_admin' && actorCampusScope !== 'all' && target.campus !== actorCampusScope) {
        return { ok: false, error: `Forbidden: Campus Admin scoped to ${actorCampusScope} cannot review ${target.campus} submissions.` };
      }

      if ((action === 'revise' || action === 'reject') && note.trim().length < 10) {
        return { ok: false, error: 'A written feedback note of at least 10 characters is required.' };
      }

      const nextStatus: SubmissionStatus =
        action === 'approve' ? 'Published' : action === 'revise' ? 'Revision Requested' : 'Rejected';

      setSubmissions((prev) =>
        prev.map((s) =>
          s.id === id
            ? {
                ...s,
                status: nextStatus,
                adminNote: note.trim() || s.adminNote,
                featuredOnHome: action === 'approve' ? Boolean(featureOnHome) : s.featuredOnHome,
                updatedAt: new Date().toISOString(),
              }
            : s
        )
      );

      setAuditLog((prev) => [
        {
          id: `aud-${Date.now()}`,
          submissionId: target.id,
          submissionTitle: target.title,
          actor: actorRole === 'global_admin' ? 'Global Admin' : `Campus Admin (${target.campus})`,
          role: actorRole === 'global_admin' ? 'Global Admin' : 'Campus Admin',
          oldState: target.status,
          newState: nextStatus,
          note: note.trim() || (action === 'approve' ? 'Approved and published across campus views.' : ''),
          timestamp: nowISTLabel(),
        },
        ...prev,
      ]);

      // Atomic 5-surface fan-out in prototype state:
      // 1. President Profile (reads from submissions), 2. Events, 3. Campus Life, 4. Gallery, 5. Leaderboard (derived above)
      if (action === 'approve' && target.type === 'Event & Recap') {
        const campusImage = CAMPUS_MEDIA[target.campus] ?? CAMPUS_MEDIA.academicWorkshop;
        const today = new Date().toISOString().slice(0, 10);
        const timing: 'upcoming' | 'past' = target.dateISO >= today ? 'upcoming' : 'past';
        const formattedEvent: EventItem = {
          id: `ev-pub-${target.id}`,
          title: target.title,
          category: 'Club Event',
          timing,
          dateISO: target.dateISO,
          dateDisplay: target.dateISO,
          timeIST: '5:00 PM IST',
          campus: target.campus,
          clubName: target.clubName,
          venue: target.venue,
          shortDescription: target.summary,
          image: campusImage,
          imageAlt: `Illustrative photograph associated with published event ${target.title}.`,
          isFeatured: Boolean(featureOnHome),
          hostedByPresident: target.presidentName,
          attendeeCount: target.attendeeCount,
          fromPrototypeApproval: true,
        };
        setPrototypeEvents((prev) => [formattedEvent, ...prev.filter((e) => e.id !== formattedEvent.id)]);

        const formattedGallery: GalleryItem = {
          id: `gal-pub-${target.id}`,
          title: target.title,
          campus: target.campus,
          eventTitle: target.title,
          clubName: target.clubName,
          year: Number(target.dateISO.slice(0, 4)) || 2026,
          caption: `${target.photoCount} recap photos submitted by ${target.presidentName}.`,
          altText: `Illustrative gallery preview for approved club event ${target.title}.`,
          image: campusImage,
          aspect: 'landscape',
          isIllustrative: true,
          fromPrototypeApproval: true,
        };
        setPrototypeGallery((prev) => [formattedGallery, ...prev.filter((g) => g.id !== formattedGallery.id)]);
      }

      return { ok: true };
    },
    [submissions]
  );

  const resetPrototypeData = useCallback(() => {
    setSubmissions(SEED_SUBMISSIONS);
    setPrototypeEvents([]);
    setPrototypeGallery([]);
    setAuditLog(SEED_AUDIT_LOG);
  }, []);

  const value = useMemo(
    () => ({
      submissions,
      events,
      gallery,
      clubs,
      auditLog,
      demoRole,
      setDemoRole,
      createSubmission,
      resubmitSubmission,
      reviewSubmission,
      resetPrototypeData,
    }),
    [submissions, events, gallery, clubs, auditLog, demoRole, createSubmission, resubmitSubmission, reviewSubmission, resetPrototypeData]
  );

  return <PublishingContext.Provider value={value}>{children}</PublishingContext.Provider>;
}

export function usePublishing() {
  const ctx = useContext(PublishingContext);
  if (!ctx) throw new Error('usePublishing must be used inside PublishingProvider');
  return ctx;
}
