import { Link, useParams } from 'react-router-dom';
import { usePublishing } from '../context/PublishingContext';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function ClubDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { clubs, events } = usePublishing();

  const club = clubs.find((c) => c.id === id);

  if (!club) {
    return (
      <div className="section-space editorial-container space-y-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Clubs', to: '/clubs' }, { label: 'Not Found' }]} backTo="/clubs" backLabel="All Clubs" />
        <h1 className="type-page-title text-[var(--campus-ink)]">Club not found.</h1>
        <Link to="/clubs" className="inline-flex items-center h-[46px] px-5 rounded-[8px] bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] text-[14px] font-semibold">
          Explore Clubs Directory
        </Link>
      </div>
    );
  }

  const matchedEvents = events.filter((e) => e.clubId === club.id || e.campus === club.campus);
  const upcomingEvents = matchedEvents.filter((e) => e.timing === 'upcoming').slice(0, 3);
  const pastEvents = matchedEvents.filter((e) => e.timing === 'past').slice(0, 3);
  const siblings = clubs.filter((c) => c.campus === club.campus && c.id !== club.id).slice(0, 4);

  return (
    <div className="bg-white">
      <section className="section-space bg-[var(--campus-bg)] border-b border-[var(--campus-border)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs
            backTo="/clubs"
            backLabel="All Clubs"
            items={[{ label: 'Home', to: '/' }, { label: 'Clubs', to: '/clubs' }, { label: club.name }]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-[13px] font-medium text-[var(--campus-primary)] capitalize">
                {club.category} · {club.campus} Campus
              </p>
              <h1 className="type-page-title text-[var(--campus-ink)]">{club.name}</h1>
              <p className="text-[16px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                {club.shortDescription}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-white border border-[var(--campus-border)] p-5 rounded-[10px] surface-card min-w-[220px] tabular-nums">
                <div className="font-display text-4xl font-extrabold text-[var(--campus-primary)]">{club.points}</div>
                <div className="text-[13px] text-[var(--campus-body)] mt-1">All-Time Leaderboard Points</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 5 Columns: President, Member Highlights & Scoring Breakdown */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <h2 className="type-card text-2xl text-[var(--campus-ink)]">President & Chapter Members</h2>
              <div className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)] text-[14.5px]">
                {club.featuredMembers.map((member) => (
                  <div key={`${member.name}-${member.role}`} className="py-3.5 flex items-baseline justify-between gap-4">
                    <div>
                      <div className="font-semibold text-[var(--campus-ink)]">{member.name}</div>
                      <div className="text-[13px] text-[var(--campus-body)]">{member.role}</div>
                    </div>
                    <span className="text-[12.5px] font-medium text-[var(--campus-primary)] tabular-nums shrink-0">
                      {member.cohort}
                    </span>
                  </div>
                ))}
                <div className="py-3.5 flex items-baseline justify-between gap-4 tabular-nums">
                  <span className="text-[var(--campus-body)]">Total Active Members</span>
                  <span className="font-semibold text-[var(--campus-ink)]">{club.memberCount} students</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="type-card text-2xl text-[var(--campus-ink)]">Leaderboard Scoring Breakdown</h2>
              <dl className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)] text-[14.5px]">
                <div className="py-3.5 flex items-baseline justify-between gap-4 tabular-nums">
                  <dt className="text-[var(--campus-body)]">Hosted Events ({club.approvedEvents} × 50)</dt>
                  <dd className="font-semibold text-[var(--campus-primary)]">+{club.approvedEvents * 50} pts</dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4 tabular-nums">
                  <dt className="text-[var(--campus-body)]">Gallery Recaps ({club.verifiedGalleryRecaps} × 20)</dt>
                  <dd className="font-semibold text-[var(--campus-primary)]">+{club.verifiedGalleryRecaps * 20} pts</dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4 tabular-nums">
                  <dt className="text-[var(--campus-body)]">Monthly Work Logs ({club.monthlyWorkLogs} × 30)</dt>
                  <dd className="font-semibold text-[var(--campus-primary)]">+{club.monthlyWorkLogs * 30} pts</dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4 tabular-nums">
                  <dt className="text-[var(--campus-body)]">Attendance Milestones ({club.attendanceMilestones} × 25)</dt>
                  <dd className="font-semibold text-[var(--campus-primary)]">+{club.attendanceMilestones * 25} pts</dd>
                </div>
              </dl>
              <p className="text-[13.5px] text-[var(--campus-body)]">Latest update: {club.recentActivity}</p>
            </div>
          </div>

          {/* Right 7 Columns: Activities, Achievements, Upcoming & Completed Events */}
          <div className="lg:col-span-7 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h2 className="type-card text-xl text-[var(--campus-ink)] border-b border-[var(--campus-border)] pb-2.5">
                  Weekly Activities
                </h2>
                <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-[var(--campus-body)]">
                  {club.activities.map((act) => (
                    <li key={act} className="pb-2.5 border-b border-[var(--campus-border)] last:border-b-0">{act}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h2 className="type-card text-xl text-[var(--campus-ink)] border-b border-[var(--campus-border)] pb-2.5">
                  Chapter Achievements
                </h2>
                <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-[var(--campus-body)]">
                  {club.achievements.map((ach) => (
                    <li key={ach} className="pb-2.5 border-b border-[var(--campus-border)] last:border-b-0">{ach}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-end justify-between border-b border-[var(--campus-border)] pb-3">
                <h2 className="type-card text-2xl text-[var(--campus-ink)] capitalize">Upcoming & Completed Events</h2>
                <Link to="/events" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">All Events →</Link>
              </div>
              <div className="divide-y divide-[var(--campus-border)] border-b border-[var(--campus-border)]">
                {[...upcomingEvents, ...pastEvents].map((ev) => (
                  <Link key={ev.id} to={`/events/${ev.id}`} className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 group">
                    <div>
                      <div className="text-[12px] font-medium text-[var(--campus-primary)] tabular-nums">
                        {ev.timing === 'upcoming' ? 'Upcoming' : 'Completed'} · {ev.category} · {ev.dateDisplay}
                      </div>
                      <div className="type-card text-[18px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] mt-0.5">{ev.title}</div>
                    </div>
                    <span className="text-[13px] text-[var(--campus-body)] shrink-0">{ev.venue}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="type-card text-xl text-[var(--campus-ink)] capitalize">Other Clubs in {club.campus}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {siblings.map((s) => (
                  <Link
                    key={s.id}
                    to={`/clubs/${s.id}`}
                    className="p-4 border border-[var(--campus-border)] bg-white rounded-[10px] surface-card hover:border-[var(--campus-primary)]"
                  >
                    <div className="text-[12px] text-[var(--campus-primary)]">{s.category}</div>
                    <div className="type-card text-[16px] text-[var(--campus-ink)] mt-1">{s.name.replace(/\s*\([^)]*\)$/, '')}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
