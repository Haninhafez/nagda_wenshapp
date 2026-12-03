import React from 'react';
import { BellIcon, CalendarIcon, ChevronLeftIcon, NavigationIcon } from 'lucide-react';
import { Badge } from '../Badge';
import { StatusChip } from '../StatusChip';
import { scheduledCopy, type ScheduledRequest } from '../../data/scheduledRequests';
import type { Locale } from '../../types/locale';

interface AcceptedScheduledCardProps {
  request: ScheduledRequest;
  locale: Locale;
  onOpen: () => void;
}

export function AcceptedScheduledCard({ request, locale, onOpen }: AcceptedScheduledCardProps) {
  const t = scheduledCopy[locale];
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-full rounded-2xl bg-surface p-4 text-start shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
      
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge size="sm" variant="accentLight">{t.badge}</Badge>
          <StatusChip status="approved" size="sm" dir={dir} />
        </div>
        <ChevronLeftIcon className={`h-5 w-5 text-text-secondary ${dir === 'ltr' ? 'rotate-180' : ''}`} aria-hidden />
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-text">{t.service}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-text-secondary">
            <CalendarIcon className="h-4 w-4 text-primary" aria-hidden />
            {request.date[locale]}{locale === 'ar' ? '، ' : ', '}<bdi dir="ltr">{request.time[locale]}</bdi>
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-text-secondary">
            <NavigationIcon className="h-4 w-4 text-primary" aria-hidden />
            {t.away(request.distanceKm)}
          </p>
        </div>
        <p className="text-xl font-extrabold text-text">{t.fare(request.fare)}</p>
      </div>

      <p className="mt-3 flex items-center gap-2 rounded-xl bg-primary-light px-3 py-2 text-sm font-semibold text-primary">
        <BellIcon className="h-4 w-4 shrink-0" aria-hidden />
        {t.reminder}
      </p>
    </button>);

}