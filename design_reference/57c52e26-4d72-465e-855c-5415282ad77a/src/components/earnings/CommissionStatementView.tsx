import React from 'react';
import { CalendarClockIcon, WalletIcon } from 'lucide-react';
import { Button } from '../Button';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { commissionTrips, tripCommission, tripTotal } from '../../data/earnings';
import { earningsCopy } from '../../data/earningsCopy';
import type { ScreenProps } from '../../types/locale';

interface CommissionStatementViewProps extends ScreenProps {
  onBack?: () => void;
  onPay?: () => void;
}

export function CommissionStatementView({ locale, onLocaleChange, onBack, onPay }: CommissionStatementViewProps) {
  const c = earningsCopy[locale];
  const t = c.statement;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const due = commissionTrips.reduce((s, tr) => s + tripCommission(tr), 0);

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={onBack ?? flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="flex min-h-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto px-5 pb-6 pt-5">
          <section className="rounded-2xl bg-primary p-5 text-on-primary">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <WalletIcon className="h-4 w-4" aria-hidden />
              {t.dueLabel}
            </div>
            <p className="mt-2 text-4xl font-extrabold">{c.money(due)}</p>
            <p className="mt-1 text-sm opacity-80">{t.dueNote}</p>
            <p className="mt-4 flex items-center gap-1.5 rounded-xl bg-surface px-3 py-2 text-xs font-bold text-primary">
              <CalendarClockIcon className="h-4 w-4" aria-hidden />
              {t.dueBy}
            </p>
          </section>

          <h2 className="mb-2 mt-6 px-1 text-sm font-bold text-text-secondary">{t.tripsTitle}</h2>
          <ul className="overflow-hidden rounded-2xl bg-surface shadow-card">
            {commissionTrips.map((tr, i) =>
            <li key={tr.id} className={`flex items-center gap-3 p-4 ${i > 0 ? 'border-t border-border' : ''}`}>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-text">
                    {tr.from[locale]} {dir === 'rtl' ? '←' : '→'} {tr.to[locale]}
                  </p>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    {tr.date[locale]} · {t.tripTotal} {c.money(tripTotal(tr))}
                  </p>
                </div>
                <div className="text-end">
                  <p className="text-[11px] text-text-secondary">{t.commission}</p>
                  <p className="text-base font-extrabold text-text">{c.money(tripCommission(tr))}</p>
                </div>
              </li>
            )}
          </ul>
        </div>

        <div className="shrink-0 border-t border-border bg-surface px-5 pb-6 pt-3 shadow-sheet">
          <Button variant="primary" size="lg" fullWidth onClick={onPay}>
            {t.pay} · {c.money(due)}
          </Button>
        </div>
      </main>
    </>);

}