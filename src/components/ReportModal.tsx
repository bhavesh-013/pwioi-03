import { Download, Printer, X } from 'lucide-react';
import { PRD_BASELINES } from '../data/campusData';
import { formatCohortLabel } from '../config/site';
import { StudentShowcaseItem } from '../types';

interface ReportModalProps {
  open: boolean;
  onClose: () => void;
  records: StudentShowcaseItem[];
}

export function ReportModal({ open, onClose, records }: ReportModalProps) {
  if (!open) return null;

  const handleDownloadCSV = () => {
    const header = ['Name', 'School', 'Campus', 'Cohort', 'Status', 'Role', 'Organization', 'Skills', 'Record Type'];
    const rows = records
      .filter((r) => r.hasConsent)
      .map((r) => [
        r.name,
        r.school,
        r.campus,
        formatCohortLabel(r.graduationYear) ?? '',
        r.status,
        r.role,
        r.organization,
        r.skills.join('; '),
        r.isIllustrativeRecord ? 'Sample Cohort Record' : 'Verified',
      ]);
    const csv = [header, ...rows]
      .map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pwioi-placement-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Download Placement Reports Sheet"
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-xl rounded-[12px] surface-card border border-[var(--campus-border)] p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--campus-border)] pb-4">
          <div>
            <p className="text-[13px] font-semibold text-[var(--campus-primary)]">
              Reports Sheet
            </p>
            <h2 className="font-display text-2xl font-bold text-[var(--campus-ink)] mt-1">
              PWIOI Outcomes Summary
            </h2>
            <p className="text-xs text-[var(--campus-body)] mt-1">
              Updated {PRD_BASELINES.reportsUpdatedAt} · Aggregate outcomes only (individual compensation details remain private).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close report modal"
            className="w-10 h-10 inline-flex items-center justify-center rounded-[8px] text-[var(--campus-body)] hover:bg-[var(--campus-bg-soft)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-b border-[var(--campus-border)] pb-5 tabular-nums">
          <div>
            <div className="font-display text-2xl font-semibold text-[var(--campus-ink)]">{PRD_BASELINES.showcaseTotal}</div>
            <div className="text-xs text-[var(--campus-body)]">Showcase Profiles</div>
          </div>
          <div>
            <div className="font-display text-2xl font-semibold text-[var(--campus-ink)]">{PRD_BASELINES.internshipsSOT + PRD_BASELINES.internshipsSOM}</div>
            <div className="text-xs text-[var(--campus-body)]">Active Internships</div>
          </div>
          <div>
            <div className="font-display text-2xl font-semibold text-[var(--campus-ink)]">{PRD_BASELINES.placedSOT + PRD_BASELINES.placedSOM}</div>
            <div className="text-xs text-[var(--campus-body)]">Full-Time Placed (SOT)</div>
          </div>
        </div>

        <p className="text-[13.5px] leading-relaxed text-[var(--campus-body)]">
          Exporting currently filtered records ({records.length} rows). Sample cohort records in this preview represent student outcomes across campuses.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleDownloadCSV}
            className="flex-1 inline-flex items-center justify-center gap-2 h-[48px] px-5 rounded-[8px] text-[14px] font-semibold bg-[var(--campus-accent)] hover:bg-[var(--campus-accent-hover)] text-[var(--campus-accent-ink)] shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 h-[48px] px-5 rounded-[8px] text-[14px] font-medium border border-[var(--campus-border)] text-[var(--campus-ink)] hover:bg-[var(--campus-bg-soft)] cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}
