import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  backTo?: string;
  backLabel?: string;
  inverted?: boolean;
}

export function Breadcrumbs({ items, backTo, backLabel, inverted = false }: BreadcrumbsProps) {
  const navigate = useNavigate();

  const linkClass = inverted
    ? 'text-white/70 hover:text-white transition-colors'
    : 'text-[var(--campus-body)] hover:text-[var(--campus-ink)] transition-colors';
  const currentClass = inverted ? 'text-white font-medium' : 'text-[var(--campus-ink)] font-medium';
  const sepClass = inverted ? 'text-white/40' : 'text-[var(--campus-border)]';

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className={`w-3.5 h-3.5 ${sepClass}`} aria-hidden="true" />}
              {item.to && !isLast ? (
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              ) : (
                <span className={currentClass} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </span>
          );
        })}
      </nav>

      {backTo ? (
        <Link
          to={backTo}
          className={`inline-flex items-center gap-1.5 text-[13px] font-medium ${linkClass}`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {backLabel ?? 'Back'}
        </Link>
      ) : backLabel ? (
        <button
          type="button"
          onClick={() => navigate(-1)}
          className={`inline-flex items-center gap-1.5 text-[13px] font-medium cursor-pointer ${linkClass}`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {backLabel}
        </button>
      ) : null}
    </div>
  );
}
