import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../types';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery viewer: ${item.title}`}
      className="fixed inset-0 z-50 bg-[#0E1420]/96 text-white flex flex-col justify-between p-4 sm:p-8"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (delta > 50) onChangeIndex((activeIndex - 1 + items.length) % items.length);
        if (delta < -50) onChangeIndex((activeIndex + 1) % items.length);
        touchStartX.current = null;
      }}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-[13px] text-white/75 tabular-nums">
          <span>{activeIndex + 1} / {items.length}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span className="capitalize">{item.campus}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>{item.year}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery viewer"
          className="inline-flex items-center justify-center w-11 h-11 rounded-[8px] border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Frame */}
      <div
        className="flex-1 flex items-center justify-center gap-4 sm:gap-6 my-4 max-w-6xl w-full mx-auto min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
          aria-label="Previous photograph"
          className="hidden sm:inline-flex shrink-0 items-center justify-center w-11 h-11 rounded-[8px] border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="relative flex-1 h-full max-h-[68vh] flex items-center justify-center">
          <img
            src={item.image}
            alt={item.altText}
            referrerPolicy="no-referrer"
            className="max-h-full max-w-full object-contain rounded-[10px]"
          />
        </div>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          aria-label="Next photograph"
          className="hidden sm:inline-flex shrink-0 items-center justify-center w-11 h-11 rounded-[8px] border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Caption & Mobile Controls */}
      <div
        className="max-w-6xl w-full mx-auto border-t border-white/15 pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-1">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-white">{item.title}</h3>
          <p className="text-[13.5px] text-white/80 max-w-2xl">{item.caption}</p>
          <p className="text-[12px] text-white/55">
            {item.eventTitle} · {item.clubName}
            {item.isIllustrative ? ' · Illustrative photograph' : ''}
          </p>
        </div>

        <div className="flex sm:hidden items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photograph"
            className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-white/25 text-white text-sm cursor-pointer"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next photograph"
            className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-white/25 text-white text-sm cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
