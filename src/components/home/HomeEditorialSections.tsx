import { useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCampus } from '../../context/CampusContext';
import { usePublishing } from '../../context/PublishingContext';
import { MENTORS_DATA } from '../../data/campusData';
import { LEADERSHIP_TEAM } from '../../data/media';
import { GalleryItem } from '../../types';
import { EditorialImage } from '../EditorialImage';
import { MonographPortrait } from '../MonographPortrait';

export function HomeEventsSection() {
  const { activeCampus, setActiveCampus } = useCampus();
  const { events } = usePublishing();
  const [timing, setTiming] = useState<'upcoming' | 'past'>('upcoming');

  const filtered = useMemo(() => {
    return events
      .filter((e) => e.timing === timing && (activeCampus === 'all' || e.campus === activeCampus))
      .sort((a, b) => (timing === 'upcoming' ? a.dateISO.localeCompare(b.dateISO) : b.dateISO.localeCompare(a.dateISO)));
  }, [events, timing, activeCampus]);

  const featured = filtered[0];
  const supporting = filtered.slice(1, 4);

  return (
    <section
      aria-labelledby="events-heading"
      className="section-space bg-white border-b border-[var(--campus-border)] campus-transition"
    >
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="space-y-2.5">
            <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Events & Talks</p>
            <h2 id="events-heading" className="type-section text-[var(--campus-ink)]">
              Campus never stands still.
            </h2>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-6 border-b border-[var(--campus-border)] pb-2 w-full md:w-auto">
            {(['upcoming', 'past'] as const).map((tab) => {
              const active = timing === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTiming(tab)}
                  className={`relative pb-1 text-[14px] capitalize cursor-pointer transition-colors ${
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
            <Link
              to="/events"
              className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline whitespace-nowrap pb-1"
            >
              View All Events →
            </Link>
          </div>
        </div>

        {!featured ? (
          <div className="p-8 rounded-[10px] bg-[var(--campus-bg-soft)] border border-[var(--campus-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <h3 className="type-card text-xl text-[var(--campus-ink)]">
                No {timing} events match this campus filter.
              </h3>
              <p className="text-[14.5px] text-[var(--campus-body)]">
                Switch back to all four campuses or explore the opposite timeline.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveCampus('all')}
                className="h-[44px] px-5 rounded-[8px] text-sm font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--campus-accent)',
                  color: 'var(--campus-accent-ink)',
                }}
              >
                View All 4 Campuses
              </button>
              <button
                type="button"
                onClick={() => setTiming(timing === 'upcoming' ? 'past' : 'upcoming')}
                className="h-[44px] px-5 rounded-[8px] text-sm font-medium border border-[var(--campus-border)] bg-white text-[var(--campus-ink)] cursor-pointer"
              >
                Browse {timing === 'upcoming' ? 'Past' : 'Upcoming'} Events
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <article className="lg:col-span-7 group bg-[var(--campus-bg-soft)] border border-[var(--campus-border)] p-4 sm:p-5 rounded-[12px] surface-card">
              <Link to={`/events/${featured.id}`} className="block">
                <EditorialImage
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="aspect-[16/10] w-full rounded-[8px]"
                  imgClassName="group-hover:scale-[1.03]"
                />
                <div className="mt-5 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-medium text-[var(--campus-primary)]">
                    <span>{featured.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize">{featured.campus}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[var(--campus-body)] tabular-nums">{featured.dateDisplay}</span>
                  </div>
                  <h3 className="type-card text-2xl sm:text-[26px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                    {featured.shortDescription}
                  </p>
                  <div className="pt-2 inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--campus-primary)]">
                    {featured.timing === 'upcoming' ? 'Explore Event & RSVP' : 'View Event Summary'}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </article>

            <div className="lg:col-span-5 divide-y divide-[var(--campus-border)] border-t lg:border-t-0 border-[var(--campus-border)]">
              {supporting.length === 0 ? (
                <div className="py-6 text-[14px] text-[var(--campus-body)]">
                  Showing all {timing} events for this campus. Select All Campuses to view the full cross-campus calendar.
                </div>
              ) : (
                supporting.map((event) => (
                  <article key={event.id} className="py-5 first:pt-0 group">
                    <Link to={`/events/${event.id}`} className="flex gap-4 sm:gap-5 items-start">
                      <EditorialImage
                        src={event.image}
                        alt={event.imageAlt}
                        className="w-[116px] sm:w-[136px] aspect-[4/3] shrink-0 rounded-[8px]"
                        imgClassName="group-hover:scale-[1.04]"
                      />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="text-[12px] font-medium text-[var(--campus-primary)] tabular-nums">
                          {event.category} · <span className="capitalize">{event.campus}</span> · {event.dateDisplay}
                        </div>
                        <h3 className="type-card text-[17px] sm:text-[18px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors line-clamp-2">
                          {event.title}
                        </h3>
                        <p className="text-[13px] text-[var(--campus-body)] truncate">{event.clubName}</p>
                      </div>
                    </Link>
                  </article>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function HomeClubsSection() {
  const { activeCampus } = useCampus();
  const { clubs } = usePublishing();

  const displayed = useMemo(() => {
    const filtered = activeCampus === 'all' ? clubs : clubs.filter((c) => c.campus === activeCampus);
    if (activeCampus === 'all') {
      return [filtered[0], filtered[8], filtered[16], filtered[24]].filter(Boolean);
    }
    return filtered.slice(0, 4);
  }, [clubs, activeCampus]);

  const paletteTints = ['#FFF7E8', '#EFF5FF', '#F0F5EF', '#FCF3ED'];
  const paletteInks = ['#1B3A6A', '#18376B', '#203E2C', '#713625'];

  return (
    <section
      aria-labelledby="clubs-heading"
      className="section-space campus-transition"
      style={{ backgroundColor: 'var(--campus-bg)' }}
    >
      <div className="editorial-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="space-y-2.5">
            <p className="text-[13px] font-semibold text-[var(--campus-primary)]">
              Student Clubs · 28 Chapters
            </p>
            <h2 id="clubs-heading" className="type-section text-[var(--campus-ink)]">
              Find your people.
            </h2>
          </div>
          <Link
            to="/clubs"
            className="inline-flex items-center gap-2 h-[42px] px-4 rounded-[8px] bg-white border border-[var(--campus-border)] text-[13.5px] font-semibold text-[var(--campus-primary)] hover:border-[var(--campus-primary)] self-start sm:self-auto shadow-xs"
          >
            View All Clubs & Leaderboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {displayed.map((club, idx) => (
            <article key={club.id} className="group flex">
              <Link
                to={`/clubs/${club.id}`}
                className="flex flex-col justify-between w-full bg-white border border-[var(--campus-border)] rounded-[10px] p-5 surface-card hover:border-[var(--campus-primary)]"
              >
                <div>
                  <div
                    className="rounded-[8px] p-4 flex flex-col justify-between min-h-[144px] border border-black/5"
                    style={{
                      backgroundColor: paletteTints[idx % paletteTints.length],
                      color: paletteInks[idx % paletteInks.length],
                    }}
                  >
                    <div className="flex items-center justify-between text-[12px] font-medium opacity-80">
                      <span>{club.category}</span>
                      <span className="tabular-nums">0{idx + 1}</span>
                    </div>
                    <div className="space-y-1 pt-4">
                      <h3 className="type-card text-[20px] leading-[1.2]">
                        {club.name.replace(/\s*\([^)]*\)$/, '')}
                      </h3>
                      <div className="text-[12.5px] opacity-80 tabular-nums">
                        {club.memberCount} members · {club.points} pts
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-[14px] leading-relaxed text-[var(--campus-body)]">
                    {club.shortDescription}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--campus-border)] flex items-center justify-between text-[12.5px] font-medium text-[var(--campus-primary)] capitalize">
                  <span>{club.campus} · {club.approvedEvents} events</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeMentorsSection() {
  const { activeCampus } = useCampus();
  const [index, setIndex] = useState(0);

  const filtered = useMemo(() => {
    if (activeCampus === 'all') return MENTORS_DATA;
    return MENTORS_DATA.filter((m) => m.campuses.includes(activeCampus));
  }, [activeCampus]);

  const pageSize = 3;
  const maxStart = Math.max(0, filtered.length - pageSize);
  const safeIndex = Math.min(index, maxStart);
  const visible = filtered.slice(safeIndex, safeIndex + pageSize);

  const featuredLeader = LEADERSHIP_TEAM[0];
  const supportingLeaders = LEADERSHIP_TEAM.slice(1);

  return (
    <section aria-labelledby="leadership-heading" className="section-space bg-white border-t border-[var(--campus-border)]">
      <div className="editorial-container space-y-16">
        {/* Meet Our Leadership (Verified PWIOI Leadership) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
            <div className="space-y-2">
              <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Academic & Institutional Vision</p>
              <h2 id="leadership-heading" className="type-section text-[var(--campus-ink)]">
                Meet Our Leadership
              </h2>
            </div>
            <p className="text-[14.5px] text-[var(--campus-body)] max-w-md">
              Guidance rooted in engineering depth, academic excellence, and student-first mentorship across all four campuses.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured Leader Card */}
            {featuredLeader && (
              <article className="lg:col-span-6 bg-[var(--campus-bg-soft)] border border-[var(--campus-border)] rounded-[12px] p-5 sm:p-6 flex flex-col justify-between surface-card">
                <div>
                  <EditorialImage
                    src={featuredLeader.image}
                    alt={`${featuredLeader.name}, ${featuredLeader.role}`}
                    objectPosition={featuredLeader.objectPosition}
                    className="aspect-[16/10] w-full rounded-[8px]"
                  />
                  <div className="mt-5 space-y-2">
                    <div className="text-[13px] font-semibold text-[var(--campus-primary)]">
                      {featuredLeader.role}
                    </div>
                    <h3 className="type-card text-2xl text-[var(--campus-ink)]">{featuredLeader.name}</h3>
                    <p className="text-[14.5px] leading-relaxed text-[var(--campus-body)]">
                      {featuredLeader.bio}
                    </p>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-[var(--campus-border)] flex items-center justify-between">
                  <a
                    href={featuredLeader.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-[40px] px-4 rounded-[8px] text-[13.5px] font-semibold transition-all hover:brightness-95"
                    style={{
                      backgroundColor: 'var(--campus-accent)',
                      color: 'var(--campus-accent-ink)',
                    }}
                  >
                    Connect on LinkedIn
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    to="/faculty"
                    className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline"
                  >
                    Faculty Directory →
                  </Link>
                </div>
              </article>
            )}

            {/* Supporting Leadership Cards */}
            <div className="lg:col-span-6 flex flex-col gap-6 justify-between">
              {supportingLeaders.map((leader) => (
                <article
                  key={leader.id}
                  className="flex-1 bg-[var(--campus-bg-soft)] border border-[var(--campus-border)] rounded-[12px] p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center surface-card"
                >
                  <EditorialImage
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role}`}
                    objectPosition={leader.objectPosition}
                    className="w-full sm:w-[148px] aspect-[4/3] sm:aspect-[4/5] shrink-0 rounded-[8px]"
                  />
                  <div className="flex-1 space-y-2">
                    <div className="text-[12.5px] font-semibold text-[var(--campus-primary)]">{leader.role}</div>
                    <h3 className="type-card text-xl text-[var(--campus-ink)]">{leader.name}</h3>
                    <p className="text-[14px] leading-relaxed text-[var(--campus-body)]">{leader.bio}</p>
                    <a
                      href={leader.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 text-[13px] font-semibold text-[var(--campus-primary)] hover:underline"
                    >
                      Connect via PWIOI LinkedIn
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Our Mentors Carousel */}
        <div className="pt-12 border-t border-[var(--campus-border)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 md:mb-10">
            <div className="space-y-2">
              <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Our Mentors</p>
              <h2 id="mentors-heading" className="type-section text-[var(--campus-ink)]">
                Learn from people who inspire.
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-[14px] font-medium text-[var(--campus-body)] tabular-nums">
                {Math.min(safeIndex + 1, filtered.length)} / {filtered.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIndex((prev) => Math.max(0, prev - 1))}
                  disabled={safeIndex === 0}
                  aria-label="Previous mentor"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-[8px] border border-[var(--campus-border)] bg-white text-[var(--campus-ink)] hover:border-[var(--campus-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((prev) => Math.min(maxStart, prev + 1))}
                  disabled={safeIndex >= maxStart}
                  aria-label="Next mentor"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-[8px] border border-[var(--campus-border)] bg-white text-[var(--campus-ink)] hover:border-[var(--campus-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {visible.map((mentor, idx) => (
              <article
                key={mentor.id}
                className="flex flex-col group bg-white border border-[var(--campus-border)] rounded-[10px] p-4 surface-card"
              >
                <Link to={`/faculty/${mentor.id}`} className="block">
                  <MonographPortrait
                    initials={mentor.initials}
                    indexLabel={`M-${String(safeIndex + idx + 1).padStart(2, '0')}`}
                    campus={mentor.campuses[0]}
                    subtitle={mentor.school}
                    className="rounded-[8px] border border-[var(--campus-border)] group-hover:scale-[1.01]"
                  />
                </Link>
                <div className="pt-4 space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <Link to={`/faculty/${mentor.id}`}>
                      <h3 className="type-card text-[20px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors">
                        {mentor.name}
                      </h3>
                    </Link>
                    {mentor.linkedinUrl && (
                      <a
                        href={mentor.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View LinkedIn profile of ${mentor.name}`}
                        className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--campus-primary)] hover:underline shrink-0 pt-1"
                      >
                        LinkedIn
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <p className="text-[14px] text-[var(--campus-ink)]">
                    {mentor.designation} · {mentor.companyHistory}
                  </p>
                  <p className="text-[13.5px] text-[var(--campus-body)]">{mentor.qualification}</p>
                  <p className="text-[13px] text-[var(--campus-body)]">
                    Mentors in: <span className="text-[var(--campus-ink)] font-medium">{mentor.mentoredSubjects}</span> · {mentor.yearsLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 pt-5 border-t border-[var(--campus-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[13px] text-[var(--campus-body)]">
              Faculty directory across the School of Technology, School of Management, and Core Leadership.
            </p>
            <Link
              to="/faculty"
              className="text-[14px] font-semibold text-[var(--campus-primary)] hover:underline self-start sm:self-auto whitespace-nowrap"
            >
              View All {MENTORS_DATA.length} Mentors →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeGallerySection({
  onOpenLightbox,
}: {
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}) {
  const { activeCampus } = useCampus();
  const { gallery } = usePublishing();

  const items = useMemo(() => {
    const base =
      activeCampus === 'all'
        ? gallery
        : [...gallery.filter((g) => g.campus === activeCampus), ...gallery.filter((g) => g.campus !== activeCampus)];
    return base.slice(0, 5);
  }, [gallery, activeCampus]);

  const sizes = [
    'w-[240px] sm:w-[270px] h-[300px] sm:h-[340px] mt-6',
    'w-[280px] sm:w-[320px] h-[220px] sm:h-[250px] mt-0',
    'w-[290px] sm:w-[360px] h-[320px] sm:h-[400px] mt-4',
    'w-[250px] sm:w-[290px] h-[280px] sm:h-[340px] mt-10',
    'w-[280px] sm:w-[320px] h-[220px] sm:h-[250px] mt-2',
  ];

  return (
    <section
      aria-labelledby="gallery-heading"
      className="section-space text-white overflow-x-clip campus-transition"
      style={{ backgroundColor: 'var(--campus-dark)' }}
    >
      <div className="editorial-container mb-10 md:mb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-7 space-y-2.5">
            <p className="text-[13px] font-semibold" style={{ color: 'var(--campus-sky)' }}>
              Campus Gallery
            </p>
            <h2 id="gallery-heading" className="type-section text-white">
              Beyond the classroom.
            </h2>
          </div>
          <div className="md:col-span-5 md:text-right space-y-3">
            <p className="text-[15px] leading-relaxed" style={{ color: 'var(--campus-on-dark-muted)' }}>
              Snapshots of studio critiques, outdoor study circles, and everyday campus energy across four cities.
            </p>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#FFD990] hover:underline"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="flex gap-5 sm:gap-7 overflow-x-auto no-scrollbar px-5 sm:px-8 lg:px-14 pb-4 items-start">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenLightbox(items, idx)}
            className={`shrink-0 ${sizes[idx % sizes.length]} text-left group cursor-pointer focus-visible:outline-white`}
            aria-label={`Open gallery image: ${item.title}`}
          >
            <div className="w-full h-full overflow-hidden rounded-[10px]">
              <EditorialImage
                src={item.image}
                alt={item.altText}
                className="w-full h-full"
                imgClassName="group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 text-[12.5px]" style={{ color: 'var(--campus-on-dark-muted)' }}>
              <span className="truncate font-medium text-white/95">{item.title}</span>
              <span className="capitalize shrink-0 text-[#FFD990]">{item.campus}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
