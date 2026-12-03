import React, { useState } from 'react';
import { BanknoteIcon, CheckIcon, InfoIcon, ReceiptTextIcon } from 'lucide-react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Divider } from '../Divider';
import { StatusChip } from '../StatusChip';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { ResultPanel } from '../trip/ResultPanel';
import { tripEndCopy, tripEndSample } from '../../data/tripEndCopy';
import type { ScreenProps } from '../../types/locale';

export function InvoiceScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = tripEndCopy[locale];
  const t = c.invoice;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [status, setStatus] = useState<'due' | 'confirming' | 'paid'>('due');
  const total = tripEndSample.fare + tripEndSample.supplies;

  const confirm = () => {
    setStatus('confirming');
    window.setTimeout(() => {
      setStatus('paid');
      window.setTimeout(() => flow.go('rateClient'), 1000);
    }, 1000);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="flex flex-1 flex-col px-5 pb-6 pt-5">
        {status === 'paid' ?
        <ResultPanel
          icon={<CheckIcon strokeWidth={3} />}
          tone="success"
          title={t.paidTitle}
          body={t.paidBody(total)}>
          
            <StatusChip status="approved" label={t.paidChip} dir={dir} className="mt-4" />
          </ResultPanel> :

        <>
            <section aria-labelledby="invoice-title" className="rounded-2xl bg-surface p-5 shadow-card">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary" aria-hidden>
                  <ReceiptTextIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2 id="invoice-title" className="text-base font-bold text-text">{t.title}</h2>
                  <p className="text-xs text-text-secondary">
                    {t.trip} <bdi dir="ltr" className="font-semibold">{tripEndSample.tripId}</bdi>
                  </p>
                </div>
              </div>

              <Divider spacing="md" />

              <dl className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-text-secondary">{t.fare}</dt>
                  <dd className="text-base font-bold text-text">{c.currency(tripEndSample.fare)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-text-secondary">{t.supplies}</dt>
                  <dd className="text-base font-bold text-text">{c.currency(tripEndSample.supplies)}</dd>
                </div>
              </dl>

              <Divider spacing="md" dashed tone="strong" />

              <div className="flex items-baseline justify-between">
                <span className="text-lg font-bold text-text">{t.total}</span>
                <span className="text-3xl font-extrabold text-text">{c.currency(total)}</span>
              </div>
            </section>

            <div className="mt-4 flex items-center justify-between rounded-2xl bg-surface p-4 shadow-card">
              <span className="text-sm text-text-secondary">{t.payment}</span>
              <Badge variant="neutral" icon={<BanknoteIcon />}>{t.cash}</Badge>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-text-secondary">
              <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              {t.hint}
            </p>

            <div className="mt-auto">
              <Button
              variant="primary"
              size="lg"
              fullWidth
              startIcon={<BanknoteIcon />}
              mirrorIconsInRtl={false}
              loading={status === 'confirming'}
              loadingText={t.confirming}
              onClick={confirm}>
              
                {t.confirm}
              </Button>
            </div>
          </>
        }
      </main>
    </>);

}