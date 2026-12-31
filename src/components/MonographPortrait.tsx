import { CityCampusId } from '../types';

interface MonographPortraitProps {
  initials: string;
  indexLabel: string;
  campus: CityCampusId;
  subtitle?: string;
  className?: string;
}

const CAMPUS_PLATE_STYLES: Record<CityCampusId, { bg: string; line: string; accent: string; ink: string }> = {
  bengaluru: { bg: '#EFE9DC', line: '#CFC4AE', accent: '#71634C', ink: '#302D27' },
  noida: { bg: '#E3ECFB', line: '#BDD0EE', accent: '#2457B5', ink: '#18376B' },
  pune: { bg: '#E4EDE2', line: '#C1D4BD', accent: '#35654A', ink: '#203E2C' },
  lucknow: { bg: '#F7E7DD', line: '#DEC0AE', accent: '#A34D35', ink: '#713625' },
};

/**
 * Editorial typographic portrait plate used for student showcase & mentor records
 * when verified real consented photography is not yet attached.
 * Avoids fabricating AI faces for named individuals.
 */
export function MonographPortrait({
  initials,
  indexLabel,
  campus,
  subtitle,
  className = '',
}: MonographPortraitProps) {
  const palette = CAMPUS_PLATE_STYLES[campus];

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden flex flex-col justify-between p-5 md:p-6 select-none transition-transform duration-300 ${className}`}
      style={{ backgroundColor: palette.bg }}
      aria-hidden="true"
    >
      {/* Subtle architectural hairlines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 300 400"
        preserveAspectRatio="none"
        fill="none"
      >
        <line x1="24" y1="0" x2="24" y2="400" stroke={palette.line} strokeWidth="0.75" opacity="0.6" />
        <line x1="276" y1="0" x2="276" y2="400" stroke={palette.line} strokeWidth="0.75" opacity="0.6" />
        <circle cx="150" cy="170" r="86" stroke={palette.line} strokeWidth="0.75" opacity="0.75" />
        <line x1="0" y1="170" x2="300" y2="170" stroke={palette.line} strokeWidth="0.5" opacity="0.4" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11.5px] font-medium capitalize tabular-nums" style={{ color: palette.accent }}>
        <span>{indexLabel}</span>
        <span>{campus}</span>
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center -mt-4">
        <span
          className="font-display text-6xl md:text-7xl font-bold tracking-[-0.03em] leading-none"
          style={{ color: palette.ink }}
        >
          {initials}
        </span>
        {subtitle && (
          <span className="mt-3 text-xs tracking-wide text-center opacity-80 max-w-[180px]" style={{ color: palette.accent }}>
            {subtitle}
          </span>
        )}
      </div>

      <div className="relative z-10 h-10" />
    </div>
  );
}
