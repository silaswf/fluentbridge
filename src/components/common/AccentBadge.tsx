/**
 * @file src/components/common/AccentBadge.tsx
 * @description Pílula compacta de sotaque regional sem emoji de bandeira Unicode (evita duplicação visual tipo "IN IN" no Windows).
 * @exports AccentBadge
 */
import { Globe2 } from 'lucide-react';

interface AccentBadgeProps {
  label: string;
  regionPt?: string;
  className?: string;
}

export function AccentBadge({ label, regionPt, className = '' }: AccentBadgeProps) {
  const shortCode = label.trim().toUpperCase();
  return (
    <span
      title={regionPt ? `Sotaque: ${regionPt}` : shortCode}
      className={`inline-flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700 ${className}`}
    >
      <Globe2 className="h-3 w-3 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
      <span>{shortCode}</span>
    </span>
  );
}
