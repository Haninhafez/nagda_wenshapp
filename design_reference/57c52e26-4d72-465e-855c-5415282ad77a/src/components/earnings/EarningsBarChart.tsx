import React from 'react';
import { motion } from 'framer-motion';
import type { EarningsBar } from '../../data/earnings';
import type { Locale } from '../../types/locale';

interface EarningsBarChartProps {
  bars: EarningsBar[];
  locale: Locale;
  ariaLabel: string;
  highestLabel: string;
  regularLabel: string;
  formatValue: (n: number) => string;
}

/** Div-based bar chart: highest bar in --accent, the rest in --primary. */
export function EarningsBarChart({ bars, locale, ariaLabel, highestLabel, regularLabel, formatValue }: EarningsBarChartProps) {
  const max = Math.max(...bars.map((b) => b.value), 1);

  return (
    <figure aria-label={ariaLabel}>
      <div className="flex h-36 items-end gap-2" aria-hidden>
        {bars.map((b, i) => {
          const isMax = b.value === max;
          const pct = b.value === 0 ? 3 : Math.max(b.value / max * 100, 8);
          return (
            <div key={`${b.label.en}-${i}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <motion.div
                className={`w-full max-w-[36px] rounded-t-lg ${b.value === 0 ? 'bg-border' : isMax ? 'bg-accent' : 'bg-primary'}`}
                initial={{ height: 0 }}
                animate={{ height: `${pct}%` }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.04 }} />
              
              <span className="text-[11px] font-semibold text-text-secondary">{b.label[locale]}</span>
            </div>);

        })}
      </div>
      <figcaption className="mt-3 flex items-center justify-center gap-4 text-xs text-text-secondary">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-accent" aria-hidden />
          {highestLabel}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-primary" aria-hidden />
          {regularLabel}
        </span>
      </figcaption>
      <ul className="sr-only">
        {bars.map((b, i) =>
        <li key={i}>
            {b.label[locale]}: {formatValue(b.value)}
          </li>
        )}
      </ul>
    </figure>);

}