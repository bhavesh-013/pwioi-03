import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCohortLabel } from '../../config/site';
import { useCampus } from '../../context/CampusContext';
import { PRD_BASELINES, STUDENT_SHOWCASE } from '../../data/campusData';
import { CURRICULUM_DATA } from '../../data/curriculumData';
import { CAMPUS_MEDIA } from '../../data/media';
import { SchoolId, ShowcaseCategory, StudentShowcaseItem } from '../../types';
import { EditorialImage } from '../EditorialImage';
import { MonographPortrait } from '../MonographPortrait';

const SHOWCASE_TABS: Array<'All' | ShowcaseCategory> = ['All', 'Internships', 'Startups', 'Projects', 'Placements'];

export function HomeShowcaseSection({
  onOpenReport,
}: {
  onOpenReport: (records: StudentShowcaseItem[]) => void;
}) {
  const { activeCampus } = useCampus();
  const [category, setCategory] = useState<'All' | ShowcaseCategory>('All');
  const [offset, setOffset] = useState(0);

  const filtered = useMemo(() => {
    return STUDENT_SHOWCASE.filter((item) => {
      if (!item.hasConsent) return false;
      if (activeCampus !== 'all' && item.campus !== activeCampus) return false;
      if (category !== 'All' && item.category !== category) return false;
      return true;
    });
  }, [activeCampus, category]);

  const pageSize = 3;
  const maxOffset = Math.max(0, filtered.length - pageSize);
  const safeOffset = Math.min(offset, maxOffset);
  const visible = filtered.slice(safeOffset, safeOffset + pageSize);

  const handleCategoryChange = (next: 'All' | ShowcaseCategory) => {
    setCategory(next);
    setOffset(0);
  };

  return (
    <section
      aria-labelledby="showcase-heading"
      className="section-space campus-transition border-y border-[var(--campus-border)]"
      style={{ backgroundColor: 'var(--campus-bg)' }}
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-10 md:mb-12">
          <div className="lg:col-span-6 space-y-2.5">
            <p className="text-[13px] font-semibold text-[var(--campus-primary)]">
              Internships & Placements · Rockstar Students
            </p>
            <h2 id="showcase-heading" className="type-section text-[var(--campus-ink)]">
              Ideas into action. Students into leaders.
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col lg:items-end gap-3.5">
            <div
              role="tablist"
              aria-label="Filter showcase by category"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--campus-border)] pb-2 w-full lg:w-auto"
            >
              {SHOWCASE_TABS.map((tab) => {
                const active = category === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(tab)}
                    className={`relative pb-1 text-[14px] whitespace-nowrap cursor-pointer transition-colors ${
                      active
                        ? 'font-semibold text-[var(--campus-primary)]'
                        : 'font-medium text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
                    }`}
                  >
                    {tab}
                    {active && (
                      <span
                        className="absolute left-0 right-0 -bottom-[9px] h-[2px]"
                        style={{ backgroundColor: 'var(--campus-primary)' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="text-[13px] text-[var(--campus-body)] lg:text-right">
              Sample cohort profiles across {PRD_BASELINES.showcaseTotal} showcase entries (SOT {PRD_BASELINES.showcaseSOT} · SOM {PRD_BASELINES.showcaseSOM}).
            </p>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="py-12 px-6 bg-white rounded-[10px] border border-[var(--campus-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[15px] text-[var(--campus-body)]">
              No {category.toLowerCase()} sample entries in the selected campus filter yet.
            </p>
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              className="inline-flex items-center justify-center h-[44px] px-5 rounded-[8px] border border-[var(--campus-primary)] text-[var(--campus-primary)] text-sm font-semibold cursor-pointer"
            >
              Show All Categories
            </button>
          </div>
        ) : (
          <div className="flex overflow-x-auto lg:grid lg:grid-cols-3 gap-6 pb-4 lg:pb-0 no-scrollbar snap-x snap-mandatory">
            {visible.map((student, idx) => {
              const cohort = formatCohortLabel(student.graduationYear);
              return (
                <article
                  key={student.id}
                  className="snap-start shrink-0 w-[82vw] sm:w-[46vw] lg:w-auto group flex flex-col"
                >
                  <Link to={`/students/${student.id}`} className="relative block rounded-[10px]">
                    <MonographPortrait
                      initials={student.initials}
                      indexLabel={`0${safeOffset + idx + 1}`}
                      campus={student.campus}
                      subtitle={`${student.school} · ${cohort ?? ''}`}
                      className="rounded-[10px] border border-[var(--campus-border)] group-hover:scale-[1.01]"
                    />
                    <div className="relative z-20 -mt-14 mx-3.5 bg-white border border-[var(--campus-border)] p-4 sm:p-5 rounded-[10px] surface-card group-hover:border-[var(--campus-primary)]">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="type-card text-[19px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors">
                          {student.name}
                        </h3>
                        {cohort && (
                          <span className="text-[12px] font-semibold text-[var(--campus-primary)] whitespace-nowrap shrink-0 tabular-nums pt-0.5">
                            {cohort}
                          </span>
                        )}
                      </div>
                      <p className="text-[14px] font-medium text-[var(--campus-ink)] mt-1">
                        {student.role}
                      </p>
                      <p className="text-[13px] text-[var(--campus-body)] mt-0.5 truncate">
                        {student.organization}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-[var(--campus-border)] flex items-center justify-between text-[12px] text-[var(--campus-body)]">
                        <span className="capitalize">{student.campus} · {student.school}</span>
                        <span className="font-medium text-[var(--campus-primary)]">{student.status}</span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-[var(--campus-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/students"
              className="inline-flex items-center gap-2 h-[46px] px-5 rounded-[8px] text-[14px] font-semibold shadow-xs transition-all hover:brightness-95"
              style={{
                backgroundColor: 'var(--campus-accent)',
                color: 'var(--campus-accent-ink)',
              }}
            >
              Explore Rockstar Students
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/showcase"
              className="inline-flex items-center gap-2 h-[46px] px-5 rounded-[8px] text-[14px] font-semibold bg-white border border-[var(--campus-primary)] text-[var(--campus-primary)] hover:bg-[var(--campus-primary)] hover:text-white transition-colors"
            >
              Internships & Startups
            </Link>
            <button
              type="button"
              onClick={() => onOpenReport(filtered)}
              className="inline-flex items-center gap-2 h-[46px] px-5 rounded-[8px] text-[14px] font-medium border border-[var(--campus-border)] bg-white text-[var(--campus-ink)] hover:border-[var(--campus-primary)] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Reports Sheet
            </button>
          </div>

          {filtered.length > pageSize && (
            <div className="flex items-center gap-3">
              <span className="text-[13px] text-[var(--campus-body)] tabular-nums mr-1">
                {safeOffset + 1}–{Math.min(safeOffset + pageSize, filtered.length)} of {filtered.length}
              </span>
              <button
                type="button"
                onClick={() => setOffset(Math.max(0, safeOffset - 1))}
                disabled={safeOffset === 0}
                aria-label="Previous showcase profiles"
                className="w-11 h-11 inline-flex items-center justify-center rounded-[8px] border border-[var(--campus-border)] bg-white text-[var(--campus-ink)] disabled:opacity-35 hover:border-[var(--campus-primary)] cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOffset(Math.min(maxOffset, safeOffset + 1))}
                disabled={safeOffset >= maxOffset}
                aria-label="Next showcase profiles"
                className="w-11 h-11 inline-flex items-center justify-center rounded-[8px] border border-[var(--campus-border)] bg-white text-[var(--campus-ink)] disabled:opacity-35 hover:border-[var(--campus-primary)] cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function HomeAcademicSection() {
  const [school, setSchool] = useState<SchoolId>('SOT');
  const [expandedYear, setExpandedYear] = useState<number>(1);

  const years = [1, 2, 3, 4] as const;

  const yearSummary = (yr: 1 | 2 | 3 | 4) => {
    const semesters = CURRICULUM_DATA[school].filter((s) => s.year === yr);
    const firstMod = semesters.flatMap((s) => s.modules)[0];
    return {
      semesters,
      isReview: semesters.every((s) => s.status === 'in_review'),
      firstMod,
    };
  };

  return (
    <section
      aria-labelledby="academics-heading"
      className="section-space bg-[var(--campus-bg-soft)] border-t border-[var(--campus-border)] campus-transition"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 relative pb-10 sm:pb-14">
            <EditorialImage
              src={CAMPUS_MEDIA.academicWorkshop}
              alt="Studio workshop photograph showing students working on code, electronics, and system sketches."
              className="aspect-[4/3] w-full rounded-[12px] shadow-sm"
              imgClassName="hover:scale-[1.03]"
            />
            <div className="sm:absolute sm:bottom-0 sm:right-0 sm:w-[70%] mt-4 sm:mt-0 bg-white border border-[var(--campus-border)] p-5 sm:p-6 rounded-[10px] surface-card">
              <div className="flex items-center justify-between text-[12px] font-semibold text-[var(--campus-primary)]">
                <span>Curriculum Transparency</span>
                <span className="tabular-nums">Y1–Y4 · S1–S8</span>
              </div>
              <h3 className="type-card text-[17px] text-[var(--campus-ink)] mt-2">
                Every semester pairs what is taught with why it matters and concrete project outcomes.
              </h3>
              <p className="text-[12.5px] text-[var(--campus-body)] mt-2">
                {PRD_BASELINES.sotStudents} SOT & {PRD_BASELINES.somStudents} SOM students
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 space-y-6">
            <div className="space-y-2.5">
              <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Academics</p>
              <h2 id="academics-heading" className="type-section text-[var(--campus-ink)]">
                Learning that goes beyond theory.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)]">
                Built across two focused schools — School of Technology and School of Management — with transparent year-wise and semester-wise learning milestones.
              </p>
            </div>

            <div className="flex items-center gap-6 border-b border-[var(--campus-border)]">
              {(['SOT', 'SOM'] as const).map((id) => {
                const active = school === id;
                const label = id === 'SOT' ? 'School of Technology' : 'School of Management';
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setSchool(id);
                      setExpandedYear(1);
                    }}
                    className={`relative pb-3 text-[14px] whitespace-nowrap cursor-pointer transition-colors ${
                      active
                        ? 'font-semibold text-[var(--campus-primary)]'
                        : 'font-medium text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
                    }`}
                  >
                    {label}
                    {active && (
                      <span
                        className="absolute left-0 right-0 bottom-0 h-[2px]"
                        style={{ backgroundColor: 'var(--campus-primary)' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="bg-white rounded-[10px] border border-[var(--campus-border)] divide-y divide-[var(--campus-border)] px-5 surface-card">
              {years.map((yr) => {
                const info = yearSummary(yr);
                const open = expandedYear === yr;
                return (
                  <div key={yr}>
                    <button
                      type="button"
                      onClick={() => setExpandedYear(open ? 0 : yr)}
                      aria-expanded={open}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-display text-[13px] font-semibold text-[var(--campus-primary)] tabular-nums shrink-0">
                          Year {yr}
                        </span>
                        <span className="type-card text-[16.5px] text-[var(--campus-ink)] truncate group-hover:text-[var(--campus-primary)] transition-colors">
                          {info.isReview ? 'Industry Residency & Capstone' : info.semesters[0].theme}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--campus-body)] shrink-0 transition-transform duration-200 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="pb-4 pl-0 sm:pl-14 space-y-2 text-[14px] leading-relaxed text-[var(--campus-body)]">
                        {info.isReview ? (
                          <p>
                            Semesters {info.semesters[0].semester}–{info.semesters[1].semester} are currently marked{' '}
                            <strong className="font-medium text-[var(--campus-ink)]">Curriculum in review</strong> pending final board sign-off.
                          </p>
                        ) : (
                          <>
                            <p>{info.semesters[0].summary}</p>
                            {info.firstMod && (
                              <p className="text-[13px]">
                                <strong className="font-medium text-[var(--campus-ink)]">Featured course:</strong>{' '}
                                <Link
                                  to={`/academics/${school.toLowerCase()}/${info.firstMod.code.toLowerCase()}`}
                                  className="font-semibold text-[var(--campus-primary)] hover:underline"
                                >
                                  {info.firstMod.code} · {info.firstMod.title}
                                </Link>{' '}
                                — {info.firstMod.outcomes}
                              </p>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to={`/academics/${school.toLowerCase()}`}
                className="inline-flex items-center gap-2 h-[46px] px-5 rounded-[8px] text-[14px] font-semibold shadow-xs transition-all hover:brightness-95"
                style={{
                  backgroundColor: 'var(--campus-accent)',
                  color: 'var(--campus-accent-ink)',
                }}
              >
                Explore {school} Curriculum
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/academics"
                className="inline-flex items-center gap-2 h-[46px] px-5 rounded-[8px] text-[14px] font-medium bg-white border border-[var(--campus-border)] text-[var(--campus-ink)] hover:border-[var(--campus-primary)] transition-colors"
              >
                Compare Schools
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
