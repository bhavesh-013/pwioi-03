import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import { PRD_BASELINES, PROJECTS_DATA, STUDENT_SHOWCASE } from '../data/campusData';
import { CohortCode, SchoolId } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';

type StoryTypeFilter = 'All' | 'Startup' | 'Internal Project' | 'External Project' | 'Internship';

export function ShowcaseDirectoryPage() {
  const { activeCampus, setActiveCampus } = useCampus();
  const [typeFilter, setTypeFilter] = useState<StoryTypeFilter>('All');
  const [school, setSchool] = useState<'ALL' | SchoolId>('ALL');
  const [batch, setBatch] = useState<'ALL' | CohortCode>('ALL');
  const [query, setQuery] = useState('');

  // Unify projects/startups and active internship stories into a clean story feed
  const stories = useMemo(() => {
    const projectStories = PROJECTS_DATA.map((p) => ({
      id: p.id,
      kind: p.type as StoryTypeFilter,
      title: p.title,
      campus: p.campus,
      school: p.school,
      cohort: p.cohort,
      summary: p.summary,
      meta: p.buildersLabel,
      tags: p.stack,
    }));
    const internshipStories = STUDENT_SHOWCASE.filter((s) => s.category === 'Internships').map((s) => ({
      id: s.id,
      kind: 'Internship' as StoryTypeFilter,
      title: `${s.role} — ${s.organization}`,
      campus: s.campus,
      school: s.school,
      cohort: s.cohort,
      summary: s.headlineAchievement,
      meta: `${s.name} · ${s.school}`,
      tags: s.skills,
    }));
    return [...projectStories, ...internshipStories];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories.filter((item) => {
      if (activeCampus !== 'all' && item.campus !== activeCampus) return false;
      if (typeFilter !== 'All' && item.kind !== typeFilter) return false;
      if (school !== 'ALL' && item.school !== school) return false;
      if (batch !== 'ALL' && item.cohort !== batch) return false;
      if (q && !`${item.title} ${item.summary} ${item.meta} ${item.tags.join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [stories, activeCampus, typeFilter, school, batch, query]);

  const resetFilters = () => {
    setTypeFilter('All');
    setSchool('ALL');
    setBatch('ALL');
    setQuery('');
    setActiveCampus('all');
  };

  return (
    <div className="bg-white">
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Showcase' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-[13px] font-medium text-[var(--campus-primary)]">
                Internships, Startups & Projects
              </p>
              <h1 className="type-page-title text-[var(--campus-ink)]">
                Work built in the open.
              </h1>
              <p className="text-[16px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                Explore {PRD_BASELINES.projectsAndStartups} student projects and startups alongside active internship stories across Bengaluru, Noida, Pune, and Lucknow.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right text-[14px] text-[var(--campus-body)] tabular-nums">
              <span className="font-display text-3xl font-extrabold text-[var(--campus-ink)] block">{filtered.length}</span>
              stories matching filters
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-6 border-b border-[var(--campus-border)]">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-[var(--campus-body)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search startups, internships, or technologies…"
                aria-label="Search showcase stories"
                className="w-full h-[46px] pl-10 pr-4 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px]"
              />
            </div>
            <div className="md:col-span-3">
              <select
                aria-label="Filter by story type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as StoryTypeFilter)}
                className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px]"
              >
                <option value="All">All Categories</option>
                <option value="Startup">Startups</option>
                <option value="Internship">Internships</option>
                <option value="Internal Project">Internal Projects</option>
                <option value="External Project">External Projects</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <select
                aria-label="Filter by school"
                value={school}
                onChange={(e) => setSchool(e.target.value as 'ALL' | SchoolId)}
                className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px]"
              >
                <option value="ALL">All Schools</option>
                <option value="SOT">SOT</option>
                <option value="SOM">SOM</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <select
                aria-label="Filter by batch"
                value={batch}
                onChange={(e) => setBatch(e.target.value as 'ALL' | CohortCode)}
                className="w-full h-[46px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px]"
              >
                <option value="ALL">All Batches</option>
                <option value="Class of '27">Class of '27</option>
                <option value="Class of '28">Class of '28</option>
                <option value="Class of '29">Class of '29</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <h2 className="type-card text-2xl text-[var(--campus-ink)]">No stories match these filters.</h2>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 h-[46px] px-5 rounded-[8px] bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] text-[14px] font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[var(--campus-border)] border-b border-[var(--campus-border)]">
              {filtered.map((story, idx) => (
                <article key={story.id} className="py-7 group">
                  <Link to={`/showcase/${story.id}`} className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                    <div className="md:col-span-1 text-[13px] font-semibold text-[var(--campus-primary)] tabular-nums pt-1">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="md:col-span-4 space-y-1">
                      <div className="text-[12px] font-medium text-[var(--campus-primary)] capitalize">
                        {story.kind} · {story.campus} · {story.cohort}
                      </div>
                      <h2 className="type-card text-[22px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors">
                        {story.title}
                      </h2>
                    </div>
                    <div className="md:col-span-5 space-y-2">
                      <p className="text-[14.5px] leading-relaxed text-[var(--campus-body)]">{story.summary}</p>
                      <p className="text-[12.5px] text-[var(--campus-body)]">{story.tags.join(' · ')}</p>
                    </div>
                    <div className="md:col-span-2 md:text-right flex md:flex-col items-center md:items-end justify-between gap-2 text-[13px]">
                      <span className="font-medium text-[var(--campus-ink)]">{story.meta}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--campus-primary)]">
                        Read Story
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
