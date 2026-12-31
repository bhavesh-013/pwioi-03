import { Link, useParams } from 'react-router-dom';
import { PROJECTS_DATA, STUDENT_SHOWCASE } from '../data/campusData';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function ShowcaseStoryPage() {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS_DATA.find((p) => p.id === id);
  const internship = !project ? STUDENT_SHOWCASE.find((s) => s.id === id) : undefined;

  if (!project && !internship) {
    return (
      <div className="section-space editorial-container space-y-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Showcase', to: '/showcase' }, { label: 'Not Found' }]} backTo="/showcase" backLabel="All Showcase Stories" />
        <h1 className="type-page-title text-[var(--campus-ink)]">Story not found.</h1>
        <Link to="/showcase" className="inline-flex items-center h-[46px] px-5 rounded-[8px] bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] text-[14px] font-semibold">
          Return to Showcase
        </Link>
      </div>
    );
  }

  const title = project ? project.title : `${internship!.role} — ${internship!.organization}`;
  const kind = project ? project.type : 'Active Internship';
  const campus = project ? project.campus : internship!.campus;
  const school = project ? project.school : internship!.school;
  const cohort = project ? project.cohort : internship!.cohort;
  const summary = project ? project.summary : internship!.headlineAchievement;
  const tags = project ? project.stack : internship!.skills;
  const builder = project ? project.buildersLabel : internship!.name;

  return (
    <div className="bg-white">
      <section className="section-space bg-[var(--campus-bg)] border-b border-[var(--campus-border)] campus-transition">
        <div className="editorial-container max-w-4xl space-y-6">
          <Breadcrumbs
            backTo="/showcase"
            backLabel="All Showcase Stories"
            items={[{ label: 'Home', to: '/' }, { label: 'Showcase', to: '/showcase' }, { label: title }]}
          />
          <div className="space-y-4">
            <p className="text-[13px] font-semibold text-[var(--campus-primary)] capitalize">
              {kind} · {campus} · {school} · {cohort}
            </p>
            <h1 className="type-page-title text-[var(--campus-ink)]">{title}</h1>
            <p className="text-[18px] leading-relaxed text-[var(--campus-body)]">{summary}</p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-8 space-y-6 text-[16px] leading-relaxed text-[var(--campus-body)]">
            <div className="space-y-2">
              <h2 className="type-card text-2xl text-[var(--campus-ink)]">Overview & Context</h2>
              <p>
                This illustrative case study outlines how {school} students at the <span className="capitalize">{campus}</span> campus translate classroom fundamentals into deployed systems, field research, and measurable product iterations.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="type-card text-2xl text-[var(--campus-ink)]">Approach & Execution</h2>
              <p>
                Working iteratively with mentors and peer reviewers, the work emphasized clear scoping, accessible interfaces, maintainable architecture, and transparent documentation of trade-offs.
              </p>
            </div>
            <p className="text-[12.5px] pt-4 border-t border-[var(--campus-border)]">
              Sample cohort case study illustrating student project and internship outcomes.
            </p>
          </div>

          <aside className="md:col-span-4 space-y-5">
            <dl className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)] text-[14px]">
              <div className="py-3.5">
                <dt className="text-[12px] text-[var(--campus-body)]">Contributors</dt>
                <dd className="font-semibold text-[var(--campus-ink)] mt-0.5">{builder}</dd>
              </div>
              <div className="py-3.5">
                <dt className="text-[12px] text-[var(--campus-body)]">Campus & Track</dt>
                <dd className="font-semibold text-[var(--campus-ink)] mt-0.5 capitalize">{campus} · {school} · {cohort}</dd>
              </div>
              <div className="py-3.5">
                <dt className="text-[12px] text-[var(--campus-body)]">Stack / Skills</dt>
                <dd className="font-medium text-[var(--campus-ink)] mt-1">{tags.join(' · ')}</dd>
              </div>
            </dl>
            <Link
              to={internship ? `/students/${internship.id}` : project?.leadStudentId ? `/students/${project.leadStudentId}` : '/students'}
              className="inline-flex items-center justify-center w-full h-[46px] px-5 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] shadow-sm transition-colors"
            >
              {internship || project?.leadStudentId ? 'View Lead Student Profile' : 'Browse Student Directory'}
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
