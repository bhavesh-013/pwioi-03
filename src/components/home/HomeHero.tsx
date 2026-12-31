import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CampusInfo } from '../../types';
import { CAMPUS_MEDIA, HERO_VIDEOS } from '../../data/media';

interface HomeHeroProps {
  activeCampus: 'all' | 'bengaluru' | 'noida' | 'pune' | 'lucknow';
  activeCampusInfo: CampusInfo | null;
}

const HEADING_TEXT = 'Learn. Build. Stand out.';
const HEADING_WORDS = HEADING_TEXT.split(' ');

export function HomeHero({ activeCampus, activeCampusInfo }: HomeHeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [canHoverPointer, setCanHoverPointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  const [isPaused, setIsPaused] = useState<boolean>(() => prefersReducedMotion);
  const [userStartedInReducedMotion, setUserStartedInReducedMotion] = useState<boolean>(false);
  const [videoReady, setVideoReady] = useState<boolean>(false);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);

  const campusVideo = HERO_VIDEOS.byCampus[activeCampus] ?? HERO_VIDEOS.default;
  const posterImage = activeCampusInfo ? activeCampusInfo.image : CAMPUS_MEDIA.heroCollaboration;
  const posterAlt = activeCampusInfo
    ? activeCampusInfo.imageAlt
    : 'Students collaborating and building projects across PW Institute of Innovation campuses.';

  const showLiveVideo = (!prefersReducedMotion || userStartedInReducedMotion) && !videoFailed;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');

    const onMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) {
        setIsPaused(true);
        setUserStartedInReducedMotion(false);
      }
    };
    const onPointerChange = (e: MediaQueryListEvent) => {
      setCanHoverPointer(e.matches);
    };

    motionMq.addEventListener('change', onMotionChange);
    pointerMq.addEventListener('change', onPointerChange);
    return () => {
      motionMq.removeEventListener('change', onMotionChange);
      pointerMq.removeEventListener('change', onPointerChange);
    };
  }, []);

  // Reset transition readiness cleanly whenever the resolved video asset changes
  useEffect(() => {
    setVideoReady(Boolean(videoRef.current && videoRef.current.readyState >= 2));
    setVideoFailed(false);
  }, [campusVideo.mp4]);

  // Keep <video> element play/pause state synchronized cleanly
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !showLiveVideo) return;

    if (vid.readyState >= 2) {
      setVideoReady(true);
    }

    if (isPaused) {
      vid.pause();
    } else {
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Browser blocked autoplay silently; poster image remains visible underneath
        });
      }
    }
  }, [isPaused, showLiveVideo, campusVideo.mp4]);

  const resetLetterScales = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    for (const el of letterRefs.current) {
      if (el) {
        el.style.transform = 'scale(1)';
        el.style.zIndex = '1';
      }
    }
  }, []);

  // Clear transforms when accessibility/pointer mode disables interactive scaling
  useEffect(() => {
    if (prefersReducedMotion || !canHoverPointer) {
      resetLetterScales();
    }
  }, [prefersReducedMotion, canHoverPointer, resetLetterScales]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleHeadingPointerMove = (e: React.PointerEvent<HTMLHeadingElement>) => {
    if (prefersReducedMotion || !canHoverPointer || e.pointerType !== 'mouse') return;

    const pointerX = e.clientX;
    const pointerY = e.clientY;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const radius = 124;
      const deadZone = 12;

      for (const el of letterRefs.current) {
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = pointerX - centerX;
        const dy = (pointerY - centerY) * 0.68;
        const distance = Math.hypot(dx, dy);

        const normalized = Math.max(0, 1 - Math.max(0, distance - deadZone) / radius);
        const scale = 1 + 0.4 * Math.pow(normalized, 1.85);

        el.style.transform = `scale(${scale.toFixed(3)})`;
        el.style.zIndex = scale > 1.06 ? '2' : '1';
      }
    });
  };

  const togglePlayback = () => {
    if (prefersReducedMotion && isPaused) {
      setUserStartedInReducedMotion(true);
    }
    setIsPaused((prev) => !prev);
  };

  let globalCharIndex = 0;

  return (
    <section
      aria-label="Hero showcase"
      className="relative w-full h-[calc(100svh-100px)] lg:h-[calc(100svh-110px)] min-h-[500px] overflow-hidden bg-[#1B3A6A] flex items-center justify-center"
    >
      {/* Fallback / Reduced-Motion Campus Poster Layer */}
      <img
        key={posterImage}
        src={posterImage}
        alt={posterAlt}
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
      />

      {/* Full-Bleed Compressed Campus Video Layer */}
      {showLiveVideo && (
        <video
          ref={videoRef}
          key={campusVideo.mp4}
          autoPlay={!isPaused}
          muted
          loop
          playsInline
          preload="auto"
          poster={posterImage}
          aria-hidden="true"
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 pointer-events-none ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={campusVideo.mp4} type="video/mp4" />
          {campusVideo.fallbackMp4 ? <source src={campusVideo.fallbackMp4} type="video/mp4" /> : null}
        </video>
      )}

      {/* Uniform ~45% Dark Overlay for Text Readability */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/45 pointer-events-none" />

      {/* Center-Aligned Hero Content */}
      <div className="relative z-10 editorial-container flex flex-col items-center justify-center text-center py-8 sm:py-12">
        <p className="text-[13px] sm:text-[14px] font-semibold tracking-[0.02em] text-[#FFD990] mb-3 sm:mb-4">
          {activeCampusInfo
            ? `${activeCampusInfo.name} Campus · ${activeCampusInfo.regionLabel}`
            : 'PW Institute of Innovation · Four Campuses. One Community.'}
        </p>

        <h1
          aria-label={HEADING_TEXT}
          onPointerMove={handleHeadingPointerMove}
          onPointerLeave={resetLetterScales}
          onPointerCancel={resetLetterScales}
          className="font-display font-extrabold text-white tracking-[-0.025em] leading-[1.06] py-2 px-3 max-w-6xl"
          style={{
            fontSize: 'clamp(2.5rem, 6.25vw, 5.75rem)',
            textShadow: '0 2px 18px rgba(0, 0, 0, 0.28)',
          }}
        >
          <span
            aria-hidden="true"
            className="inline-flex flex-wrap items-center justify-center gap-x-[0.27em] gap-y-1.5"
          >
            {HEADING_WORDS.map((word, wordIdx) => (
              <span key={`${word}-${wordIdx}`} className="inline-flex whitespace-nowrap">
                {Array.from(word).map((char) => {
                  const idx = globalCharIndex++;
                  return (
                    <span
                      key={`${wordIdx}-${idx}`}
                      ref={(el) => {
                        letterRefs.current[idx] = el;
                      }}
                      className="inline-block will-change-transform select-none px-[0.022em]"
                      style={{
                        transform: 'scale(1)',
                        transformOrigin: 'center center',
                        transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
            ))}
          </span>
        </h1>

        <p
          className="mt-4 sm:mt-5 text-[15.5px] sm:text-[17px] leading-relaxed text-white/95 max-w-xl mx-auto"
          style={{ textShadow: '0 1px 10px rgba(0, 0, 0, 0.35)' }}
        >
          {activeCampusInfo
            ? activeCampusInfo.summary
            : 'Hands-on technology and management education across Bengaluru, Noida, Pune, and Lucknow.'}
        </p>

        <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/campuses"
            className="inline-flex items-center justify-center gap-2 h-[48px] px-6 rounded-[10px] text-[14.5px] font-semibold shadow-sm transition-all duration-200 hover:brightness-95 whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--campus-accent)',
              color: 'var(--campus-accent-ink)',
            }}
          >
            <span>Explore Campuses</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            to="/academics"
            className="inline-flex items-center justify-center gap-2 h-[48px] px-6 rounded-[10px] border border-white/75 bg-black/25 backdrop-blur-xs text-white text-[14.5px] font-medium hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Curriculum</span>
          </Link>
        </div>
      </div>

      {/* Accessible Background Video Pause/Play Control */}
      {!videoFailed && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-pressed={isPaused}
          aria-label={isPaused ? 'Play background campus video' : 'Pause background campus video'}
          className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-[10px] bg-black/55 hover:bg-black/75 border border-white/30 text-white text-[12.5px] font-medium backdrop-blur-xs cursor-pointer transition-colors whitespace-nowrap"
        >
          {isPaused ? (
            <>
              <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Play video</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Pause video</span>
            </>
          )}
        </button>
      )}
    </section>
  );
}
