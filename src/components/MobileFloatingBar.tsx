import React from 'react';
import { ArrowDown } from 'lucide-react';
import { calculateTotals, formatBRL, type SelectionState } from '../utils/pricing';

interface MobileFloatingBarProps {
  selection: SelectionState;
}

export const MobileFloatingBar: React.FC<MobileFloatingBarProps> = ({ selection }) => {
  const totals = calculateTotals(selection);
  if (totals.items.length === 0) return null;

  const summaryParts: string[] = [];
  if (totals.oneTimeCents > 0) summaryParts.push(formatBRL(totals.oneTimeCents));
  if (totals.monthlyCents > 0) summaryParts.push(`${formatBRL(totals.monthlyCents)}/mês`);

  return (
    <div
      data-testid="mobile-floating-bar"
      className="md:hidden fixed bottom-2.5 inset-x-3 z-40"
    >
      <a
        href="#minha-solicitacao"
        className="flex items-center justify-between gap-3 w-full px-3.5 py-2 min-h-[44px] rounded-xl bg-petrol-deep text-ivory shadow-lg border border-copper/60"
      >
        <div className="min-w-0">
          <span className="block text-xs font-semibold truncate">
            Ver minha solicitação ({totals.items.length}) ·{' '}
            <span className="text-copper-soft tabular-nums">{summaryParts.join(' + ')}</span>
          </span>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-copper text-ivory text-xs font-semibold shrink-0 whitespace-nowrap">
          <span>Revisar</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
};
