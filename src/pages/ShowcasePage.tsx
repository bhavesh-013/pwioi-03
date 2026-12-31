import { useMemo, useState } from 'react';
import { ArrowRight, Download, RotateCcw, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCohortLabel } from '../config/site';
import { useCampus } from '../context/CampusContext';
import { PRD_BASELINES, STUDENT_SHOWCASE } from '../data/campusData';
import { CohortCode, PlacementStatus, SchoolId, StudentShowcaseItem } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MonographPortrait } from '../components/MonographPortrait';

interface ShowcasePageProps {
  onOpenReport: (records: StudentShowcaseItem[]) => void;
}

export function ShowcasePage({ onOpenReport }: ShowcasePageProps) {
  const { activeCampus, setActiveCampus } = useCampus();
  const [query, setQuery] = useState('');
  const [school, setSchool] = useState<'ALL' | SchoolId>('ALL');
  const [status, setStatus] = useState<'ALL' | PlacementStatus>('ALL');
  const [batch, setBatch] = useState<'ALL' | CohortCode>('ALL');
  const [sortBy, setSortBy] = useState<'name' | 'cohort'>('name');

  const filteredStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = STUDENT_SHOWCASE.filter((item) => {
      if (!item.hasConsent) return false;
      if (activeCampus !== 'all' && item.campus !== activeCampus) return false;
      if (school !== 'ALL' && item.school !== school) return false;
      if (status !== 'ALL' && item.status !== status) return false;
      if (batch !== 'ALL' && formatCohortLabel(item.graduationYear) !== batch) return false;
      if (q) {
        const hay = `${item.name} ${item.role} ${item.organization} ${item.skills.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) =>
      sortBy === 'cohort'
        ? (a.graduationYear ?? 9999) - (b.graduationYear ?? 9999)
        : a.name.localeCompare(b.name)
    );
  }, [activeCampus, school, status, batch, query, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setSchool('ALL');
    setStatus('ALL');
    setBatch('ALL');
    setActiveCampus('all');
  };

  return (
    <div className="bg-white">
      <section className="section-space border-b border-[var(--campus-border)] campus-transition" style={{ backgroundColor: 'var(--campus-bg)' }}>
        <div className="editorial-container space-y-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Rockstar Students' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[13px] font-medium text-[var(--campus-primary)]">
                Rockstar Students Directory
              </p>
              <h1 className="type-page-title text-[var(--campus-ink)]">
                Ideas into action.
                <br />
                Students into leaders.
              </h1>
              <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                Search and filter across campuses, schools, placement status, and graduating cohorts (Class of '27, Class of '28, Class of '29). Click any student card to view their full portfolio.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link
                to="/showcase"
                className="inline-flex items-center justify-center h-[48px] px-5 rounded-[8px] border border-[var(--campus-primary)] text-[var(--campus-primary)] bg-white text-[14px] font-semibold hover:bg-[var(--campus-bg-soft)] transition-colors"
              >
                Projects & Startups
              </Link>
              <button
                type="button"
                onClick={() => onOpenReport(filteredStudents)}
                className="inline-flex items-center gap-2 h-[48px] px-5 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Reports Sheet
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-[var(--campus-border)] tabular-nums">
            <div>
              <div className="font-display text-3xl font-extrabold text-[var(--campus-ink)]">{PRD_BASELINES.placedSOT + PRD_BASELINES.placedSOM}</div>
              <div className="text-[12.5px] text-[var(--campus-body)] mt-1">Full-Time Placed</div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-[var(--campus-ink)]">{PRD_BASELINES.internshipsSOT + PRD_BASELINES.internshipsSOM}</div>
              <div className="text-[12.5px] text-[var(--campus-body)] mt-1">Active Internships</div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-[var(--campus-ink)]">{PRD_BASELINES.readySOT + PRD_BASELINES.readySOM}</div>
              <div className="text-[12.5px] text-[var(--campus-body)] mt-1">Ready to Hire</div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-[var(--campus-ink)]">{PRD_BASELINES.showcaseTotal}</div>
              <div className="text-[12.5px] text-[var(--campus-body)] mt-1">Showcase Cohort Size</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 pb-6 border-b border-[var(--campus-border)]">
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-[var(--campus-body)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, role, or skill…"
                aria-label="Search students"
                className="w-full h-[46px] pl-10 pr-4 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px]"
              />
            </div>
            <div className="md:col-span-2">
              <select aria-label="Filter by school" value={school} onChange={(e) => setSchool(e.target.value as 'ALL' | SchoolId)} className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px]">
                <option value="ALL">All Schools</option>
                <option value="SOT">SOT</option>
                <option value="SOM">SOM</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <select aria-label="Filter by batch" value={batch} onChange={(e) => setBatch(e.target.value as 'ALL' | CohortCode)} className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px]">
                <option value="ALL">All Batches</option>
                <option value="Class of '27">Class of '27</option>
                <option value="Class of '28">Class of '28</option>
                <option value="Class of '29">Class of '29</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value as 'ALL' | PlacementStatus)} className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px]">
                <option value="ALL">All Statuses</option>
                <option value="Full-Time Placed">Full-Time Placed</option>
                <option value="Active Internship">Active Internship</option>
                <option value="Ready to Hire">Ready to Hire</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <select aria-label="Sort students" value={sortBy} onChange={(e) => setSortBy(e.target.value as 'name' | 'cohort')} className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px]">
                <option value="name">Sort: A–Z</option>
                <option value="cohort">Sort: Cohort</option>
              </select>
            </div>
          </div>
          {(query || school !== 'ALL' || status !== 'ALL' || batch !== 'ALL' || activeCampus !== 'all') && (
            <div className="flex items-center justify-between text-[13px] text-[var(--campus-body)]">
              <span className="tabular-nums">Showing {filteredStudents.length} matching student profiles</span>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--campus-primary)] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset filters
              </button>
            </div>
          )}

          {filteredStudents.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <h2 className="type-card text-2xl text-[var(--campus-ink)]">No matching student records</h2>
              <p className="text-[14.5px] text-[var(--campus-body)]">Try clearing one or more filters to view all sample student portfolios.</p>
              <button type="button" onClick={resetFilters} className="inline-flex items-center gap-2 h-[46px] px-6 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] cursor-pointer">
                <RotateCcw className="w-4 h-4" />
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredStudents.map((student, idx) => {
                const cohort = formatCohortLabel(student.graduationYear);
                return (
                  <article key={student.id} className="group">
                    <Link
                      to={`/students/${student.id}`}
                      className="flex flex-col h-full focus-visible:outline-2 rounded-[10px]"
                    >
                      <MonographPortrait
                        initials={student.initials}
                        indexLabel={String(idx + 1).padStart(2, '0')}
                        campus={student.campus}
                        subtitle={`${student.school} · ${cohort ?? ''}`}
                        className="rounded-[10px] border border-[var(--campus-border)] group-hover:scale-[1.01]"
                      />
                      <div className="relative z-20 -mt-12 mx-3.5 bg-white border border-[var(--campus-border)] p-4 rounded-[10px] surface-card group-hover:border-[var(--campus-primary)]">
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="type-card text-[19px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors">
                            {student.name}
                          </h2>
                          {cohort && <span className="text-[12px] font-semibold text-[var(--campus-primary)] tabular-nums whitespace-nowrap pt-1">{cohort}</span>}
                        </div>
                        <p className="text-[13.5px] font-medium text-[var(--campus-ink)] mt-0.5">{student.role}</p>
                        <p className="text-[13px] text-[var(--campus-body)]">{student.organization}</p>
                      </div>
                      <div className="pt-3.5 px-1 space-y-2.5 flex-1 flex flex-col justify-between">
                        <p className="text-[13.5px] leading-relaxed text-[var(--campus-body)]">{student.shortIntro}</p>
                        <div className="pt-2 border-t border-[var(--campus-border)] flex items-center justify-between text-[12.5px]">
                          <span className="font-medium text-[var(--campus-ink)] capitalize">{student.campus} · {student.status}</span>
                          <span className="inline-flex items-center gap-1 text-[var(--campus-primary)] font-semibold group-hover:translate-x-0.5 transition-transform">
                            View Profile
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
