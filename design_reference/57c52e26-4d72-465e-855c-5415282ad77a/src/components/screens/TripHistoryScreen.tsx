import React, { useState } from 'react';
import { CalendarIcon } from 'lucide-react';
import { Chip } from '../Chip';
import { EmptyState } from '../EmptyState';
import { StatusChip } from '../StatusChip';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { tripHistory } from '../../data/tripHistory';
import { driverSupportCopy } from '../../data/driverSupportCopy';
import type { ScreenProps } from '../../types/locale';

type Filter = 'all' | 'completed' | 'cancelled';

export function TripHistoryScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = driverSupportCopy[locale].history;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [filter, setFilter] = useState<Filter>('all');

  const trips = filter === 'all' ? tripHistory : tripHistory.filter((tr) => tr.status === filter);
  const earnings = trips.filter((tr) => tr.status === 'completed').reduce((s, tr) => s + tr.fare, 0);
  const filters: Filter[] = ['all', 'completed', 'cancelled'];

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />

      <div className="shrink-0 border-b border-border bg-surface px-5 py-3">
        <div role="radiogroup" aria-label={t.filtersLabel} className="flex gap-2">
          {filters.map((f) => {
            const active = f === filter;
            return (
              <Chip key={f} role="radio" aria-checked={active} selected={active} onClick={() => setFilter(f)}>
                {t.filters[f]}
              </Chip>);

          })}
        </div>
      </div>

      <main className="flex flex-1 flex-col overflow-y-auto px-5 pb-6 pt-5">
        <div className="mb-4 flex items-center justify-between rounded-2xl bg-primary px-4 py-3 text-on-primary">
          <span className="text-sm font-semibold">{t.trips(trips.length)}</span>
          <span className="text-sm">
            {t.earnings}: <span className="text-base font-extrabold">{t.fare(earnings)}</span>
          </span>
        </div>

        {trips.length === 0 ?
        <div className="flex flex-1 items-center justify-center">
            <EmptyState variant="no-history" title={t.emptyTitle} description={t.emptyBody} dir={dir} />
          </div> :

        <ul className="flex flex-col gap-3">
            {trips.map((tr) => {
            const done = tr.status === 'completed';
            return (
              <li key={tr.id} className="rounded-2xl bg-surface p-4 shadow-card">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs text-text-secondary">
                      <CalendarIcon className="h-3.5 w-3.5 text-primary" aria-hidden />
                      {tr.date[locale]} · <bdi dir="ltr">{tr.time}</bdi>
                    </span>
                    <StatusChip status={done ? 'approved' : 'rejected'} label={done ? t.completed : t.cancelled} size="sm" dir={dir} />
                  </div>

                  <div className="mt-3 flex items-stretch gap-3">
                    <div className="flex flex-col items-center py-1" aria-hidden>
                      <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                      <span className="my-1 w-0.5 flex-1 rounded-full bg-divider" />
                      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-text">
                        <span className="sr-only">{t.from} </span>
                        {tr.from[locale]}
                      </p>
                      <p className="truncate text-sm font-semibold text-text">
                        <span className="sr-only">{t.to} </span>
                        {tr.to[locale]}
                      </p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <span className={`text-lg font-extrabold ${done ? 'text-text' : 'text-text-subtle'}`}>
                        {done ? t.fare(tr.fare) : t.noFare}
                      </span>
                      <span className="text-xs text-text-secondary">
                        {tr.distanceKm} {locale === 'ar' ? 'كم' : 'km'} · <bdi dir="ltr">{tr.id}</bdi>
                      </span>
                    </div>
                  </div>
                </li>);

          })}
          </ul>
        }
      </main>
    </>);

}