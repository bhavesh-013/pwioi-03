import { useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, RotateCcw, Shield, Upload } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OFFICIAL_PORTALS } from '../config/site';
import { usePublishing } from '../context/PublishingContext';
import { CityCampusId, DemoRole, SubmissionStatus, SubmissionType } from '../types';

const STATUS_STYLE: Record<SubmissionStatus, string> = {
  Draft: 'text-[#475569]',
  Submitted: 'text-[#2457B5]',
  'In Review': 'text-[#8A5A12]',
  'Revision Requested': 'text-[#A34D35]',
  Approved: 'text-[#35654A]',
  Published: 'text-[#35654A]',
  Rejected: 'text-[#991B1B]',
};

const ROLE_LABELS: Record<DemoRole, string> = {
  student: 'Regular Student (No Upload Access)',
  president: 'Student + Club President Tag',
  campus_admin: 'Campus Admin (Bengaluru Scope)',
  global_admin: 'Global Admin (All 4 Campuses)',
};

export function LoginPortalPage() {
  const {
    submissions,
    auditLog,
    demoRole,
    setDemoRole,
    createSubmission,
    reviewSubmission,
    resetPrototypeData,
  } = usePublishing();

  const [accountTab, setAccountTab] = useState<'profile' | 'uploads' | 'admin'>('profile');

  // Form state (auto-preserved on validation failure)
  const [type, setType] = useState<SubmissionType>('Event & Recap');
  const [title, setTitle] = useState('');
  const [campus, setCampus] = useState<CityCampusId>('bengaluru');
  const [dateISO, setDateISO] = useState('2027-01-24');
  const [venue, setVenue] = useState('Main Studio · Bengaluru');
  const [attendeeCount, setAttendeeCount] = useState(55);
  const [photoCount, setPhotoCount] = useState(5);
  const [summary, setSummary] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  // Admin review note state keyed by submission ID
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});
  const [featureFlags, setFeatureFlags] = useState<Record<string, boolean>>({});
  const [adminError, setAdminError] = useState<string | null>(null);

  const handleRoleSwitch = (nextRole: DemoRole) => {
    setDemoRole(nextRole);
    setAdminError(null);
    setFeedbackBanner(null);
    if (nextRole === 'student') setAccountTab('profile');
    if (nextRole === 'president') setAccountTab('uploads');
    if (nextRole === 'campus_admin' || nextRole === 'global_admin') setAccountTab('admin');
  };

  const handleFileCheck = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setFormError(null);
    for (const file of Array.from(fileList)) {
      const okType = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type);
      if (!okType) {
        setFormError(`Unsupported format "${file.name}". Only JPG, PNG, and WebP images are allowed.`);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setFormError(`"${file.name}" exceeds the 5 MB per-photo limit. Valid form inputs remain preserved.`);
        return;
      }
    }
    setPhotoCount(Math.min(15, fileList.length));
  };

  const handleSubmit = (e: FormEvent, submitNow: boolean) => {
    e.preventDefault();
    setFormError(null);
    setFeedbackBanner(null);

    if (title.trim().length < 4) {
      setFormError('Please enter a descriptive title (minimum 4 characters).');
      return;
    }
    if (summary.trim().length < 15) {
      setFormError('Please provide a recap summary or work log narrative (minimum 15 characters).');
      return;
    }

    const created = createSubmission(
      {
        type,
        title: title.trim(),
        clubId: campus === 'bengaluru' ? 'club-bengaluru-design' : campus === 'noida' ? 'club-noida-systems' : campus === 'pune' ? 'club-pune-opensource' : 'club-lucknow-venture',
        clubName: campus === 'bengaluru' ? 'Design & Editorial Lab (BLR)' : campus === 'noida' ? 'Systems & Dev Society (Noida)' : campus === 'pune' ? 'Open Source Guild (Pune)' : 'Founders & Product Circle (Lucknow)',
        campus,
        presidentName: 'Aarav Kulkarni',
        dateISO,
        venue: venue.trim() || 'Campus Studio',
        attendeeCount: Math.max(0, Number(attendeeCount) || 0),
        summary: summary.trim(),
        proofUrl: proofUrl.trim(),
        photoCount: Math.max(0, Number(photoCount) || 0),
        photoNames: Array.from({ length: Math.min(5, photoCount) }, (_, i) => `recap-photo-${i + 1}.jpg`),
      },
      submitNow
    );

    setFeedbackBanner(
      submitNow
        ? `Submitted "${created.title}" to the local review queue. Switch to an Admin role above to preview approval publishing.`
        : `Saved draft "${created.title}" locally in browser storage.`
    );
    setTitle('');
    setSummary('');
    setProofUrl('');
  };

  const handleAdminAction = (id: string, action: 'approve' | 'revise' | 'reject') => {
    setAdminError(null);
    setFeedbackBanner(null);
    const res = reviewSubmission({
      id,
      action,
      note: reviewNotes[id] ?? '',
      actorRole: demoRole,
      actorCampusScope: demoRole === 'campus_admin' ? 'bengaluru' : 'all',
      featureOnHome: featureFlags[id],
    });
    if (!res.ok) {
      setAdminError(res.error ?? 'Action could not be completed.');
      return;
    }
    setFeedbackBanner(
      action === 'approve'
        ? 'Approved: Updated President Profile, Events, Campus Life, Gallery, and Club Leaderboard locally.'
        : action === 'revise'
        ? 'Revision requested with feedback note logged in the audit trail.'
        : 'Submission rejected and archived (0 points awarded).'
    );
  };

  const publishedForPresident = submissions.filter((s) => s.status === 'Published');

  return (
    <div className="bg-white">
      {/* Official PWIOI Portals Strip */}
      <div className="bg-[var(--campus-bg-soft)] border-b border-[var(--campus-border)]">
        <div className="editorial-container py-3 text-[13px] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-semibold text-[var(--campus-ink)]">Official PWIOI Portals:</span>
            <a
              href={OFFICIAL_PORTALS.student}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[var(--campus-primary)] hover:underline"
            >
              Student Login (app.pwioi.club)
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={OFFICIAL_PORTALS.teacher}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--campus-body)] hover:text-[var(--campus-primary)] hover:underline"
            >
              Teacher Portal
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={OFFICIAL_PORTALS.admin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--campus-body)] hover:text-[var(--campus-primary)] hover:underline"
            >
              Admin Portal
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <button
            type="button"
            onClick={resetPrototypeData}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--campus-primary)] hover:underline shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Preview Data
          </button>
        </div>
      </div>

      {/* Header + Role Simulator */}
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Student Login' }]} />
          <div className="space-y-2 max-w-3xl">
            <p className="text-[13px] font-semibold text-[var(--campus-primary)]">
              Student Account · Role-Based Access
            </p>
            <h1 className="type-page-title text-[var(--campus-ink)]">
              One student account.
              <br />
              Built-in club publishing.
            </h1>
            <p className="text-[15px] text-[var(--campus-body)] leading-relaxed">
              Interactive local preview of the in-account <strong>Club Uploads</strong> workflow and Campus Admin review queue. Assigning the <strong>Club President</strong> tag unlocks event and recap submissions right inside the student account.
            </p>
          </div>

          <div className="pt-2 space-y-2">
            <span className="text-[13px] font-medium text-[var(--campus-body)] block">
              Switch Account Role (Interactive Preview)
            </span>
            <div className="flex flex-wrap gap-2">
              {(['student', 'president', 'campus_admin', 'global_admin'] as DemoRole[]).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleRoleSwitch(role)}
                  className={`h-[42px] px-4 rounded-[8px] text-[13.5px] font-medium border cursor-pointer transition-colors ${
                    demoRole === role
                      ? 'bg-[var(--campus-primary)] border-[var(--campus-primary)] text-white shadow-sm'
                      : 'bg-white border-[var(--campus-border)] text-[var(--campus-ink)] hover:border-[var(--campus-primary)]'
                  }`}
                >
                  {ROLE_LABELS[role]}
                </button>
              ))}
            </div>
          </div>

          {/* Account Sub-tabs governed strictly by Role */}
          <div className="flex flex-wrap items-center gap-6 border-b border-[var(--campus-border)] pt-2">
            <button
              type="button"
              onClick={() => setAccountTab('profile')}
              className={`relative pb-3 text-[14.5px] cursor-pointer ${
                accountTab === 'profile' ? 'font-semibold text-[var(--campus-primary)]' : 'font-medium text-[var(--campus-body)]'
              }`}
            >
              My Profile
              {accountTab === 'profile' && <span className="absolute left-0 right-0 bottom-0 h-[2px]" style={{ backgroundColor: 'var(--campus-primary)' }} />}
            </button>

            {demoRole === 'president' && (
              <button
                type="button"
                onClick={() => setAccountTab('uploads')}
                className={`relative pb-3 text-[14.5px] cursor-pointer ${
                  accountTab === 'uploads' ? 'font-semibold text-[var(--campus-primary)]' : 'font-medium text-[var(--campus-body)]'
                }`}
              >
                Club Uploads
                {accountTab === 'uploads' && <span className="absolute left-0 right-0 bottom-0 h-[2px]" style={{ backgroundColor: 'var(--campus-primary)' }} />}
              </button>
            )}

            {(demoRole === 'campus_admin' || demoRole === 'global_admin') && (
              <button
                type="button"
                onClick={() => setAccountTab('admin')}
                className={`relative pb-3 text-[14.5px] cursor-pointer ${
                  accountTab === 'admin' ? 'font-semibold text-[var(--campus-primary)]' : 'font-medium text-[var(--campus-body)]'
                }`}
              >
                Admin Review Queue
                {accountTab === 'admin' && <span className="absolute left-0 right-0 bottom-0 h-[2px]" style={{ backgroundColor: 'var(--campus-primary)' }} />}
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container space-y-8">
          {feedbackBanner && (
            <div className="p-4 bg-[#EEF5EE] border border-[#C6DEC6] text-[#1F4A2B] rounded-[8px] flex items-start gap-3 text-[14px]">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <p>{feedbackBanner}</p>
            </div>
          )}

          {accountTab === 'profile' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[var(--campus-ink)]">Aarav Kulkarni</h2>
                <p className="text-[14px] text-[var(--campus-body)]">
                  SOT · Bengaluru · Class of '28
                  {demoRole === 'president' ? ' · Club President — Design & Editorial Lab (BLR)' : ''}
                </p>
                <p className="text-[14.5px] leading-relaxed text-[var(--campus-body)]">
                  {demoRole === 'student'
                    ? 'Notice that the Club Uploads tab is completely hidden for regular student accounts lacking the Club President tag.'
                    : 'Your account carries the authorised Club President tag, unlocking direct event submissions, recap galleries, and monthly accountability logs.'}
                </p>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-display text-xl font-semibold text-[var(--campus-ink)]">
                  Hosted Events & Leadership Contributions
                </h3>
                <div className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)]">
                  {publishedForPresident.map((item) => (
                    <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-[12px] font-medium text-[var(--campus-primary)] capitalize">
                          {item.type} · {item.campus} · {item.dateISO}
                        </div>
                        <div className="font-display text-[17px] font-semibold text-[var(--campus-ink)]">{item.title}</div>
                      </div>
                      <span className="text-[12.5px] font-semibold text-[#35654A] shrink-0 tabular-nums">
                        Published (+{item.pointsPreview} pts)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {accountTab === 'uploads' && demoRole === 'president' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <form onSubmit={(e) => handleSubmit(e, true)} className="lg:col-span-7 space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[var(--campus-ink)]">
                  Submit Event, Recap or Monthly Work Log
                </h2>

                {formError && (
                  <div className="p-4 bg-[#FDF2F2] border border-[#E5B8B8] text-[#8B1D1D] rounded-[8px] flex items-start gap-2.5 text-[14px]">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>{formError}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                    Submission Type
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as SubmissionType)}
                      className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white font-normal"
                    >
                      <option value="Event & Recap">Event & Recap Photos</option>
                      <option value="Monthly Work Log">Monthly Work Log</option>
                    </select>
                  </label>
                  <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                    Campus Scope
                    <select
                      value={campus}
                      onChange={(e) => setCampus(e.target.value as CityCampusId)}
                      className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white font-normal capitalize"
                    >
                      <option value="bengaluru">Bengaluru</option>
                      <option value="noida">Noida</option>
                      <option value="pune">Pune</option>
                      <option value="lucknow">Lucknow</option>
                    </select>
                  </label>
                </div>

                <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                  Title
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Typography Critique & Print Zine Workshop"
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[var(--campus-border)] font-normal"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                    Date
                    <input
                      type="date"
                      value={dateISO}
                      onChange={(e) => setDateISO(e.target.value)}
                      className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] font-normal"
                    />
                  </label>
                  <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                    Verified Attendees
                    <input
                      type="number"
                      min={0}
                      value={attendeeCount}
                      onChange={(e) => setAttendeeCount(Number(e.target.value))}
                      className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] font-normal tabular-nums"
                    />
                  </label>
                  <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                    Recap Photos (≥5 = +20)
                    <input
                      type="number"
                      min={0}
                      max={15}
                      value={photoCount}
                      onChange={(e) => setPhotoCount(Number(e.target.value))}
                      className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] font-normal tabular-nums"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                  Venue & Proof Link (optional)
                  <input
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[var(--campus-border)] font-normal"
                  />
                </label>

                <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                  Recap Summary / Work Log
                  <textarea
                    rows={4}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Document activities completed, member participation, and concrete outcomes…"
                    className="w-full p-3.5 rounded-[8px] border border-[var(--campus-border)] font-normal resize-y"
                  />
                </label>

                <label className="block space-y-1.5 text-[13.5px] font-medium text-[var(--campus-ink)]">
                  Attach Recap Photos (Validation check: JPG/PNG/WebP ≤ 5 MB)
                  <div className="flex items-center gap-3 p-4 border border-dashed border-[var(--campus-border)] rounded-[8px] bg-[var(--campus-bg-soft)]">
                    <Upload className="w-4 h-4 text-[var(--campus-primary)] shrink-0" />
                    <input
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handleFileCheck(e.target.files)}
                      className="text-[13px] text-[var(--campus-body)] w-full"
                    />
                  </div>
                </label>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="h-[48px] px-6 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] shadow-sm transition-colors cursor-pointer"
                  >
                    Submit for Admin Review
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleSubmit(e, false)}
                    className="h-[48px] px-5 rounded-[8px] border border-[var(--campus-border)] text-[14px] font-medium text-[var(--campus-ink)] hover:bg-[var(--campus-bg-soft)] cursor-pointer"
                  >
                    Save Draft Locally
                  </button>
                </div>
              </form>

              <div className="lg:col-span-5 space-y-5">
                <h3 className="font-display text-xl font-semibold text-[var(--campus-ink)]">
                  Submission History
                </h3>
                <div className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)]">
                  {submissions.map((sub) => (
                    <div key={sub.id} className="py-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-3 text-[12px]">
                        <span className="capitalize text-[var(--campus-body)]">{sub.type} · {sub.campus}</span>
                        <span className={`font-semibold ${STATUS_STYLE[sub.status]}`}>{sub.status}</span>
                      </div>
                      <div className="font-display text-[17px] font-semibold text-[var(--campus-ink)]">{sub.title}</div>
                      <p className="text-[13px] text-[var(--campus-body)]">Preview points: {sub.pointsPreview} pts · {sub.attendeeCount} attendees</p>
                      {sub.adminNote && (
                        <p className="text-[12.5px] text-[#8B3E28] bg-[#FCF3ED] px-3 py-2 rounded-[8px]">
                          Admin note: {sub.adminNote}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {accountTab === 'admin' && (demoRole === 'campus_admin' || demoRole === 'global_admin') && (
            <div className="space-y-10">
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-semibold text-[var(--campus-ink)] flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[var(--campus-primary)]" />
                  Admin Approval Queue ({demoRole === 'global_admin' ? 'All 4 Campuses' : 'Bengaluru Scope Only'})
                </h2>
                <p className="text-[14px] text-[var(--campus-body)]">
                  Revision requests and rejections strictly require written notes (≥10 characters). Campus Admins attempting cross-campus approval receive a simulated 403 boundary block.
                </p>
              </div>

              {adminError && (
                <div className="p-4 bg-[#FDF2F2] border border-[#E5B8B8] text-[#8B1D1D] rounded-[8px] flex items-start gap-2.5 text-[14px]">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p>{adminError}</p>
                </div>
              )}

              <div className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)]">
                {submissions.map((sub) => (
                  <article key={sub.id} className="py-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-[12px] font-medium text-[var(--campus-primary)] capitalize">
                          {sub.type} · {sub.campus} · {sub.clubName} · {sub.dateISO}
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[var(--campus-ink)]">{sub.title}</h3>
                        <p className="text-[14px] text-[var(--campus-body)] max-w-3xl">{sub.summary}</p>
                      </div>
                      <span className={`text-[13px] font-semibold shrink-0 ${STATUS_STYLE[sub.status]}`}>
                        {sub.status} ({sub.pointsPreview} pts)
                      </span>
                    </div>

                    {sub.status !== 'Published' && sub.status !== 'Rejected' && (
                      <div className="space-y-3 pt-2 max-w-3xl">
                        <input
                          type="text"
                          value={reviewNotes[sub.id] ?? ''}
                          onChange={(e) => setReviewNotes((prev) => ({ ...prev, [sub.id]: e.target.value }))}
                          placeholder="Feedback note or rejection reason (min 10 characters for revise/reject)…"
                          className="w-full h-[42px] px-3.5 rounded-[8px] border border-[var(--campus-border)] text-[13.5px]"
                        />
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleAdminAction(sub.id, 'approve')}
                            className="h-[42px] px-4 rounded-[8px] text-[13.5px] font-medium text-white cursor-pointer"
                            style={{ backgroundColor: '#35654A' }}
                          >
                            Approve & Publish (5 Surfaces)
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAdminAction(sub.id, 'revise')}
                            className="h-[42px] px-4 rounded-[8px] text-[13.5px] font-medium border border-[#8A5A12] text-[#8A5A12] cursor-pointer"
                          >
                            Request Revision
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAdminAction(sub.id, 'reject')}
                            className="h-[42px] px-4 rounded-[8px] text-[13.5px] font-medium border border-[#991B1B] text-[#991B1B] cursor-pointer"
                          >
                            Reject
                          </button>
                          <label className="inline-flex items-center gap-2 text-[13px] text-[var(--campus-body)] ml-1">
                            <input
                              type="checkbox"
                              checked={Boolean(featureFlags[sub.id])}
                              onChange={(e) => setFeatureFlags((prev) => ({ ...prev, [sub.id]: e.target.checked }))}
                            />
                            Feature on Home
                          </label>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-[var(--campus-ink)]">Audit Trail</h3>
                <div className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)] text-[13.5px]">
                  {auditLog.map((entry) => (
                    <div key={entry.id} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <div>
                        <span className="font-semibold text-[var(--campus-ink)]">{entry.submissionTitle}</span>
                        <span className="text-[var(--campus-body)]"> · {entry.oldState} → </span>
                        <span className="font-medium text-[var(--campus-primary)]">{entry.newState}</span>
                        {entry.note ? <p className="text-[12.5px] text-[var(--campus-body)] mt-0.5">{entry.note}</p> : null}
                      </div>
                      <span className="text-[12px] text-[var(--campus-body)] tabular-nums shrink-0">
                        {entry.actor} · {entry.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
