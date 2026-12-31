import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { MENTORS_DATA } from '../data/campusData';
import { CURRICULUM_DATA } from '../data/curriculumData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MonographPortrait } from '../components/MonographPortrait';

export function FacultyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const mentor = MENTORS_DATA.find((m) => m.id === id);

  if (!mentor) {
    return (
      <div className="section-space editorial-container space-y-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Faculty', to: '/faculty' }, { label: 'Not Found' }]} backTo="/faculty" backLabel="All Mentors" />
        <h1 className="type-page-title text-[var(--campus-ink)]">Faculty profile not found.</h1>
        <Link to="/faculty" className="inline-flex items-center h-[46px] px-5 rounded-[8px] bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] text-[14px] font-semibold">
          Return to Faculty Directory
        </Link>
      </div>
    );
  }

  // Dynamically derive associated courses across SOT and SOM curricula
  const associatedCourses = (['SOT', 'SOM'] as const).flatMap((sc) =>
    CURRICULUM_DATA[sc].flatMap((sem) =>
      sem.modules
        .filter((mod) => mod.mentorIds.includes(mentor.id))
        .map((mod) => ({ school: sc, semester: sem.semester, year: sem.year, mod }))
    )
  );

  const schoolRoute = mentor.school === 'SOM' ? '/academics/som' : '/academics/sot';
  const related = MENTORS_DATA.filter((m) => m.id !== mentor.id && m.school === mentor.school).slice(0, 3);

  return (
    <div className="bg-white">
      <section className="section-space bg-[var(--campus-bg)] border-b border-[var(--campus-border)] campus-transition">
        <div className="editorial-container">
          <Breadcrumbs
            backTo="/faculty"
            backLabel="All Mentors"
            items={[{ label: 'Home', to: '/' }, { label: 'Faculty', to: '/faculty' }, { label: mentor.name }]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-4">
            <div className="lg:col-span-4">
              <MonographPortrait
                initials={mentor.initials}
                indexLabel={mentor.school}
                campus={mentor.campuses[0]}
                subtitle="Faculty Profile"
                className="rounded-[12px] border border-[var(--campus-border)] surface-card"
              />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2.5">
                <p className="text-[13px] font-semibold text-[var(--campus-primary)]">{mentor.school}</p>
                <h1 className="type-page-title text-[var(--campus-ink)]">{mentor.name}</h1>
                <p className="text-[19px] font-medium text-[var(--campus-ink)]">{mentor.designation}</p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-[var(--campus-border)] text-[14.5px]">
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">Industry Background</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1">{mentor.companyHistory}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">Qualification</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1">{mentor.qualification}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">Expertise & Cohorts</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1">{mentor.mentoredSubjects} · {mentor.yearsLabel}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">Campuses</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1 capitalize">{mentor.campuses.join(', ')}</dd>
                </div>
              </dl>

              <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)] max-w-2xl">{mentor.bio}</p>

              <div className="flex flex-wrap gap-3.5 items-center">
                {mentor.linkedinUrl ? (
                  <a
                    href={mentor.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-[48px] px-6 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] shadow-sm transition-colors"
                  >
                    LinkedIn Profile
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : null}
                <Link
                  to={schoolRoute}
                  className="inline-flex items-center gap-2 h-[48px] px-6 rounded-[8px] text-[14px] font-semibold text-white shadow-sm"
                  style={{ backgroundColor: 'var(--campus-primary)' }}
                >
                  Explore {mentor.school === 'SOM' ? 'SOM' : 'SOT'} Curriculum
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              {!mentor.linkedinUrl && (
                <p className="text-[12.5px] text-[var(--campus-body)]">
                  Verified LinkedIn link pending faculty directory sync.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Associated Courses & Related Faculty */}
      <section className="section-space">
        <div className="editorial-container space-y-12">
          {associatedCourses.length > 0 && (
            <div className="space-y-5">
              <div className="flex items-end justify-between gap-4 border-b border-[var(--campus-border)] pb-3">
                <h2 className="type-card text-2xl text-[var(--campus-ink)]">Courses Mentored</h2>
                <Link to={schoolRoute} className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">
                  Full Syllabus →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {associatedCourses.map((entry) => (
                  <Link
                    key={entry.mod.code}
                    to={`/academics/${entry.school.toLowerCase()}/${entry.mod.code.toLowerCase()}`}
                    className="p-5 border border-[var(--campus-border)] bg-white rounded-[10px] surface-card hover:border-[var(--campus-primary)] space-y-1.5 group"
                  >
                    <div className="text-[12px] font-medium text-[var(--campus-primary)] tabular-nums">
                      {entry.mod.code} · {entry.school} · Year {entry.year}, Semester {entry.semester}
                    </div>
                    <h3 className="type-card text-[19px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)]">
                      {entry.mod.title}
                    </h3>
                    <p className="text-[13.5px] text-[var(--campus-body)]">{entry.mod.outcomes}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-5">
            <h2 className="type-card text-2xl text-[var(--campus-ink)]">Related Mentors</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {related.map((m) => (
                <Link key={m.id} to={`/faculty/${m.id}`} className="p-5 border border-[var(--campus-border)] bg-white rounded-[10px] surface-card hover:border-[var(--campus-primary)] space-y-1.5">
                  <div className="text-[12px] text-[var(--campus-primary)]">{m.school}</div>
                  <h3 className="type-card text-[19px] text-[var(--campus-ink)]">{m.name}</h3>
                  <p className="text-[13.5px] text-[var(--campus-body)]">{m.designation}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
