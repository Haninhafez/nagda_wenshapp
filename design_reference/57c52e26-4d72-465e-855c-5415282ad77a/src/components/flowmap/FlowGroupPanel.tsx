import React from 'react';
import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, GitBranchIcon } from 'lucide-react';
import { FlowThumb } from './FlowThumb';
import { useFlow } from '../frames/FlowContext';
import { flowGroups, flowMapCopy, type FlowGroup } from '../../data/flowMap';
import type { Locale } from '../../types/locale';

const PER_ROW = 4;

interface FlowGroupPanelProps {
  group: FlowGroup;
  index: number;
  locale: Locale;
}

export function FlowGroupPanel({ group, index, locale }: FlowGroupPanelProps) {
  const t = flowMapCopy[locale];
  const flow = useFlow();
  const Arrow = locale === 'ar' ? ArrowLeftIcon : ArrowRightIcon;
  const rows: (typeof group.main)[] = [];
  for (let i = 0; i < group.main.length; i += PER_ROW) rows.push(group.main.slice(i, i + PER_ROW));
  const next = group.next ? flowGroups.find((g) => g.id === group.next) : undefined;
  const count = group.main.length + group.branches.length;

  return (
    <section aria-labelledby={`flow-group-${group.id}`} className="flex min-h-0 flex-col rounded-2xl bg-surface p-5 shadow-card">
      <header className="mb-3 flex items-center gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary" aria-hidden>
          {index + 1}
        </span>
        <h3 id={`flow-group-${group.id}`} className="flex-1 text-base font-bold text-text">{group.title[locale]}</h3>
        <span className="text-xs font-semibold text-text-secondary">{t.screens(count)}</span>
      </header>

      <ol className="flex flex-col gap-1" aria-label={t.legendMain}>
        {rows.map((row, r) =>
        <li key={r} className="flex flex-col">
            <div className="flex items-start">
              {row.map((node, i) =>
            <React.Fragment key={node.id}>
                  {i > 0 && <Arrow className="mt-[38px] h-4 w-4 shrink-0 text-primary" aria-hidden />}
                  <FlowThumb node={node} locale={locale} openLabel={t.open(node.label[locale])} onOpen={() => flow.go(node.id)} />
                </React.Fragment>
            )}
            </div>
            {r < rows.length - 1 &&
          <div className="flex justify-end pe-[30px]" aria-hidden>
                <ArrowDownIcon className="h-4 w-4 text-primary" />
              </div>
          }
          </li>
        )}
      </ol>

      {group.branches.length > 0 &&
      <div className="mt-3 border-t border-dashed border-divider pt-3">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-text-secondary">
            <GitBranchIcon className="h-3.5 w-3.5" aria-hidden />
            {group.branchLabel[locale]}
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {group.branches.map((node) => {
            const Icon = node.icon;
            return (
              <li key={node.id}>
                  <button
                  type="button"
                  onClick={() => flow.go(node.id)}
                  aria-label={t.open(node.label[locale])}
                  className="inline-flex h-7 items-center gap-1.5 rounded-full border border-dashed border-divider bg-background px-2.5 text-[11px] font-semibold text-text transition-colors hover:border-accent hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  
                    <Icon className="h-3.5 w-3.5 text-primary" aria-hidden />
                    {node.label[locale]}
                  </button>
                </li>);

          })}
          </ul>
        </div>
      }

      {next &&
      <button
        type="button"
        onClick={() => flow.go(next.main[0].id)}
        className="mt-auto inline-flex items-center gap-1.5 self-start rounded-full bg-accent-light px-3 py-1 text-xs font-bold text-text transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        
          {t.continues}: {next.title[locale]}
          <Arrow className="h-3.5 w-3.5 text-accent" aria-hidden />
        </button>
      }
    </section>);

}