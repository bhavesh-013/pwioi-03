import { useMemo, useState } from 'react';
import { useCampus } from '../context/CampusContext';
import { usePublishing } from '../context/PublishingContext';
import { GalleryItem } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';

interface GalleryPageProps {
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

export function GalleryPage({ onOpenLightbox }: GalleryPageProps) {
  const { activeCampus, setActiveCampus } = useCampus();
  const { gallery } = usePublishing();
  const [yearFilter, setYearFilter] = useState<'ALL' | number>('ALL');
  const [eventFilter, setEventFilter] = useState<string>('ALL');

  const years = useMemo(() => Array.from(new Set(gallery.map((g) => g.year))).sort((a, b) => b - a), [gallery]);
  const eventNames = useMemo(() => Array.from(new Set(gallery.map((g) => g.eventTitle))), [gallery]);

  const filtered = useMemo(() => {
    return gallery.filter((g) => {
      if (activeCampus !== 'all' && g.campus !== activeCampus) return false;
      if (yearFilter !== 'ALL' && g.year !== yearFilter) return false;
      if (eventFilter !== 'ALL' && g.eventTitle !== eventFilter) return false;
      return true;
    });
  }, [gallery, activeCampus, yearFilter, eventFilter]);

  return (
    <div className="min-h-screen text-white campus-transition" style={{ backgroundColor: 'var(--campus-dark)' }}>
      <section className="section-space border-b border-white/12">
        <div className="editorial-container space-y-6">
          <Breadcrumbs inverted items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
          <div className="space-y-3 max-w-3xl">
            <p className="text-[13px] font-medium" style={{ color: 'var(--campus-sky)' }}>
              Campus Memories & Gallery · {filtered.length} Frames
            </p>
            <h1 className="type-page-title text-white">Beyond the classroom.</h1>
            <p className="text-[15.5px] leading-relaxed" style={{ color: 'var(--campus-on-dark-muted)' }}>
              Filter by campus, event, or year. Select any photograph to view it full-screen with captions and notes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <select aria-label="Filter gallery by event" value={eventFilter} onChange={(e) => setEventFilter(e.target.value)} className="h-[44px] px-3 rounded-[8px] bg-white/10 border border-white/25 text-white text-[13.5px]">
              <option value="ALL" className="text-slate-900">All Events</option>
              {eventNames.map((ev) => <option key={ev} value={ev} className="text-slate-900">{ev}</option>)}
            </select>

            <select aria-label="Filter gallery by year" value={String(yearFilter)} onChange={(e) => setYearFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))} className="h-[44px] px-3 rounded-[8px] bg-white/10 border border-white/25 text-white text-[13.5px]">
              <option value="ALL" className="text-slate-900">All Years</option>
              {years.map((yr) => <option key={yr} value={yr} className="text-slate-900">{yr}</option>)}
            </select>

            {(activeCampus !== 'all' || yearFilter !== 'ALL' || eventFilter !== 'ALL') && (
              <button
                type="button"
                onClick={() => { setActiveCampus('all'); setYearFilter('ALL'); setEventFilter('ALL'); }}
                className="h-[44px] px-4 rounded-[8px] border border-white/30 text-white text-[13.5px] hover:bg-white/10 cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container">
          {filtered.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-lg text-white/85">No photographs match your selected filters.</p>
              <button type="button" onClick={() => { setActiveCampus('all'); setYearFilter('ALL'); setEventFilter('ALL'); }} className="h-[46px] px-5 rounded-[8px] bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] text-sm font-semibold cursor-pointer">
                View All Photographs
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
              {filtered.map((item, idx) => (
                <button key={item.id} type="button" onClick={() => onOpenLightbox(filtered, idx)} className="text-left group cursor-pointer">
                  <EditorialImage src={item.image} alt={item.altText} className={`${item.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'} w-full rounded-[10px]`} imgClassName="group-hover:scale-[1.04]" />
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="type-card text-[17px] text-white">{item.title}</h2>
                      <span className="text-[12px] capitalize shrink-0" style={{ color: 'var(--campus-sky)' }}>{item.campus}</span>
                    </div>
                    <p className="text-[12.5px]" style={{ color: 'var(--campus-on-dark-muted)' }}>{item.eventTitle} · {item.year}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
