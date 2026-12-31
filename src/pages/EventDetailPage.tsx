import { useEffect, useState } from 'react';
import { CalendarPlus, Check, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { usePublishing } from '../context/PublishingContext';
import { GalleryItem } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';

const RSVP_STORAGE_KEY = 'pwioi_event_rsvps_v1';

interface EventDetailPageProps {
  onOpenLightbox?: (items: GalleryItem[], index: number) => void;
}

export function EventDetailPage({ onOpenLightbox }: EventDetailPageProps) {
  const { id } = useParams<{ id: string }>();
  const { events, gallery } = usePublishing();

  const [rsvpedIds, setRsvpedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(RSVP_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(rsvpedIds));
    } catch {
      // Ignore storage errors
    }
  }, [rsvpedIds]);

  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="section-space editorial-container space-y-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Events', to: '/events' }, { label: 'Not Found' }]} backTo="/events" backLabel="All Events" />
        <h1 className="type-page-title text-[var(--campus-ink)]">Event not found.</h1>
        <p className="text-[15.5px] text-[var(--campus-body)]">This event may have been archived or removed.</p>
        <Link to="/events" className="inline-flex items-center h-[46px] px-5 rounded-[8px] bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] text-[14px] font-semibold">
          Browse Events
        </Link>
      </div>
    );
  }

  const rsvped = rsvpedIds.includes(event.id);
  const toggleRsvp = () => {
    setRsvpedIds((prev) =>
      prev.includes(event.id) ? prev.filter((item) => item !== event.id) : [...prev, event.id]
    );
  };

  const handleDownloadICS = () => {
    const dt = event.dateISO.replace(/-/g, '');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//PWIOI.club//Campus Events//EN',
      'BEGIN:VEVENT',
      `UID:${event.id}@pwioi.club`,
      `DTSTART:${dt}T100000Z`,
      `DTEND:${dt}T120000Z`,
      `SUMMARY:${event.title}`,
      `LOCATION:${event.venue}`,
      `DESCRIPTION:${event.shortDescription.replace(/\n/g, ' ')}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const related = events.filter((e) => e.id !== event.id).slice(0, 3);
  const eventPhotos =
    event.timing === 'past'
      ? gallery.filter((g) => g.eventTitle === event.title || g.campus === event.campus).slice(0, 3)
      : [];

  return (
    <div className="bg-white">
      {/* Full-Width Event Banner */}
      <section className="relative w-full h-[46vh] min-h-[340px] max-h-[520px] overflow-hidden bg-[var(--campus-dark)]">
        <img
          src={event.image}
          alt={event.imageAlt}
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(16,24,38,0.45) 0%, rgba(16,24,38,0.86) 100%)',
          }}
        />
        <div className="relative z-10 h-full editorial-container flex flex-col justify-between py-6 sm:py-10">
          <Breadcrumbs
            inverted
            backTo="/events"
            backLabel="All Events"
            items={[{ label: 'Home', to: '/' }, { label: 'Events', to: '/events' }, { label: event.title }]}
          />
          <div className="max-w-4xl space-y-3">
            <div className="text-[13px] font-semibold tabular-nums" style={{ color: 'var(--campus-accent)' }}>
              {event.category} · <span className="capitalize">{event.campus}</span> · {event.timing === 'upcoming' ? 'Upcoming Event' : 'Completed Event Recap'}
            </div>
            <h1 className="type-page-title text-white">
              {event.title}
            </h1>
            <p className="text-[15.5px] sm:text-[17px] leading-relaxed text-white/90 max-w-2xl">
              {event.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Action & Summary Strip */}
      <section className="bg-[var(--campus-bg)] border-b border-[var(--campus-border)] campus-transition">
        <div className="editorial-container py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-[var(--campus-ink)] tabular-nums">
            <span className="font-semibold">{event.dateDisplay} · {event.timeIST}</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--campus-body)]">
              <MapPin className="w-4 h-4 text-[var(--campus-primary)] shrink-0" />
              {event.venue}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {event.timing === 'upcoming' && (
              <button
                type="button"
                onClick={toggleRsvp}
                aria-pressed={rsvped}
                className={`inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-[8px] text-[14px] font-semibold shadow-sm cursor-pointer transition-colors ${
                  rsvped
                    ? 'bg-[var(--campus-primary)] text-white'
                    : 'bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)]'
                }`}
              >
                {rsvped ? <Check className="w-4 h-4" /> : null}
                {rsvped ? 'Registered (RSVP)' : 'RSVP for Event'}
              </button>
            )}
            <button
              type="button"
              onClick={handleDownloadICS}
              className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-[8px] text-[14px] font-medium border border-[var(--campus-border)] bg-white text-[var(--campus-ink)] hover:border-[var(--campus-primary)] cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4" />
              Add to Calendar (.ics)
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-space">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 4 Columns: Details Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <h2 className="type-card text-xl text-[var(--campus-ink)] border-b border-[var(--campus-border)] pb-2.5">
              Event Information
            </h2>
            <dl className="space-y-4 text-[14.5px]">
              <div>
                <dt className="text-[12px] text-[var(--campus-body)]">Date & Time</dt>
                <dd className="font-semibold text-[var(--campus-ink)] mt-0.5 tabular-nums">{event.dateDisplay} · {event.timeIST}</dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--campus-body)]">Venue</dt>
                <dd className="font-semibold text-[var(--campus-ink)] mt-0.5">{event.venue}</dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--campus-body)]">Campus</dt>
                <dd className="mt-0.5">
                  <Link to={`/campuses/${event.campus}`} className="font-semibold text-[var(--campus-primary)] hover:underline capitalize">
                    {event.campus} Campus
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--campus-body)]">Organizing Club</dt>
                <dd className="mt-0.5">
                  {event.clubId ? (
                    <Link to={`/clubs/${event.clubId}`} className="font-semibold text-[var(--campus-primary)] hover:underline">
                      {event.clubName}
                    </Link>
                  ) : (
                    <span className="font-semibold text-[var(--campus-ink)]">{event.clubName}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--campus-body)]">{event.timing === 'upcoming' ? 'Interest & RSVP' : 'Recorded Attendance'}</dt>
                <dd className="font-semibold text-[var(--campus-ink)] mt-0.5 tabular-nums">
                  {event.timing === 'upcoming'
                    ? `${(event.rsvpCount ?? 36) + (rsvped ? 1 : 0)} students marked attending`
                    : `${event.attendeeCount ?? 50} attendees`}
                </dd>
              </div>
            </dl>
            {event.timing === 'upcoming' && (
              <p className="text-[12.5px] text-[var(--campus-body)] pt-2 border-t border-[var(--campus-border)]">
                RSVP preferences are saved in your browser for this preview; live seat confirmations connect through Student Login.
              </p>
            )}
          </aside>

          {/* Right 8 Columns: Description, Schedule, Completed Recap Photos, Related Events */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h2 className="type-section text-[var(--campus-ink)]" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>
                About This Event
              </h2>
              <p className="text-[16px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                {event.fullDescription ?? event.shortDescription}
              </p>
              {event.recapNotes && (
                <p className="text-[14.5px] font-medium text-[var(--campus-ink)] pt-2">
                  Summary: {event.recapNotes}
                </p>
              )}
            </div>

            {event.schedule && event.schedule.length > 0 && (
              <div className="space-y-4">
                <h2 className="type-card text-2xl text-[var(--campus-ink)]">Event Schedule</h2>
                <div className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)]">
                  {event.schedule.map((slot) => (
                    <div key={`${slot.time}-${slot.title}`} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                      <div className="sm:col-span-3 font-display text-[14px] font-bold text-[var(--campus-primary)] tabular-nums">
                        {slot.time}
                      </div>
                      <div className="sm:col-span-9 space-y-0.5">
                        <div className="font-semibold text-[15.5px] text-[var(--campus-ink)]">{slot.title}</div>
                        <div className="text-[14px] text-[var(--campus-body)]">{slot.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {event.timing === 'past' && eventPhotos.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-end justify-between border-b border-[var(--campus-border)] pb-3">
                  <h2 className="type-card text-2xl text-[var(--campus-ink)]">Event Photographs & Recap</h2>
                  <Link to="/gallery" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">
                    Full Campus Gallery →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {eventPhotos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => onOpenLightbox?.(eventPhotos, idx)}
                      className="text-left group cursor-pointer"
                    >
                      <EditorialImage
                        src={photo.image}
                        alt={photo.altText}
                        className="aspect-[4/3] w-full rounded-[10px] surface-card"
                        imgClassName="group-hover:scale-[1.04]"
                      />
                      <div className="mt-2 text-[13px] font-medium text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)]">
                        {photo.title}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-5">
              <div className="flex items-end justify-between border-b border-[var(--campus-border)] pb-3">
                <h2 className="type-card text-2xl text-[var(--campus-ink)]">Related Campus Events</h2>
                <Link to="/events" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">
                  All Events →
                </Link>
              </div>
              <div className="divide-y divide-[var(--campus-border)] border-b border-[var(--campus-border)]">
                {related.map((ev) => (
                  <Link key={ev.id} to={`/events/${ev.id}`} className="py-5 flex gap-4 items-center group">
                    <EditorialImage src={ev.image} alt={ev.imageAlt} className="w-[110px] sm:w-[140px] aspect-[16/10] shrink-0 rounded-[8px]" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[12px] font-medium text-[var(--campus-primary)] capitalize tabular-nums">
                        {ev.category} · {ev.campus} · {ev.dateDisplay}
                      </div>
                      <h3 className="type-card text-[18px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] mt-1">{ev.title}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
