import { ArrowLeft, ArrowRight, ExternalLink, Printer } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CURRICULUM_DATA } from '../data/curriculumData';
import { MENTORS_DATA } from '../data/campusData';
import { SchoolId } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MonographPortrait } from '../components/MonographPortrait';

export function CourseDetailPage() {
  const { school: schoolParam, code: codeParam } = useParams<{ school?: string; code?: string }>();

  if (schoolParam?.toLowerCase() === 'soh') {
    return <Navigate to="/academics" replace />;
  }

  const school: SchoolId | null =
    schoolParam?.toLowerCase() === 'sot'
      ? 'SOT'
      : schoolParam?.toLowerCase() === 'som'
      ? 'SOM'
      : null;

  const normalizedCode = codeParam?.toUpperCase() ?? '';
  const allModulesInSchool = school
    ? CURRICULUM_DATA[school].flatMap((sem) =>
        sem.modules.map((mod) => ({ sem, mod }))
      )
    : [];

  const currentIdx = allModulesInSchool.findIndex(
    (entry) => entry.mod.code.toUpperCase() === normalizedCode
  );
  const current = currentIdx >= 0 ? allModulesInSchool[currentIdx] : null;

  if (!school || !current) {
    return (
      <div className="section-space editorial-container space-y-5">
        <Breadcrumbs
          backTo="/academics"
          backLabel="All Academics"
          items={[
            { label: 'Home', to: '/' },
            { label: 'Academics', to: '/academics' },
            { label: 'Course Not Found' },
          ]}
        />
        <h1 className="type-page-title text-[var(--campus-ink)]">Course syllabus not found.</h1>
        <p className="text-[15.5px] text-[var(--campus-body)] max-w-xl">
          This course code may belong to a semester still in academic board review or another school track.
        </p>
        <Link
          to="/academics"
          className="inline-flex items-center h-[48px] px-6 rounded-[8px] bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] text-[14px] font-semibold"
        >
          Browse Year-Wise Curriculum
        </Link>
      </div>
    );
  }

  const { sem, mod } = current;
  const schoolName = school === 'SOT' ? 'School of Technology' : 'School of Management';
  const schoolPath = `/academics/${school.toLowerCase()}`;
  const linkedMentors = MENTORS_DATA.filter((m) => mod.mentorIds.includes(m.id));
  const prevCourse = currentIdx > 0 ? allModulesInSchool[currentIdx - 1] : null;
  const nextCourse =
    currentIdx < allModulesInSchool.length - 1 ? allModulesInSchool[currentIdx + 1] : null;

  return (
    <div className="bg-white">
      {/* Header Band */}
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs
            backTo={schoolPath}
            backLabel={`${school} Curriculum`}
            items={[
              { label: 'Home', to: '/' },
              { label: 'Academics', to: '/academics' },
              { label: schoolName, to: schoolPath },
              { label: mod.code },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="text-[13px] font-semibold text-[var(--campus-primary)] tabular-nums">
                {mod.code} · {schoolName} · Year {sem.year}, Semester {sem.semester}
              </div>
              <h1 className="type-page-title text-[var(--campus-ink)]">{mod.title}</h1>
              <p className="text-[16px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                Part of the <strong className="font-semibold text-[var(--campus-ink)]">{sem.theme}</strong> semester sequence — designed to pair conceptual rigor with measurable applied outcomes.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 h-[48px] px-5 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px] font-semibold text-[var(--campus-ink)] hover:border-[var(--campus-primary)] shadow-sm cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print Course Sheet
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[var(--campus-border)] text-[14px] tabular-nums">
            <div>
              <div className="text-[12px] text-[var(--campus-body)]">Course Code</div>
              <div className="font-semibold text-[var(--campus-ink)] mt-0.5">{mod.code}</div>
            </div>
            <div>
              <div className="text-[12px] text-[var(--campus-body)]">Credits</div>
              <div className="font-semibold text-[var(--campus-ink)] mt-0.5">{mod.credits} Credits</div>
            </div>
            <div>
              <div className="text-[12px] text-[var(--campus-body)]">Studio Contact Hours</div>
              <div className="font-semibold text-[var(--campus-ink)] mt-0.5">{mod.hoursPerWeek} hrs / week</div>
            </div>
            <div>
              <div className="text-[12px] text-[var(--campus-body)]">Evaluation</div>
              <div className="font-semibold text-[var(--campus-ink)] mt-0.5">{mod.assessmentFormat}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-space">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 8 Columns: Core Curriculum Breakdown */}
          <div className="lg:col-span-8 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-10 border-b border-[var(--campus-border)]">
              <div className="space-y-2">
                <h2 className="text-[13px] font-semibold text-[var(--campus-primary)]">1. What Students Learn</h2>
                <p className="text-[15px] leading-relaxed text-[var(--campus-body)]">{mod.what}</p>
              </div>
              <div className="space-y-2">
                <h2 className="text-[13px] font-semibold text-[var(--campus-primary)]">2. Why It Matters</h2>
                <p className="text-[15px] leading-relaxed text-[var(--campus-body)]">{mod.why}</p>
              </div>
              <div className="space-y-2">
                <h2 className="text-[13px] font-semibold text-[var(--campus-primary)]">3. Practical Outcomes</h2>
                <p className="text-[15px] leading-relaxed text-[var(--campus-body)]">{mod.outcomes}</p>
              </div>
            </div>

            <div className="space-y-5">
              <h2 className="type-section text-[var(--campus-ink)]" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>
                Unit-by-Unit Topic Breakdown
              </h2>
              <ol className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)]">
                {mod.syllabusTopics.map((topic, idx) => (
                  <li key={topic} className="py-4 flex items-baseline gap-5">
                    <span className="font-display text-[14px] font-bold text-[var(--campus-primary)] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[15.5px] leading-relaxed text-[var(--campus-ink)]">{topic}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Associated Faculty & Mentors */}
            {linkedMentors.length > 0 && (
              <div className="space-y-6 pt-2">
                <div className="flex items-end justify-between gap-4 border-b border-[var(--campus-border)] pb-3">
                  <h2 className="type-card text-2xl text-[var(--campus-ink)]">Faculty & Mentors Teaching This Course</h2>
                  <Link to="/faculty" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">
                    All Mentors →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {linkedMentors.map((mentor, idx) => (
                    <article key={mentor.id} className="border border-[var(--campus-border)] bg-white rounded-[10px] surface-card p-5 flex gap-4 items-start group hover:border-[var(--campus-primary)]">
                      <Link to={`/faculty/${mentor.id}`} className="w-20 shrink-0">
                        <MonographPortrait
                          initials={mentor.initials}
                          indexLabel={`M-${idx + 1}`}
                          campus={mentor.campuses[0]}
                          className="rounded-[8px] border border-[var(--campus-border)]"
                        />
                      </Link>
                      <div className="min-w-0 flex-1 space-y-1">
                        <Link to={`/faculty/${mentor.id}`}>
                          <h3 className="type-card text-[18px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)]">
                            {mentor.name}
                          </h3>
                        </Link>
                        <p className="text-[13.5px] text-[var(--campus-ink)]">{mentor.designation}</p>
                        <p className="text-[12.5px] text-[var(--campus-body)]">{mentor.qualification}</p>
                        <div className="pt-1 flex items-center gap-4 text-[12.5px]">
                          <Link to={`/faculty/${mentor.id}`} className="font-semibold text-[var(--campus-primary)] hover:underline">
                            Faculty Profile →
                          </Link>
                          {mentor.linkedinUrl && (
                            <a
                              href={mentor.linkedinUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[var(--campus-body)] hover:text-[var(--campus-primary)]"
                            >
                              LinkedIn <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 4 Columns: Tools, Context & Course Navigation */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="p-6 bg-[var(--campus-bg-soft)] border border-[var(--campus-border)] rounded-[10px] surface-card space-y-5">
              <div>
                <h2 className="type-card text-lg text-[var(--campus-ink)]">Tools & Technologies</h2>
                <p className="text-[13.5px] text-[var(--campus-body)] mt-1">
                  Core stack practiced throughout studio labs and evaluations:
                </p>
              </div>
              <ul className="divide-y divide-[var(--campus-border)] border-t border-[var(--campus-border)] text-[14.5px] font-medium text-[var(--campus-ink)]">
                {mod.tools.map((tool) => (
                  <li key={tool} className="py-2.5">{tool}</li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-white border border-[var(--campus-border)] rounded-[10px] surface-card space-y-4">
              <div className="text-[12.5px] font-medium text-[var(--campus-primary)]">
                Semester {sem.semester} Context
              </div>
              <h3 className="type-card text-xl text-[var(--campus-ink)]">{sem.theme}</h3>
              <p className="text-[14px] leading-relaxed text-[var(--campus-body)]">{sem.summary}</p>
              <Link
                to={schoolPath}
                className="inline-flex items-center justify-center w-full h-[46px] px-5 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] shadow-sm transition-colors"
              >
                All {school} Semesters
              </Link>
            </div>
          </aside>
        </div>

        {/* Previous / Next Course Footer Navigation */}
        <div className="editorial-container mt-14 pt-8 border-t border-[var(--campus-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {prevCourse ? (
            <Link
              to={`/academics/${school.toLowerCase()}/${prevCourse.mod.code.toLowerCase()}`}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--campus-ink)] hover:text-[var(--campus-primary)]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                <span className="text-[var(--campus-body)] mr-1.5">{prevCourse.mod.code}</span>
                {prevCourse.mod.title}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {nextCourse && (
            <Link
              to={`/academics/${school.toLowerCase()}/${nextCourse.mod.code.toLowerCase()}`}
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--campus-primary)] hover:underline sm:ml-auto"
            >
              <span>
                <span className="mr-1.5">{nextCourse.mod.code}</span>
                {nextCourse.mod.title}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
