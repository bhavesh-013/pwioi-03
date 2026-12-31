import { ArrowRight, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CONTACT_EMAIL,
  CORE_POLICIES,
  OFFICIAL_ADDRESS,
  OFFICIAL_PORTALS,
  OTHER_POLICIES,
} from '../config/site';
import { useCampus } from '../context/CampusContext';
import { usePublishing } from '../context/PublishingContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { CAMPUS_MEDIA } from '../data/media';

const HOLIDAY_CALENDAR_2026 = [
  { date: '26 Jan 2026', label: 'Republic Day — Campus Holiday' },
  { date: '04 Mar 2026', label: 'Holi — Spring Break' },
  { date: '15 Aug 2026', label: 'Independence Day — Campus Assembly' },
  { date: '02 Oct 2026', label: 'Gandhi Jayanti — Holiday' },
  { date: '08 Nov 2026', label: 'Diwali — Autumn Recess' },
];

export function CampusLifePage() {
  const { activeCampus, activeCampusInfo } = useCampus();
  const { events, gallery } = usePublishing();

  const cityEvents = events.filter((e) => activeCampus === 'all' || e.campus === activeCampus).slice(0, 4);
  const featuredPhoto =
    gallery.find((g) => activeCampus === 'all' || g.campus === activeCampus)?.image ?? CAMPUS_MEDIA.heroCollaboration;

  return (
    <div className="bg-white">
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Campus Life' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[13px] font-semibold text-[var(--campus-primary)]">
                Campus Life · {activeCampusInfo ? activeCampusInfo.name : 'All 4 Cities'}
              </p>
              <h1 className="type-page-title text-[var(--campus-ink)]">
                Life outside the syllabus.
              </h1>
              <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)] max-w-lg">
                Weekly demo nights, morning photography walks, debate circles, peer study groups, and verified student resources across Bengaluru, Noida, Pune, and Lucknow.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/clubs"
                  className="inline-flex items-center gap-2 h-[46px] px-5 rounded-[8px] text-[14px] font-semibold shadow-xs transition-all hover:brightness-95"
                  style={{
                    backgroundColor: 'var(--campus-accent)',
                    color: 'var(--campus-accent-ink)',
                  }}
                >
                  Explore Clubs
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center justify-center h-[46px] px-5 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px] font-medium text-[var(--campus-ink)] hover:border-[var(--campus-primary)]"
                >
                  View Gallery
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <EditorialImage
                src={featuredPhoto}
                alt="Campus life photograph representing student collaboration."
                className="aspect-[4/3] w-full rounded-[12px] shadow-sm"
                priority
              />
              <p className="mt-2.5 text-[12.5px] text-[var(--campus-body)]">
                {activeCampusInfo ? activeCampusInfo.cityState : 'Cross-Campus Archive'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events Highlights + Holiday Calendar */}
      <section className="section-space bg-white">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="type-card text-2xl sm:text-3xl text-[var(--campus-ink)]">
              Recent & Upcoming Highlights
            </h2>
            <div className="divide-y divide-[var(--campus-border)] border-t border-b border-[var(--campus-border)]">
              {cityEvents.map((ev) => (
                <article key={ev.id} className="py-5 space-y-1.5">
                  <div className="text-[12px] font-semibold text-[var(--campus-primary)] tabular-nums">
                    {ev.category} · <span className="capitalize">{ev.campus}</span> · {ev.dateDisplay}
                  </div>
                  <Link to={`/events/${ev.id}`}>
                    <h3 className="type-card text-xl text-[var(--campus-ink)] hover:text-[var(--campus-primary)] transition-colors">
                      {ev.title}
                    </h3>
                  </Link>
                  <p className="text-[14px] leading-relaxed text-[var(--campus-body)]">{ev.shortDescription}</p>
                </article>
              ))}
            </div>
          </div>

          <aside id="holidays" className="lg:col-span-5 bg-[var(--campus-bg-soft)] border border-[var(--campus-border)] rounded-[12px] p-6 surface-card space-y-5">
            <div className="border-b border-[var(--campus-border)] pb-3">
              <p className="text-[12.5px] font-semibold text-[var(--campus-primary)]">Academic Year 2026</p>
              <h2 className="type-card text-2xl text-[var(--campus-ink)] mt-1">Holiday Calendar</h2>
            </div>
            <ul className="divide-y divide-[var(--campus-border)] text-[14px]">
              {HOLIDAY_CALENDAR_2026.map((h) => (
                <li key={h.date} className="py-3 flex items-baseline justify-between gap-4">
                  <span className="text-[var(--campus-ink)] font-medium">{h.label}</span>
                  <span className="text-[12.5px] text-[var(--campus-body)] tabular-nums shrink-0">{h.date}</span>
                </li>
              ))}
            </ul>
            <p className="text-[12.5px] text-[var(--campus-body)] pt-1">
              Updated for the 2026 academic cycle across Bengaluru, Noida, Pune, and Lucknow.
            </p>
          </aside>
        </div>
      </section>

      {/* Student Resources, Portals & Institutional Policies */}
      <section
        id="resources"
        className="section-space bg-[var(--campus-bg-soft)] border-t border-[var(--campus-border)] campus-transition"
      >
        <div className="editorial-container space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Student Resources & Policies</p>
            <h2 className="type-section text-[var(--campus-ink)]">Portals, grants & official guidelines.</h2>
            <p className="text-[15px] text-[var(--campus-body)]">
              Direct access to PWIOI student portals, external scholarship guidance, startup grants, and official institutional policies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Portals & Attendance */}
            <div className="bg-white border border-[var(--campus-border)] rounded-[12px] p-6 surface-card space-y-4">
              <div className="flex items-center gap-2 text-[var(--campus-primary)] font-semibold text-[14px]">
                <ShieldCheck className="w-4 h-4" />
                <span>Campus Portals & Attendance</span>
              </div>
              <p className="text-[13.5px] text-[var(--campus-body)] leading-relaxed">
                Attendance records, dashboards, and academic schedules are accessed securely through the authenticated PWIOI portal.
              </p>
              <ul className="space-y-2.5 text-[13.5px] pt-2 border-t border-[var(--campus-border)]">
                <li>
                  <a
                    href={OFFICIAL_PORTALS.student}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--campus-primary)] hover:underline"
                  >
                    Student Portal (app.pwioi.club)
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_PORTALS.teacher}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--campus-ink)] hover:text-[var(--campus-primary)]"
                  >
                    Teacher Portal
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_PORTALS.admin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--campus-ink)] hover:text-[var(--campus-primary)]"
                  >
                    Admin Portal
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--campus-primary)] hover:underline"
                  >
                    Club President & Portal Preview →
                  </Link>
                </li>
              </ul>
            </div>

            {/* External Scholarships & Startup Grants */}
            <div className="bg-white border border-[var(--campus-border)] rounded-[12px] p-6 surface-card space-y-4">
              <div className="flex items-center gap-2 text-[var(--campus-primary)] font-semibold text-[14px]">
                <FileText className="w-4 h-4" />
                <span>Scholarships & Startup Grants</span>
              </div>
              <p className="text-[13.5px] text-[var(--campus-body)] leading-relaxed">
                Explore institutional scholarship rules, external grant pathways, and student venture funding support via PWIOI Student Success.
              </p>
              <div className="space-y-2.5 text-[13.5px] pt-2 border-t border-[var(--campus-border)]">
                <a
                  href={CORE_POLICIES[2].href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--campus-primary)] hover:underline"
                >
                  Official Scholarship Policy (PDF)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <div>
                  <Link to="/showcase" className="font-medium text-[var(--campus-ink)] hover:text-[var(--campus-primary)]">
                    Student Startups & Projects Showcase →
                  </Link>
                </div>
                <p className="text-[12.5px] text-[var(--campus-body)] pt-1">
                  For external scholarship verification or startup grant guidance, write to{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-[var(--campus-primary)] underline">
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Official Contact */}
            <div className="bg-white border border-[var(--campus-border)] rounded-[12px] p-6 surface-card space-y-4">
              <div className="text-[var(--campus-primary)] font-semibold text-[14px]">
                Student Success & Campus Desk
              </div>
              <p className="text-[13.5px] text-[var(--campus-ink)] font-medium">{OFFICIAL_ADDRESS.title}</p>
              <p className="text-[13px] text-[var(--campus-body)] leading-relaxed">{OFFICIAL_ADDRESS.line}</p>
              <div className="pt-2 border-t border-[var(--campus-border)] text-[13.5px]">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-[var(--campus-primary)] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>

          {/* Policy Documents Grid */}
          <div className="bg-white border border-[var(--campus-border)] rounded-[12px] p-6 sm:p-7 surface-card space-y-5">
            <h3 className="type-card text-xl text-[var(--campus-ink)]">Institutional Policies & Handbooks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[...CORE_POLICIES, ...OTHER_POLICIES].map((policy) => (
                <a
                  key={policy.label}
                  href={policy.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 p-3 rounded-[8px] border border-[var(--campus-border)] bg-[var(--campus-bg-soft)]/50 hover:border-[var(--campus-primary)] hover:bg-[var(--campus-bg-soft)] text-[13px] font-medium text-[var(--campus-ink)] transition-colors"
                >
                  <span className="truncate">{policy.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[var(--campus-primary)]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
