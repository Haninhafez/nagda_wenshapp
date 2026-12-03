import React, { useState } from 'react';
import { ChevronLeftIcon, ReceiptTextIcon } from 'lucide-react';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { DriverNav } from '../driver/DriverNav';
import { EarningsBarChart } from '../earnings/EarningsBarChart';
import { EarningsTripDetailView } from '../earnings/EarningsTripDetailView';
import { CommissionStatementView } from '../earnings/CommissionStatementView';
import { SettleCommissionView } from '../earnings/SettleCommissionView';
import {
  COMMISSION_RATE,
  commissionTrips,
  earningsByPeriod,
  recentEarningsTrips,
  tripCommission,
  tripTotal,
  type EarningsPeriod,
  type EarningsTrip } from
'../../data/earnings';
import { earningsCopy } from '../../data/earningsCopy';
import type { ScreenProps } from '../../types/locale';

type View = {name: 'main';} | {name: 'detail';trip: EarningsTrip;} | {name: 'statement';} | {name: 'settle';};

const PERIODS: EarningsPeriod[] = ['today', 'week', 'month'];

export function EarningsScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = earningsCopy[locale];
  const t = c.earnings;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const [period, setPeriod] = useState<EarningsPeriod>('today');
  const [view, setView] = useState<View>({ name: 'main' });

  if (view.name === 'detail') {
    return <EarningsTripDetailView locale={locale} onLocaleChange={onLocaleChange} trip={view.trip} onBack={() => setView({ name: 'main' })} />;
  }
  if (view.name === 'statement') {
    return (
      <CommissionStatementView
        locale={locale}
        onLocaleChange={onLocaleChange}
        onBack={() => setView({ name: 'main' })}
        onPay={() => setView({ name: 'settle' })} />);


  }
  if (view.name === 'settle') {
    return <SettleCommissionView locale={locale} onLocaleChange={onLocaleChange} onBack={() => setView({ name: 'statement' })} />;
  }

  const data = earningsByPeriod[period];
  const commission = Math.round(data.total * COMMISSION_RATE);
  const net = data.total - commission;
  const due = commissionTrips.reduce((s, tr) => s + tripCommission(tr), 0);
  const chevron = <ChevronLeftIcon className={`h-4 w-4 text-text-secondary ${dir === 'ltr' ? 'rotate-180' : ''}`} aria-hidden />;

  const stats = [
  { label: t.trips, value: String(data.trips) },
  { label: t.net, value: c.money(net) },
  { label: t.commission, value: c.money(commission) }];


  return (
    <>
      <TopAppBar title={t.appBar} navigation="none" dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="flex-1 overflow-y-auto px-5 pb-6 pt-5">
        <div role="tablist" aria-label={t.periodsLabel} className="grid grid-cols-3 gap-1 rounded-full bg-surface p-1 shadow-card">
          {PERIODS.map((p) => {
            const active = p === period;
            return (
              <button
                key={p}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setPeriod(p)}
                className={`h-9 rounded-full text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                active ? 'bg-primary text-on-primary' : 'text-text-secondary hover:text-text'}`
                }>
                
                {t.periods[p]}
              </button>);

          })}
        </div>

        <section aria-live="polite" className="mt-4 rounded-2xl bg-surface p-4 shadow-card">
          <p className="text-sm text-text-secondary">{t.totalLabel} · {t.periods[period]}</p>
          <p className="mt-1 text-4xl font-extrabold text-text">{c.money(data.total)}</p>
          <div className="mt-5">
            <EarningsBarChart
              key={period}
              bars={data.bars}
              locale={locale}
              ariaLabel={t.chartLabel(t.periods[period])}
              highestLabel={t.highest}
              regularLabel={t.regular}
              formatValue={c.money} />
            
          </div>
        </section>

        <dl className="mt-3 grid grid-cols-3 gap-2">
          {stats.map((s) =>
          <div key={s.label} className="rounded-2xl bg-surface px-2 py-3 text-center shadow-card">
              <dt className="text-[11px] text-text-secondary">{s.label}</dt>
              <dd className="mt-0.5 text-sm font-extrabold text-text">{s.value}</dd>
            </div>
          )}
        </dl>

        <button
          type="button"
          onClick={() => setView({ name: 'statement' })}
          className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-surface p-4 text-start shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warning-light text-warning" aria-hidden>
            <ReceiptTextIcon className="h-5 w-5" />
          </span>
          <span className="flex-1">
            <span className="block text-sm font-bold text-text">{t.statement}</span>
            <span className="block text-xs text-text-secondary">{c.statement.dueLabel}: {c.money(due)}</span>
          </span>
          {chevron}
        </button>

        <h2 className="mb-2 mt-5 px-1 text-sm font-bold text-text-secondary">{t.recent}</h2>
        <ul className="overflow-hidden rounded-2xl bg-surface shadow-card">
          {recentEarningsTrips.map((tr, i) =>
          <li key={tr.id} className={i > 0 ? 'border-t border-border' : ''}>
              <button
              type="button"
              onClick={() => setView({ name: 'detail', trip: tr })}
              className="flex w-full items-center gap-3 p-4 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
              
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-text">
                    {tr.from[locale]} {dir === 'rtl' ? '←' : '→'} {tr.to[locale]}
                  </span>
                  <span className="block text-xs text-text-secondary">
                    {tr.date[locale]} · <bdi dir="ltr">{tr.time}</bdi>
                  </span>
                </span>
                <span className="text-base font-extrabold text-text">{c.money(tripTotal(tr))}</span>
                {chevron}
              </button>
            </li>
          )}
        </ul>
      </main>
      <DriverNav locale={locale} initialTab="earnings" />
    </>);

}