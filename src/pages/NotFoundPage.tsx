import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="section-space editorial-container max-w-2xl space-y-6">
      <p className="text-[13px] font-medium text-[var(--campus-primary)]">404 · Page Not Found</p>
      <h1 className="type-page-title text-[var(--campus-ink)]">This page doesn't exist.</h1>
      <p className="text-[16px] leading-relaxed text-[var(--campus-body)]">
        The link may be outdated or removed. Explore one of PWIOI's active sections below.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center h-[48px] px-6 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] shadow-sm transition-colors"
        >
          Back to Home
        </Link>
        <Link
          to="/campuses"
          className="inline-flex items-center h-[48px] px-5 rounded-[8px] border border-[var(--campus-border)] bg-white text-[14px] font-medium text-[var(--campus-ink)] hover:border-[var(--campus-primary)]"
        >
          Explore Campuses
        </Link>
      </div>
    </div>
  );
}
