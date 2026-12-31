import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { formatCohortLabel } from '../config/site';
import { PROJECTS_DATA, STUDENT_SHOWCASE } from '../data/campusData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MonographPortrait } from '../components/MonographPortrait';

export function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const student = STUDENT_SHOWCASE.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="section-space editorial-container space-y-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Students', to: '/students' }, { label: 'Not Found' }]} backTo="/students" backLabel="All Students" />
        <h1 className="type-page-title text-[var(--campus-ink)]">Student profile not found.</h1>
        <p className="text-[15.5px] text-[var(--campus-body)]">This profile may have moved or is unavailable without publication consent.</p>
        <Link to="/students" className="inline-flex items-center h-[46px] px-5 rounded-[8px] bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] text-[14px] font-semibold">
          Return to Directory
        </Link>
      </div>
    );
  }

  const cohort = formatCohortLabel(student.graduationYear);
  const linkedProjects = PROJECTS_DATA.filter((p) => student.linkedProjectIds?.includes(p.id));
  const related = STUDENT_SHOWCASE.filter((s) => s.id !== student.id && (s.campus === student.campus || s.school === student.school)).slice(0, 3);
  const hasExternalLinks = Boolean(student.links?.linkedin || student.links?.github || student.links?.portfolio);

  return (
    <div className="bg-white">
      {/* Portfolio Header */}
      <section className="section-space bg-[var(--campus-bg)] border-b border-[var(--campus-border)] campus-transition">
        <div className="editorial-container">
          <Breadcrumbs
            backTo="/students"
            backLabel="All Students"
            items={[{ label: 'Home', to: '/' }, { label: 'Students', to: '/students' }, { label: student.name }]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-4">
            <div className="lg:col-span-4">
              <MonographPortrait
                initials={student.initials}
                indexLabel={student.school}
                campus={student.campus}
                subtitle={cohort ?? student.school}
                className="rounded-[12px] border border-[var(--campus-border)] surface-card"
              />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <p className="text-[13px] font-semibold text-[var(--campus-primary)] capitalize">
                  {student.campus} · {student.school} · {cohort ?? ''} · {student.status}
                </p>
                <h1 className="type-page-title text-[var(--campus-ink)]">{student.name}</h1>
                <p className="text-[20px] font-medium text-[var(--campus-ink)]">
                  {student.role} <span className="text-[var(--campus-body)] font-normal">at {student.organization}</span>
                </p>
              </div>

              <p className="text-[16.5px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                {student.shortIntro}
              </p>

              <dl className="py-5 border-y border-[var(--campus-border)] grid grid-cols-1 sm:grid-cols-3 gap-6 text-[14px]">
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">School & Campus</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1 capitalize">
                    {student.school === 'SOT' ? 'School of Technology' : 'School of Management'} · {student.campus}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">Graduating Batch</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1 tabular-nums">{cohort}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">Current Track</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1">{student.status}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3.5">
                {student.links?.linkedin && (
                  <a
                    href={student.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-[48px] px-5 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] shadow-sm transition-colors"
                  >
                    LinkedIn
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {student.links?.github && (
                  <a
                    href={student.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-[48px] px-5 rounded-[8px] text-[14px] font-medium border border-[var(--campus-border)] bg-white text-[var(--campus-ink)] hover:border-[var(--campus-primary)]"
                  >
                    GitHub
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {student.links?.portfolio && (
                  <a
                    href={student.links.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-[48px] px-5 rounded-[8px] text-[14px] font-medium border border-[var(--campus-border)] bg-white text-[var(--campus-ink)] hover:border-[var(--campus-primary)]"
                  >
                    Portfolio
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <Link
                  to={`/campuses/${student.campus}`}
                  className="inline-flex items-center gap-2 h-[48px] px-5 rounded-[8px] text-[14px] font-semibold text-white capitalize shadow-sm"
                  style={{ backgroundColor: 'var(--campus-primary)' }}
                >
                  Explore {student.campus} Campus
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={`/academics/${student.school.toLowerCase()}`}
                  className="inline-flex items-center h-[48px] px-5 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px] font-medium text-[var(--campus-ink)] hover:border-[var(--campus-primary)]"
                >
                  View {student.school} Curriculum
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Portfolio Body */}
      <section className="section-space">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Story, Achievements, Internships, Projects */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h2 className="type-section text-[var(--campus-ink)]" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>
                Journey & Success Story
              </h2>
              <p className="text-[16px] font-medium text-[var(--campus-ink)]">{student.headlineAchievement}</p>
              <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)] max-w-2xl">{student.story}</p>
            </div>

            <div className="space-y-4">
              <h2 className="type-card text-2xl text-[var(--campus-ink)]">Key Achievements</h2>
              <ul className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)]">
                {student.achievements.map((item) => (
                  <li key={item} className="py-3.5 text-[15px] text-[var(--campus-ink)] leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <h2 className="type-card text-2xl text-[var(--campus-ink)]">Internships & Placement Experience</h2>
              <div className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)]">
                {student.experience.map((exp) => (
                  <div key={`${exp.role}-${exp.organization}`} className="py-5 space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="type-card text-[18px] text-[var(--campus-ink)]">{exp.role}</h3>
                      <span className="text-[13px] font-medium text-[var(--campus-primary)] tabular-nums">{exp.period}</span>
                    </div>
                    <div className="text-[14px] font-medium text-[var(--campus-body)]">{exp.organization}</div>
                    <p className="text-[14.5px] leading-relaxed text-[var(--campus-body)] pt-1">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {linkedProjects.length > 0 && (
              <div className="space-y-5">
                <div className="flex items-end justify-between gap-4 border-b border-[var(--campus-border)] pb-3">
                  <h2 className="type-card text-2xl text-[var(--campus-ink)]">Projects & Startups</h2>
                  <Link to="/showcase" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">
                    All Projects & Startups →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {linkedProjects.map((proj) => (
                    <Link
                      key={proj.id}
                      to={`/showcase/${proj.id}`}
                      className="p-5 border border-[var(--campus-border)] bg-white rounded-[10px] surface-card hover:border-[var(--campus-primary)] space-y-2 group"
                    >
                      <div className="text-[12px] font-medium text-[var(--campus-primary)]">{proj.type}</div>
                      <h3 className="type-card text-[19px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)]">{proj.title}</h3>
                      <p className="text-[14px] leading-relaxed text-[var(--campus-body)]">{proj.summary}</p>
                      <div className="text-[12.5px] text-[var(--campus-body)] pt-2">{proj.stack.join(' · ')}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Skills & Verified Links */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="p-6 bg-[var(--campus-bg-soft)] border border-[var(--campus-border)] rounded-[10px] surface-card space-y-4">
              <h2 className="type-card text-lg text-[var(--campus-ink)]">Technical & Domain Skills</h2>
              <ul className="divide-y divide-[var(--campus-border)] border-t border-[var(--campus-border)] text-[14.5px] font-medium text-[var(--campus-ink)]">
                {student.skills.map((skill) => (
                  <li key={skill} className="py-2.5">{skill}</li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-white border border-[var(--campus-border)] rounded-[10px] surface-card space-y-3 text-[13.5px] text-[var(--campus-body)]">
              <h2 className="type-card text-lg text-[var(--campus-ink)]">External Profiles & Consent</h2>
              {!hasExternalLinks ? (
                <p className="leading-relaxed">
                  External GitHub, LinkedIn, and personal portfolio links will appear here once verified student profiles are connected.
                </p>
              ) : null}
              <p className="text-[12.5px] pt-2 border-t border-[var(--campus-border)]">
                Published with student consent · Individual compensation figures are kept private.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Peers */}
      <section className="section-space bg-[var(--campus-bg-soft)] border-t border-[var(--campus-border)] campus-transition">
        <div className="editorial-container space-y-8">
          <div className="flex items-end justify-between gap-4 border-b border-[var(--campus-border)] pb-3">
            <h2 className="type-card text-2xl text-[var(--campus-ink)]">More Rockstar Students</h2>
            <Link to="/students" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">
              View All Students →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((peer, idx) => (
              <Link key={peer.id} to={`/students/${peer.id}`} className="group space-y-3">
                <MonographPortrait
                  initials={peer.initials}
                  indexLabel={`0${idx + 1}`}
                  campus={peer.campus}
                  subtitle={`${peer.school} · ${peer.cohort}`}
                  className="rounded-[10px] border border-[var(--campus-border)] surface-card"
                />
                <div>
                  <h3 className="type-card text-[19px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)]">{peer.name}</h3>
                  <p className="text-[13.5px] text-[var(--campus-body)]">{peer.role} · {peer.organization}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
