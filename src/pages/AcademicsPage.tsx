import { useEffect, useState } from 'react';
import { ChevronDown, ExternalLink, Printer } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CURRICULUM_DATA } from '../data/curriculumData';
import { MENTORS_DATA } from '../data/campusData';
import { SchoolId } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function AcademicsPage() {
  const { school: schoolParam } = useParams<{ school?: string }>();

  // PRD rule: completely remove /academics/soh
  if (schoolParam && schoolParam.toLowerCase() === 'soh') {
    return <Navigate to="/academics" replace />;
  }

  const routeSchool: SchoolId | null =
    schoolParam?.toLowerCase() === 'sot'
      ? 'SOT'
      : schoolParam?.toLowerCase() === 'som'
      ? 'SOM'
      : null;

  const [school, setSchool] = useState<SchoolId>(routeSchool ?? 'SOT');
  const [selectedYear, setSelectedYear] = useState<1 | 2 | 3 | 4>(1);
  const [openSemester, setOpenSemester] = useState<number>(1);

  useEffect(() => {
    if (routeSchool) {
      setSchool(routeSchool);
      setSelectedYear(1);
      setOpenSemester(1);
    }
  }, [routeSchool]);

  const semesters = CURRICULUM_DATA[school].filter((s) => s.year === selectedYear);

  const handleYearChange = (yr: 1 | 2 | 3 | 4) => {
    setSelectedYear(yr);
    const firstSem = CURRICULUM_DATA[school].find((s) => s.year === yr);
    if (firstSem) setOpenSemester(firstSem.semester);
  };

  return (
    <div className="bg-white">
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs
            items={
              routeSchool
                ? [
                    { label: 'Home', to: '/' },
                    { label: 'Academics', to: '/academics' },
                    { label: routeSchool === 'SOT' ? 'School of Technology' : 'School of Management' },
                  ]
                : [{ label: 'Home', to: '/' }, { label: 'Academics' }]
            }
            backTo={routeSchool ? '/academics' : undefined}
            backLabel={routeSchool ? 'Schools Overview' : undefined}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-[13px] font-semibold text-[var(--campus-primary)]">
                {routeSchool
                  ? `${routeSchool === 'SOT' ? 'School of Technology' : 'School of Management'} · Years 1–4`
                  : 'Academics & Curriculum · SOT & SOM'}
              </p>
              <h1 className="type-page-title text-[var(--campus-ink)]">
                What students learn,
                <br />
                why it matters, what they build.
              </h1>
              <p className="text-[16px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                Full semester-by-semester breakdown linked directly to faculty mentors and concrete outcomes.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 h-[48px] px-5 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px] font-semibold text-[var(--campus-ink)] hover:border-[var(--campus-primary)] shadow-sm cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print Syllabus View
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-b border-[var(--campus-border)] pt-2">
            {(['SOT', 'SOM'] as const).map((id) => {
              const active = school === id;
              const label = id === 'SOT' ? 'School of Technology (SOT)' : 'School of Management (SOM)';
              return (
                <Link
                  key={id}
                  to={`/academics/${id.toLowerCase()}`}
                  onClick={() => {
                    setSchool(id);
                    setSelectedYear(1);
                    setOpenSemester(1);
                  }}
                  className={`relative pb-3 text-[15px] whitespace-nowrap transition-colors ${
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
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <aside className="lg:col-span-3 space-y-2">
            <p className="text-[12px] font-medium text-[var(--campus-body)] pb-2 border-b border-[var(--campus-border)]">
              Academic Year
            </p>
            <div className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pt-2">
              {([1, 2, 3, 4] as const).map((yr) => {
                const active = selectedYear === yr;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => handleYearChange(yr)}
                    className={`shrink-0 lg:w-full text-left px-4 py-3.5 rounded-[8px] border transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--campus-primary)] bg-[var(--campus-bg)] text-[var(--campus-ink)] shadow-sm'
                        : 'border-[var(--campus-border)] bg-white text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
                    }`}
                  >
                    <div className="type-card text-[16px]">Year {yr}</div>
                    <div className="text-[12.5px] opacity-80 tabular-nums">Semesters {yr * 2 - 1}–{yr * 2}</div>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="lg:col-span-9 space-y-6">
            {semesters.map((sem) => {
              const isOpen = openSemester === sem.semester;
              return (
                <div key={sem.semester} className="border-t border-b border-[var(--campus-border)] py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenSemester(isOpen ? 0 : sem.semester)}
                    className="w-full flex items-start justify-between gap-6 text-left cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium">
                        <span className="text-[var(--campus-primary)] tabular-nums">Semester {sem.semester}</span>
                        {sem.status === 'in_review' && (
                          <span className="text-[#8A5A12]">Curriculum in review</span>
                        )}
                      </div>
                      <h2 className="type-section text-[var(--campus-ink)]" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>
                        {sem.theme}
                      </h2>
                      <p className="text-[15px] text-[var(--campus-body)] max-w-2xl">{sem.summary}</p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[var(--campus-body)] shrink-0 mt-2 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-8 space-y-8">
                      {sem.status === 'in_review' ? (
                        <div className="p-6 bg-[var(--campus-bg-soft)] border border-[var(--campus-border)] rounded-[10px] text-[14.5px] text-[var(--campus-body)] leading-relaxed">
                          <strong className="font-semibold text-[var(--campus-ink)] block mb-1">
                            Curriculum in review
                          </strong>
                          Semester {sem.semester} elective allocations, residency rubrics, and industry mentor pairings are currently undergoing academic board review.
                        </div>
                      ) : (
                        sem.modules.map((mod) => {
                          const linkedMentors = MENTORS_DATA.filter((m) => mod.mentorIds.includes(m.id));
                          const courseHref = `/academics/${school.toLowerCase()}/${mod.code.toLowerCase()}`;
                          return (
                            <article key={mod.code} className="pt-6 border-t border-[var(--campus-border)] space-y-5">
                              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                                <div>
                                  <span className="text-[12px] font-semibold text-[var(--campus-primary)] tabular-nums">
                                    {mod.code} · {mod.credits} Credits
                                  </span>
                                  <Link to={courseHref} className="block group">
                                    <h3 className="type-card text-[21px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors mt-0.5">
                                      {mod.title}
                                    </h3>
                                  </Link>
                                </div>
                                <div className="flex items-center gap-4 text-[12.5px]">
                                  <span className="text-[var(--campus-body)]">Tools: {mod.tools.join(' · ')}</span>
                                  <Link to={courseHref} className="font-semibold text-[var(--campus-primary)] hover:underline whitespace-nowrap">
                                    View Course →
                                  </Link>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-1.5">
                                  <h4 className="text-[12.5px] font-semibold text-[var(--campus-primary)]">1. What You Learn</h4>
                                  <p className="text-[14px] leading-relaxed text-[var(--campus-body)]">{mod.what}</p>
                                </div>
                                <div className="space-y-1.5">
                                  <h4 className="text-[12.5px] font-semibold text-[var(--campus-primary)]">2. Why It Matters</h4>
                                  <p className="text-[14px] leading-relaxed text-[var(--campus-body)]">{mod.why}</p>
                                </div>
                                <div className="space-y-1.5">
                                  <h4 className="text-[12.5px] font-semibold text-[var(--campus-primary)]">3. Concrete Outcomes</h4>
                                  <p className="text-[14px] leading-relaxed text-[var(--campus-body)]">{mod.outcomes}</p>
                                </div>
                              </div>

                              {linkedMentors.length > 0 && (
                                <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
                                  <span className="text-[var(--campus-body)] font-medium">Mentors:</span>
                                  {linkedMentors.map((mentor) => (
                                    <span key={mentor.id} className="inline-flex items-center gap-1.5">
                                      <Link
                                        to={`/faculty/${mentor.id}`}
                                        className="font-medium text-[var(--campus-ink)] hover:text-[var(--campus-primary)] hover:underline"
                                      >
                                        {mentor.name}
                                      </Link>
                                      {mentor.linkedinUrl && (
                                        <a
                                          href={mentor.linkedinUrl}
                                          target="_blank"
                                          rel="noreferrer"
                                          aria-label={`View LinkedIn profile of ${mentor.name}`}
                                          className="text-[var(--campus-primary)]"
                                        >
                                          <ExternalLink className="w-3 h-3" />
                                        </a>
                                      )}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </article>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
