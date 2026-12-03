import React from 'react';
import { BanknoteIcon, CalendarIcon, InfoIcon } from 'lucide-react';
import { Badge } from '../Badge';
import { Divider } from '../Divider';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { COMMISSION_RATE, recentEarningsTrips, tripCommission, tripTotal, type EarningsTrip } from '../../data/earnings';
import { earningsCopy } from '../../data/earningsCopy';
import type { ScreenProps } from '../../types/locale';

interface EarningsTripDetailViewProps extends ScreenProps {
  trip?: EarningsTrip;
  onBack?: () => void;
}

export function EarningsTripDetailView({ locale, onLocaleChange, trip = recentEarningsTrips[0], onBack }: EarningsTripDetailViewProps) {
  const c = earningsCopy[locale];
  const t = c.detail;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const total = tripTotal(trip);
  const commission = tripCommission(trip);
  const net = total - commission;

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={onBack ?? flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 pb-6 pt-5">
        <section className="rounded-2xl bg-surface p-4 shadow-card">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-text">
              <CalendarIcon className="h-4 w-4 text-primary" aria-hidden />
              {trip.date[locale]} · <bdi dir="ltr">{trip.time}</bdi>
            </span>
            <span className="text-xs text-text-secondary">
              {t.trip} <bdi dir="ltr" className="font-semibold">{trip.id}</bdi>
            </span>
          </div>

          <Divider spacing="md" />

          <h2 className="mb-3 text-xs font-semibold text-text-secondary">{t.route}</h2>
          <div className="flex items-stretch gap-3">
            <div className="flex flex-col items-center py-1" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <span className="my-1 w-0.5 flex-1 rounded-full bg-divider" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            </div>
            <div className="flex flex-1 flex-col gap-3">
              <p className="text-sm font-semibold text-text"><span className="sr-only">{t.from} </span>{trip.from[locale]}</p>
              <p className="text-sm font-semibold text-text"><span className="sr-only">{t.to} </span>{trip.to[locale]}</p>
            </div>
            <span className="self-center text-sm font-bold text-text-secondary">{c.km(trip.distanceKm)}</span>
          </div>
        </section>

        <section aria-labelledby="breakdown-title" className="rounded-2xl bg-surface p-4 shadow-card">
          <h2 id="breakdown-title" className="mb-3 text-base font-bold text-text">{t.breakdown}</h2>
          <dl className="flex flex-col gap-3">
            <Row label={t.fare} value={c.money(trip.fare)} />
            <Row label={t.supplies} value={c.money(trip.supplies)} />
            <Row label={t.total} value={c.money(total)} strong />
            <Row label={t.commission(COMMISSION_RATE * 100)} value={`− ${c.money(commission)}`} muted />
          </dl>
          <Divider spacing="md" dashed tone="strong" />
          <div className="flex items-baseline justify-between">
            <span className="text-base font-bold text-text">{t.net}</span>
            <span className="text-3xl font-extrabold text-text">{c.money(net)}</span>
          </div>
        </section>

        <div className="flex items-center justify-between rounded-2xl bg-surface p-4 shadow-card">
          <span className="text-sm text-text-secondary">{t.payment}</span>
          <Badge variant="neutral" icon={<BanknoteIcon />}>{t.cash}</Badge>
        </div>

        <p className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary">
          <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          {t.cashNote}
        </p>
      </main>
    </>);

}

function Row({ label, value, strong, muted }: {label: string;value: string;strong?: boolean;muted?: boolean;}) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-sm text-text-secondary">{label}</dt>
      <dd className={`text-sm ${strong ? 'font-extrabold text-text' : muted ? 'font-bold text-error' : 'font-bold text-text'}`}>
        <bdi>{value}</bdi>
      </dd>
    </div>);

}