import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { normalizeCampusId } from '../config/site';
import { useCampus } from '../context/CampusContext';
import { usePublishing } from '../context/PublishingContext';
import { MENTORS_DATA, STUDENT_SHOWCASE } from '../data/campusData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { MonographPortrait } from '../components/MonographPortrait';

export function CampusDetailPage() {
  const { city } = useParams<{ city: string }>();
  const { campuses, setActiveCampus } = useCampus();
  const { events, clubs } = usePublishing();

  const normalized = normalizeCampusId(city);
  const campus = normalized !== 'all' ? campuses.find((c) => c.id === normalized) : undefined;

  useEffect(() => {
    if (campus) {
      setActiveCampus(campus.id);
    }
  }, [campus, setActiveCampus]);

  if (!campus) {
    return (
      <div className="section-space editorial-container space-y-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Campuses', to: '/campuses' }, { label: 'Not Found' }]} />
        <h1 className="type-page-title text-[var(--campus-ink)]">Campus not found.</h1>
        <p className="text-[15.5px] text-[var(--campus-body)]">Choose one of the four active PWIOI campuses below.</p>
        <div className="flex flex-wrap gap-3 pt-2">
          {campuses.map((c) => (
            <Link
              key={c.id}
              to={`/campuses/${c.id}`}
              className="h-[46px] px-5 inline-flex items-center rounded-[8px] border border-[var(--campus-border)] text-[14px] font-medium hover:border-[var(--campus-primary)]"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const cityClubs = clubs.filter((c) => c.campus === campus.id).slice(0, 4);
  const cityEvents = events.filter((e) => e.campus === campus.id).slice(0, 3);
  const cityStudents = STUDENT_SHOWCASE.filter((s) => s.campus === campus.id).slice(0, 3);
  const cityMentors = MENTORS_DATA.filter((m) => m.campuses.includes(campus.id)).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Full-bleed Campus Hero */}
      <section className="relative h-[54vh] min-h-[400px] max-h-[560px] overflow-hidden bg-[var(--campus-dark)]">
        <img
          src={campus.image}
          alt={campus.imageAlt}
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(16,28,50,0.45) 0%, rgba(16,28,50,0.85) 100%)',
          }}
        />
        <div className="relative z-10 h-full editorial-container flex flex-col justify-between py-6 sm:py-10">
          <Breadcrumbs
            inverted
            backTo="/campuses"
            backLabel="All Campuses"
            items={[{ label: 'Home', to: '/' }, { label: 'Campuses', to: '/campuses' }, { label: campus.name }]}
          />
          <div className="max-w-3xl space-y-3">
            <p className="text-[13px] font-semibold text-[#FFD990]">
              {campus.regionLabel} · {campus.established}
            </p>
            <h1 className="type-hero text-white">
              {campus.name}
            </h1>
            <p className="text-[15.5px] sm:text-[17px] leading-relaxed text-white/90 max-w-2xl">
              {campus.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Institutional Campus Figures */}
      <section className="border-b border-[var(--campus-border)] bg-[var(--campus-bg-soft)] campus-transition">
        <div className="editorial-container py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 tabular-nums">
          <div>
            <div className="font-display text-3xl font-bold text-[var(--campus-ink)]">{campus.studentCount}</div>
            <div className="text-[13px] text-[var(--campus-body)] mt-1">Students ({campus.sotCount} SOT · {campus.somCount} SOM)</div>
          </div>
          <div>
            <div className="font-display text-3xl font-bold text-[var(--campus-ink)]">{campus.clubCount}</div>
            <div className="text-[13px] text-[var(--campus-body)] mt-1">Active Clubs</div>
          </div>
          <div>
            <div className="font-display text-3xl font-bold text-[var(--campus-ink)]">{campus.mentorCount}</div>
            <div className="text-[13px] text-[var(--campus-body)] mt-1">Linked Mentors</div>
          </div>
          <div>
            <div className="font-display text-3xl font-bold text-[var(--campus-ink)]">{campus.eventCount}</div>
            <div className="text-[13px] text-[var(--campus-body)] mt-1">Annual Campus Events</div>
          </div>
        </div>
      </section>

      {/* Campus Highlights + Events */}
      <section className="section-space">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="type-section text-[var(--campus-ink)]">
              Inside {campus.name}
            </h2>
            <ul className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)] text-[15px] leading-relaxed text-[var(--campus-body)]">
              {campus.highlights.map((h) => (
                <li key={h} className="py-4">{h}</li>
              ))}
            </ul>
            <p className="text-[12.5px] text-[var(--campus-body)]">
              {campus.cityState}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-end justify-between gap-4 border-b border-[var(--campus-border)] pb-3">
              <h2 className="type-card text-2xl text-[var(--campus-ink)]">Campus Events</h2>
              <Link to="/events" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">
                View All Events →
              </Link>
            </div>
            <div className="divide-y divide-[var(--campus-border)]">
              {cityEvents.map((ev) => (
                <Link key={ev.id} to={`/events/${ev.id}`} className="py-5 flex gap-4 sm:gap-5 items-center group">
                  <EditorialImage src={ev.image} alt={ev.imageAlt} className="w-[120px] sm:w-[150px] aspect-[16/10] shrink-0 rounded-[8px]" imgClassName="group-hover:scale-[1.03]" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="text-[12px] font-semibold text-[var(--campus-primary)] tabular-nums">
                      {ev.category} · {ev.dateDisplay}
                    </div>
                    <h3 className="type-card text-[18px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors">
                      {ev.title}
                    </h3>
                    <p className="text-[13px] text-[var(--campus-body)] truncate">{ev.venue}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--campus-primary)] shrink-0 hidden sm:block" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clubs & Students at this Campus */}
      <section className="section-space bg-[var(--campus-bg)] border-y border-[var(--campus-border)] campus-transition">
        <div className="editorial-container space-y-12">
          <div className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <h2 className="type-section text-[var(--campus-ink)]">
                Student Clubs in {campus.name}
              </h2>
              <Link to="/clubs" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline whitespace-nowrap">
                All Clubs →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cityClubs.map((club) => (
                <Link
                  key={club.id}
                  to={`/clubs/${club.id}`}
                  className="bg-white border border-[var(--campus-border)] p-5 rounded-[10px] surface-card hover:border-[var(--campus-primary)] flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2">
                    <div className="text-[12px] font-semibold text-[var(--campus-primary)]">{club.category}</div>
                    <h3 className="type-card text-[19px] text-[var(--campus-ink)]">
                      {club.name.replace(/\s*\([^)]*\)$/, '')}
                    </h3>
                    <p className="text-[13.5px] text-[var(--campus-body)] leading-relaxed">{club.shortDescription}</p>
                  </div>
                  <div className="text-[12.5px] text-[var(--campus-body)] pt-3 border-t border-[var(--campus-border)] tabular-nums">
                    {club.memberCount} members · {club.points} pts
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <h2 className="type-section text-[var(--campus-ink)]">
                Featured Students
              </h2>
              <Link to="/students" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline whitespace-nowrap">
                All Students →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {cityStudents.map((st, idx) => (
                <Link
                  key={st.id}
                  to={`/students/${st.id}`}
                  className="group bg-white border border-[var(--campus-border)] p-4 rounded-[10px] surface-card"
                >
                  <MonographPortrait
                    initials={st.initials}
                    indexLabel={`0${idx + 1}`}
                    campus={st.campus}
                    subtitle={`${st.school} · ${st.cohort}`}
                    className="rounded-[8px] border border-[var(--campus-border)]"
                  />
                  <div className="pt-3.5 space-y-0.5">
                    <h3 className="type-card text-[19px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)]">{st.name}</h3>
                    <p className="text-[13.5px] text-[var(--campus-body)]">{st.role} · {st.status}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mentors Linked */}
      <section className="section-space">
        <div className="editorial-container space-y-6">
          <div className="flex items-end justify-between gap-4 border-b border-[var(--campus-border)] pb-3">
            <h2 className="type-card text-2xl text-[var(--campus-ink)]">Campus-Linked Mentors</h2>
            <Link to="/faculty" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">
              Full Faculty Directory →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cityMentors.map((mentor) => (
              <Link
                key={mentor.id}
                to={`/faculty/${mentor.id}`}
                className="group space-y-1.5 p-5 rounded-[10px] bg-[var(--campus-bg-soft)] border border-[var(--campus-border)] surface-card"
              >
                <div className="text-[12px] font-semibold text-[var(--campus-primary)]">{mentor.school}</div>
                <h3 className="type-card text-[20px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)]">{mentor.name}</h3>
                <p className="text-[14px] text-[var(--campus-body)]">{mentor.designation} · {mentor.companyHistory}</p>
                <p className="text-[13px] text-[var(--campus-body)]">{mentor.qualification}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
