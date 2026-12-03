import React, { useState } from 'react';
import { ChevronLeftIcon } from 'lucide-react';
import { Badge } from '../Badge';
import { ScheduledRequestCard } from '../ScheduledRequestCard';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { DriverNav } from '../driver/DriverNav';
import { ScheduledDetailsView } from '../driver/ScheduledDetailsView';
import { AcceptedScheduledCard } from '../scheduled/AcceptedScheduledCard';
import { acceptedScheduledRequest, scheduledCopy, scheduledRequests, type ScheduledRequest } from '../../data/scheduledRequests';
import type { ScreenProps } from '../../types/locale';

type Tab = 'available' | 'accepted';

export function ScheduledTabScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = scheduledCopy[locale];
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const [tab, setTab] = useState<Tab>('available');
  const [open, setOpen] = useState<{request: ScheduledRequest;counter: boolean;} | null>(null);

  if (open) {
    return (
      <ScheduledDetailsView
        locale={locale}
        onLocaleChange={onLocaleChange}
        request={open.request}
        defaultCounterOpen={open.counter}
        onBack={() => setOpen(null)} />);


  }

  const tabs: {value: Tab;label: string;}[] = [
  { value: 'available', label: t.tabs.available },
  { value: 'accepted', label: t.tabs.accepted }];


  return (
    <>
      <TopAppBar title={t.appBar} navigation="none" dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />

      <div role="tablist" aria-label={t.tabs.aria} className="flex shrink-0 gap-1 border-b border-border bg-surface px-4">
        {tabs.map((tb) => {
          const active = tb.value === tab;
          return (
            <button
              key={tb.value}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls={`sched-panel-${tb.value}`}
              onClick={() => setTab(tb.value)}
              className={`relative flex-1 py-3 text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${
              active ? 'text-primary' : 'text-text-secondary hover:text-text'}`
              }>
              
              {tb.label}
              {active && <span className="absolute inset-x-6 bottom-0 h-0.5 rounded-full bg-primary" aria-hidden />}
            </button>);

        })}
      </div>

      <main id={`sched-panel-${tab}`} role="tabpanel" className="flex-1 overflow-y-auto px-5 pb-6 pt-5">
        {tab === 'available' ?
        <ul className="flex flex-col gap-5">
            {scheduledRequests.map((r) =>
          <li key={r.id}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <Badge size="sm" variant="accentLight">{t.badge}</Badge>
                  <button
                type="button"
                onClick={() => setOpen({ request: r, counter: false })}
                className="inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-bold text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                
                    {t.openDetails}
                    <ChevronLeftIcon className={`h-4 w-4 ${dir === 'ltr' ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                </div>
                <div
              className="cursor-pointer"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest('button')) return;
                setOpen({ request: r, counter: false });
              }}>
              
                  <ScheduledRequestCard
                date={r.date[locale]}
                time={r.time[locale]}
                distanceKm={r.distanceKm}
                fare={r.fare}
                currency="EGP"
                locale="en-US"
                paused
                labels={t.cardLabels}
                dir={dir}
                onAccept={() => setOpen({ request: r, counter: false })}
                onCounterOffer={() => setOpen({ request: r, counter: true })} />
              
                </div>
              </li>
          )}
          </ul> :

        <AcceptedScheduledCard
          request={acceptedScheduledRequest}
          locale={locale}
          onOpen={() => setOpen({ request: acceptedScheduledRequest, counter: false })} />

        }
      </main>

      <DriverNav locale={locale} initialTab="scheduled" />
    </>);

}