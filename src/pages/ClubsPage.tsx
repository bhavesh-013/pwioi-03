import { Fragment, useMemo, useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import { usePublishing } from '../context/PublishingContext';
import { ClubItem } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';

type Timeframe = 'This Month' | 'This Semester' | 'All Time';

export function ClubsPage() {
  const { activeCampus } = useCampus();
  const { clubs } = usePublishing();
  const [view, setView] = useState<'directory' | 'leaderboard'>('directory');
  const [timeframe, setTimeframe] = useState<Timeframe>('This Semester');
  const [expandedClubId, setExpandedClubId] = useState<string | null>(null);
  const [showRules, setShowRules] = useState(false);

  const filteredClubs = useMemo(() => {
    return clubs.filter((c) => activeCampus === 'all' || c.campus === activeCampus);
  }, [clubs, activeCampus]);

  const rankedClubs = useMemo(() => {
    const scoreOf = (c: ClubItem) =>
      timeframe === 'This Month' ? c.monthPoints : timeframe === 'This Semester' ? c.semesterPoints : c.points;
    return [...filteredClubs].sort((a, b) => {
      const diff = scoreOf(b) - scoreOf(a);
      if (diff !== 0) return diff;
      if (b.approvedEvents !== a.approvedEvents) return b.approvedEvents - a.approvedEvents;
      return b.attendanceMilestones - a.attendanceMilestones;
    });
  }, [filteredClubs, timeframe]);

  const scoreFor = (c: ClubItem) =>
    timeframe === 'This Month' ? c.monthPoints : timeframe === 'This Semester' ? c.semesterPoints : c.points;

  return (
    <div className="bg-white">
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Clubs' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-[13px] font-semibold text-[var(--campus-primary)]">
                Student Clubs · {filteredClubs.length} Active Chapters
              </p>
              <h1 className="type-page-title text-[var(--campus-ink)]">
                Find your people.
                <br />
                Build accountability.
              </h1>
              <p className="text-[16px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                Twenty-eight student-led clubs across four campuses. Select any club to inspect its president, activity history, and transparent scoring breakdown.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => setShowRules((v) => !v)}
                className="inline-flex items-center gap-2 h-[46px] px-5 rounded-[8px] border border-[var(--campus-border)] bg-white text-[13.5px] font-semibold text-[var(--campus-ink)] hover:border-[var(--campus-primary)] shadow-sm cursor-pointer"
              >
                <Info className="w-4 h-4 text-[var(--campus-primary)]" />
                {showRules ? 'Hide Scoring Rules' : 'Leaderboard Scoring Rules'}
              </button>
            </div>
          </div>

          {showRules && (
            <div className="p-6 bg-white border border-[var(--campus-border)] rounded-[10px] surface-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-[13.5px]">
              <div>
                <div className="font-display text-lg font-bold text-[var(--campus-primary)] tabular-nums">+50 pts</div>
                <div className="font-medium text-[var(--campus-ink)]">Hosted Event</div>
                <div className="text-[var(--campus-body)] text-[12.5px] mt-0.5">With recap summary · Max 3/club/month</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-[var(--campus-primary)] tabular-nums">+20 pts</div>
                <div className="font-medium text-[var(--campus-ink)]">Verified Gallery Recap</div>
                <div className="text-[var(--campus-body)] text-[12.5px] mt-0.5">≥5 tagged photos linked to event</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-[var(--campus-primary)] tabular-nums">+30 pts</div>
                <div className="font-medium text-[var(--campus-ink)]">Monthly Work Log</div>
                <div className="text-[var(--campus-body)] text-[12.5px] mt-0.5">On-time submission · Max 1/month</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-[var(--campus-primary)] tabular-nums">+25 pts</div>
                <div className="font-medium text-[var(--campus-ink)]">Attendance Milestone</div>
                <div className="text-[var(--campus-body)] text-[12.5px] mt-0.5">≥50 verified attendees with proof</div>
              </div>
            </div>
          )}

          <div className="flex items-center gap-6 border-b border-[var(--campus-border)] pb-2">
            <button type="button" onClick={() => setView('directory')} className={`relative pb-1 text-[15px] cursor-pointer ${view === 'directory' ? 'font-semibold text-[var(--campus-primary)]' : 'font-medium text-[var(--campus-body)]'}`}>
              Club Directory
              {view === 'directory' && <span className="absolute left-0 right-0 -bottom-[9px] h-[2px]" style={{ backgroundColor: 'var(--campus-primary)' }} />}
            </button>
            <button type="button" onClick={() => setView('leaderboard')} className={`relative pb-1 text-[15px] cursor-pointer ${view === 'leaderboard' ? 'font-semibold text-[var(--campus-primary)]' : 'font-medium text-[var(--campus-body)]'}`}>
              Club Leaderboard
              {view === 'leaderboard' && <span className="absolute left-0 right-0 -bottom-[9px] h-[2px]" style={{ backgroundColor: 'var(--campus-primary)' }} />}
            </button>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container">
          {view === 'directory' ? (
            <div className="divide-y divide-[var(--campus-border)] border-b border-[var(--campus-border)]">
              {filteredClubs.map((club) => (
                <article key={club.id} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center group">
                  <div className="md:col-span-4 space-y-1">
                    <div className="text-[12px] font-medium text-[var(--campus-primary)] capitalize">
                      {club.category} · {club.campus}
                    </div>
                    <Link to={`/clubs/${club.id}`}>
                      <h2 className="type-card text-[20px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors">
                        {club.name}
                      </h2>
                    </Link>
                  </div>
                  <div className="md:col-span-4 text-[14px] text-[var(--campus-body)] leading-relaxed">{club.shortDescription}</div>
                  <div className="md:col-span-2 text-[13px] text-[var(--campus-body)]">
                    <div className="font-medium text-[var(--campus-ink)]">{club.presidentName}</div>
                    <div>President · {club.presidentCohort}</div>
                  </div>
                  <div className="md:col-span-2 md:text-right text-[13px] tabular-nums">
                    <div className="font-display text-lg font-bold text-[var(--campus-ink)]">{club.points} pts</div>
                    <Link to={`/clubs/${club.id}`} className="text-[var(--campus-primary)] font-medium hover:underline">
                      View Profile →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-[14px] text-[var(--campus-body)]">Click any row to inspect the scoring breakdown.</p>
                <div className="flex items-center gap-2 border border-[var(--campus-border)] p-1 rounded-[8px] bg-white">
                  {(['This Month', 'This Semester', 'All Time'] as Timeframe[]).map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => setTimeframe(tf)}
                      className={`px-3 py-1.5 text-[13px] font-medium rounded-[6px] cursor-pointer whitespace-nowrap ${
                        timeframe === tf ? 'bg-[var(--campus-primary)] text-white' : 'text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto border border-[var(--campus-border)] rounded-[10px] surface-card bg-white">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="bg-[var(--campus-bg-soft)] border-b border-[var(--campus-border)] text-[12px] text-[var(--campus-body)]">
                      <th className="py-3.5 px-4 font-semibold">Rank</th>
                      <th className="py-3.5 px-4 font-semibold">Club Name</th>
                      <th className="py-3.5 px-4 font-semibold">Campus</th>
                      <th className="py-3.5 px-4 font-semibold text-right">Approved Events</th>
                      <th className="py-3.5 px-4 font-semibold text-right">Work Logs</th>
                      <th className="py-3.5 px-4 font-semibold text-right">Total Points</th>
                      <th className="py-3.5 px-4 font-semibold text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--campus-border)] text-[14px]">
                    {rankedClubs.map((club, idx) => {
                      const expanded = expandedClubId === club.id;
                      return (
                        <Fragment key={club.id}>
                          <tr className="hover:bg-[var(--campus-bg-soft)]/60 cursor-pointer" onClick={() => setExpandedClubId(expanded ? null : club.id)}>
                            <td className="py-4 px-4 font-display font-bold tabular-nums text-[var(--campus-ink)]">#{idx + 1}</td>
                            <td className="py-4 px-4 font-medium text-[var(--campus-ink)]">
                              <Link to={`/clubs/${club.id}`} onClick={(e) => e.stopPropagation()} className="hover:text-[var(--campus-primary)] hover:underline">
                                {club.name}
                              </Link>
                            </td>
                            <td className="py-4 px-4 capitalize text-[var(--campus-body)]">{club.campus}</td>
                            <td className="py-4 px-4 text-right tabular-nums text-[var(--campus-body)]">{club.approvedEvents}</td>
                            <td className="py-4 px-4 text-right tabular-nums text-[var(--campus-body)]">{club.monthlyWorkLogs}</td>
                            <td className="py-4 px-4 text-right font-display font-bold tabular-nums text-[var(--campus-primary)]">{scoreFor(club)} pts</td>
                            <td className="py-4 px-4 text-right">
                              <ChevronDown className={`w-4 h-4 inline text-[var(--campus-body)] transition-transform ${expanded ? 'rotate-180' : ''}`} />
                            </td>
                          </tr>
                          {expanded && (
                            <tr key={`${club.id}-detail`} className="bg-[var(--campus-bg-soft)]">
                              <td colSpan={7} className="px-6 py-4 text-[13px] text-[var(--campus-body)]">
                                <div className="flex flex-wrap gap-x-8 gap-y-2 tabular-nums">
                                  <span>Events: <strong className="text-[var(--campus-ink)]">{club.approvedEvents} × 50 = {club.approvedEvents * 50}</strong></span>
                                  <span>Gallery Recaps: <strong className="text-[var(--campus-ink)]">{club.verifiedGalleryRecaps} × 20 = {club.verifiedGalleryRecaps * 20}</strong></span>
                                  <span>Work Logs: <strong className="text-[var(--campus-ink)]">{club.monthlyWorkLogs} × 30 = {club.monthlyWorkLogs * 30}</strong></span>
                                  <span>Attendance Milestones: <strong className="text-[var(--campus-ink)]">{club.attendanceMilestones} × 25 = {club.attendanceMilestones * 25}</strong></span>
                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
