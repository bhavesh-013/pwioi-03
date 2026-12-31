import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';

export function CampusesPage() {
  const { activeCampus, setActiveCampus, campuses } = useCampus();

  return (
    <div className="bg-white">
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Campuses' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Campuses · Four Cities</p>
              <h1 className="type-page-title text-[var(--campus-ink)]">
                Four distinct cities. One shared craft.
              </h1>
              <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                Choose a campus to explore its dedicated page, colour theme, active clubs, mentor pairings, and city event calendar.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right text-[14px] text-[var(--campus-body)] tabular-nums">
              <span className="font-display text-3xl font-bold text-[var(--campus-ink)] block">820 students</span>
              28 clubs · 24 mentors · 4 active hubs
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container space-y-12">
          {campuses.map((campus, idx) => {
            const reversed = idx % 2 === 1;
            const isActive = activeCampus === campus.id;
            return (
              <article
                key={campus.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-white border border-[var(--campus-border)] p-5 sm:p-7 rounded-[12px] surface-card group"
              >
                <Link
                  to={`/campuses/${campus.id}`}
                  onClick={() => setActiveCampus(campus.id)}
                  className={`lg:col-span-7 block ${reversed ? 'lg:order-2' : ''}`}
                >
                  <EditorialImage
                    src={campus.image}
                    alt={campus.imageAlt}
                    className="aspect-[16/10] w-full rounded-[8px]"
                    imgClassName="group-hover:scale-[1.03]"
                    priority={idx === 0}
                  />
                </Link>

                <div className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="space-y-2">
                    <p className="text-[13px] font-semibold flex items-center gap-2" style={{ color: campus.primaryColor }}>
                      <span>{campus.regionLabel}</span>
                      {isActive && <span>· Active Theme</span>}
                    </p>
                    <h2 className="type-section text-[var(--campus-ink)]">{campus.name}</h2>
                    <p className="text-[15px] leading-relaxed text-[var(--campus-body)]">{campus.summary}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-[var(--campus-border)] tabular-nums">
                    <div>
                      <div className="font-display text-2xl font-bold text-[var(--campus-ink)]">{campus.studentCount}</div>
                      <div className="text-[12px] text-[var(--campus-body)]">Students</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-bold text-[var(--campus-ink)]">{campus.clubCount}</div>
                      <div className="text-[12px] text-[var(--campus-body)]">Clubs</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-bold text-[var(--campus-ink)]">{campus.eventCount}</div>
                      <div className="text-[12px] text-[var(--campus-body)]">Events</div>
                    </div>
                  </div>

                  <Link
                    to={`/campuses/${campus.id}`}
                    onClick={() => setActiveCampus(campus.id)}
                    className="inline-flex items-center gap-2 h-[46px] px-5 rounded-[8px] text-[14px] font-semibold text-white transition-opacity hover:opacity-95"
                    style={{ backgroundColor: campus.primaryColor }}
                  >
                    Explore {campus.name}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
