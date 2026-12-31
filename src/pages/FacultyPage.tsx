import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import { MENTORS_DATA } from '../data/campusData';
import { LEADERSHIP_TEAM } from '../data/media';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { MonographPortrait } from '../components/MonographPortrait';

export function FacultyPage() {
  const { activeCampus } = useCampus();
  const [schoolFilter, setSchoolFilter] = useState<'ALL' | 'SOT' | 'SOM' | 'Core Leadership'>('ALL');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENTORS_DATA.filter((m) => {
      if (activeCampus !== 'all' && !m.campuses.includes(activeCampus)) return false;
      if (schoolFilter !== 'ALL' && m.school !== schoolFilter) return false;
      if (q && !`${m.name} ${m.designation} ${m.mentoredSubjects} ${m.qualification}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [activeCampus, schoolFilter, search]);

  return (
    <div className="bg-white">
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Faculty & Leadership' }]} />
          <div className="space-y-3 max-w-3xl">
            <p className="text-[13px] font-semibold text-[var(--campus-primary)]">
              Meet Our Leadership & Mentors · {filtered.length} Profiles
            </p>
            <h1 className="type-page-title text-[var(--campus-ink)]">
              Learn from people who inspire.
            </h1>
            <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)]">
              Meet PWIOI’s academic leadership and browse industry mentors across the School of Technology, School of Management, and Core Leadership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-[var(--campus-body)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search mentors by name, subject, or qualification…"
                aria-label="Search faculty and mentors"
                className="w-full h-[46px] pl-10 pr-4 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px]"
              />
            </div>
            <div className="md:col-span-6 flex flex-wrap items-center gap-2">
              {(['ALL', 'SOT', 'SOM', 'Core Leadership'] as const).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setSchoolFilter(sc)}
                  className={`h-[46px] px-4 rounded-[8px] text-[13.5px] font-medium border cursor-pointer whitespace-nowrap transition-colors ${
                    schoolFilter === sc
                      ? 'border-[var(--campus-primary)] bg-[var(--campus-primary)] text-white'
                      : 'border-[var(--campus-border)] bg-white text-[var(--campus-ink)] hover:border-[var(--campus-primary)]'
                  }`}
                >
                  {sc === 'ALL' ? 'All Tracks' : sc}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Leadership */}
      <section className="section-space bg-[var(--campus-bg-soft)] border-b border-[var(--campus-border)]">
        <div className="editorial-container space-y-8">
          <div className="space-y-1.5">
            <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Institutional Leadership</p>
            <h2 className="type-section text-[var(--campus-ink)]">Meet Our Leadership</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {LEADERSHIP_TEAM.map((leader) => (
              <article
                key={leader.id}
                className="bg-white border border-[var(--campus-border)] rounded-[12px] p-5 surface-card flex flex-col justify-between"
              >
                <div>
                  <EditorialImage
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role}`}
                    objectPosition={leader.objectPosition}
                    className="aspect-[4/3] w-full rounded-[8px]"
                  />
                  <div className="pt-4 space-y-1.5">
                    <div className="text-[12.5px] font-semibold text-[var(--campus-primary)]">{leader.role}</div>
                    <h3 className="type-card text-xl text-[var(--campus-ink)]">{leader.name}</h3>
                    <p className="text-[13.5px] leading-relaxed text-[var(--campus-body)]">{leader.bio}</p>
                  </div>
                </div>
                <a
                  href={leader.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 mt-4 pt-3 border-t border-[var(--campus-border)] text-[13px] font-semibold text-[var(--campus-primary)] hover:underline"
                >
                  Connect via PWIOI LinkedIn
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mentors */}
      <section className="section-space">
        <div className="editorial-container space-y-8">
          <div className="space-y-1.5">
            <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Cohort Mentors</p>
            <h2 className="type-section text-[var(--campus-ink)]">Our Mentors</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {filtered.map((mentor, idx) => (
              <article
                key={mentor.id}
                className="flex flex-col group bg-white border border-[var(--campus-border)] rounded-[10px] p-4 surface-card"
              >
                <Link to={`/faculty/${mentor.id}`} className="block">
                  <MonographPortrait
                    initials={mentor.initials}
                    indexLabel={`M-${String(idx + 1).padStart(2, '0')}`}
                    campus={mentor.campuses[0]}
                    subtitle={mentor.school}
                    className="rounded-[8px] border border-[var(--campus-border)] group-hover:scale-[1.01]"
                  />
                  <div className="pt-4 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="type-card text-[20px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors">
                        {mentor.name}
                      </h3>
                      <span className="text-[12.5px] font-semibold text-[var(--campus-primary)] shrink-0 pt-1">
                        View →
                      </span>
                    </div>
                    <p className="text-[14px] text-[var(--campus-ink)]">
                      {mentor.designation} · {mentor.companyHistory}
                    </p>
                    <p className="text-[13.5px] text-[var(--campus-body)]">{mentor.qualification}</p>
                    <p className="text-[13px] text-[var(--campus-body)]">
                      Mentors in: <span className="font-medium text-[var(--campus-ink)]">{mentor.mentoredSubjects}</span> · {mentor.yearsLabel}
                    </p>
                  </div>
                </Link>
                {mentor.linkedinUrl && (
                  <a
                    href={mentor.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View LinkedIn profile of ${mentor.name}`}
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--campus-primary)] hover:underline pt-2 self-start"
                  >
                    LinkedIn
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
