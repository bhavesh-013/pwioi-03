import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import { usePublishing } from '../context/PublishingContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';

export function EventsPage() {
  const { activeCampus, setActiveCampus } = useCampus();
  const { events } = usePublishing();
  const [timing, setTiming] = useState<'upcoming' | 'past'>('upcoming');
  const [category, setCategory] = useState<string>('All');
  const [clubFilter, setClubFilter] = useState<string>('All');

  const categories = useMemo(() => ['All', ...Array.from(new Set(events.map((e) => e.category)))], [events]);
  const clubOptions = useMemo(() => ['All', ...Array.from(new Set(events.map((e) => e.clubName)))], [events]);

  const filtered = useMemo(() => {
    return events
      .filter((e) => {
        if (e.timing !== timing) return false;
        if (activeCampus !== 'all' && e.campus !== activeCampus) return false;
        if (category !== 'All' && e.category !== category) return false;
        if (clubFilter !== 'All' && e.clubName !== clubFilter) return false;
        return true;
      })
      .sort((a, b) => (timing === 'upcoming' ? a.dateISO.localeCompare(b.dateISO) : b.dateISO.localeCompare(a.dateISO)));
  }, [events, timing, activeCampus, category, clubFilter]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="bg-white">
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Events' }]} />
          <div className="space-y-3 max-w-3xl">
            <p className="text-[13px] font-semibold text-[var(--campus-primary)]">Campus Events Publication</p>
            <h1 className="type-page-title text-[var(--campus-ink)]">Campus never stands still.</h1>
            <p className="text-[16px] leading-relaxed text-[var(--campus-body)]">
              Browse upcoming sessions and completed event recaps across all four campuses, open schedules, RSVP, or export to your calendar.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--campus-border)] pb-2">
            <div className="flex items-center gap-6">
              {(['upcoming', 'past'] as const).map((tab) => {
                const active = timing === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setTiming(tab)}
                    className={`relative pb-1 text-[15px] capitalize cursor-pointer ${
                      active ? 'font-semibold text-[var(--campus-primary)]' : 'font-medium text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
                    }`}
                  >
                    {tab}
                    {active && <span className="absolute left-0 right-0 -bottom-[9px] h-[2px]" style={{ backgroundColor: 'var(--campus-primary)' }} />}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="event-category" className="text-[13px] text-[var(--campus-body)]">Category:</label>
              <select
                id="event-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-[40px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white text-[13.5px]"
              >
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>

              <label htmlFor="event-club" className="text-[13px] text-[var(--campus-body)] ml-1">Club:</label>
              <select
                id="event-club"
                value={clubFilter}
                onChange={(e) => setClubFilter(e.target.value)}
                className="h-[40px] px-3 rounded-[8px] border border-[var(--campus-border)] bg-white text-[13.5px] max-w-[220px]"
              >
                {clubOptions.map((club) => <option key={club} value={club}>{club === 'All' ? 'All Clubs' : club}</option>)}
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container">
          {!featured ? (
            <div className="py-16 border-y border-[var(--campus-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h2 className="type-card text-2xl text-[var(--campus-ink)]">No {timing} events match your filters.</h2>
                <p className="text-[14.5px] text-[var(--campus-body)]">View all four campuses or switch to {timing === 'upcoming' ? 'past' : 'upcoming'} events.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => { setActiveCampus('all'); setCategory('All'); setClubFilter('All'); }} className="h-[46px] px-5 rounded-[8px] text-sm font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] cursor-pointer">
                  View All 4 Campuses
                </button>
                <button type="button" onClick={() => setTiming(timing === 'upcoming' ? 'past' : 'upcoming')} className="h-[46px] px-5 rounded-[8px] text-sm font-medium border border-[var(--campus-border)] cursor-pointer">
                  Browse {timing === 'upcoming' ? 'Past' : 'Upcoming'} Events
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-14">
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-[var(--campus-border)] group">
                <Link to={`/events/${featured.id}`} className="lg:col-span-7 block">
                  <EditorialImage src={featured.image} alt={featured.imageAlt} className="aspect-[16/10] w-full rounded-[12px] surface-card" imgClassName="group-hover:scale-[1.03]" priority />
                </Link>
                <div className="lg:col-span-5 space-y-4">
                  <div className="text-[13px] font-medium text-[var(--campus-primary)] tabular-nums">
                    {featured.category} · <span className="capitalize">{featured.campus}</span> · {featured.dateDisplay}
                  </div>
                  <h2 className="type-section text-[var(--campus-ink)]" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>{featured.title}</h2>
                  <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)]">{featured.shortDescription}</p>
                  <p className="text-[13px] text-[var(--campus-body)]">{featured.clubName} · {featured.venue}</p>
                  <Link
                    to={`/events/${featured.id}`}
                    className="inline-flex items-center gap-2 h-[48px] px-6 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] shadow-sm transition-colors"
                  >
                    {featured.timing === 'upcoming' ? 'Explore & RSVP' : 'View Event Recap'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>

              <div className="divide-y divide-[var(--campus-border)]">
                {rest.map((ev) => (
                  <article key={ev.id} className="py-7 group">
                    <Link to={`/events/${ev.id}`} className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                      <div className="md:col-span-3">
                        <EditorialImage src={ev.image} alt={ev.imageAlt} className="aspect-[16/10] w-full rounded-[10px] surface-card" imgClassName="group-hover:scale-[1.03]" />
                      </div>
                      <div className="md:col-span-7 space-y-1.5">
                        <div className="text-[12px] font-medium text-[var(--campus-primary)] tabular-nums">
                          {ev.category} · <span className="capitalize">{ev.campus}</span> · {ev.dateDisplay}
                        </div>
                        <h3 className="type-card text-2xl text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] transition-colors">{ev.title}</h3>
                        <p className="text-[14px] text-[var(--campus-body)] line-clamp-2">{ev.shortDescription}</p>
                      </div>
                      <div className="md:col-span-2 md:text-right text-[13.5px] font-semibold text-[var(--campus-primary)]">
                        {ev.timing === 'upcoming' ? 'Details & RSVP →' : 'Read Summary →'}
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
