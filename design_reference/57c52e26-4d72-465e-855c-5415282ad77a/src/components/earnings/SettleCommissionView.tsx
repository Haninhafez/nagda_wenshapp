import React, { useState } from 'react';
import { CheckIcon, LandmarkIcon, ReceiptIcon, SmartphoneIcon, StoreIcon } from 'lucide-react';
import { Button } from '../Button';
import { StatusChip } from '../StatusChip';
import { Toast } from '../Toast';
import { TopAppBar } from '../TopAppBar';
import { UploadBox } from '../UploadBox';
import { RequiredLabel } from '../RequiredLabel';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { useSimulatedUploads } from '../../hooks/useSimulatedUploads';
import { commissionTrips, settlementMethods, tripCommission, type SettlementMethodId } from '../../data/earnings';
import { earningsCopy } from '../../data/earningsCopy';
import type { ScreenProps } from '../../types/locale';

const METHOD_ICON: Record<SettlementMethodId, React.ReactNode> = {
  vodafone: <SmartphoneIcon />,
  bank: <LandmarkIcon />,
  fawry: <StoreIcon />
};

const RECEIPT_KEYS = ['receipt'] as const;

interface SettleCommissionViewProps extends ScreenProps {
  onBack?: () => void;
}

export function SettleCommissionView({ locale, onLocaleChange, onBack }: SettleCommissionViewProps) {
  const c = earningsCopy[locale];
  const t = c.settle;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const amount = commissionTrips.reduce((s, tr) => s + tripCommission(tr), 0);
  const [method, setMethod] = useState<SettlementMethodId | null>(null);
  const { uploads, select, remove } = useSimulatedUploads(RECEIPT_KEYS);
  const [status, setStatus] = useState<'idle' | 'sending' | 'submitted'>('idle');
  const [toastOpen, setToastOpen] = useState(false);

  const receipt = uploads.receipt;
  const valid = method !== null && receipt.status === 'uploaded';

  const send = () => {
    if (!valid) return;
    setStatus('sending');
    window.setTimeout(() => {
      setStatus('submitted');
      setToastOpen(true);
    }, 1100);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={onBack ?? flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <div className="relative flex min-h-0 flex-1 flex-col">
        <div className="absolute inset-x-4 top-4 z-50">
          <Toast open={toastOpen} onClose={() => setToastOpen(false)} title={t.toastTitle} description={t.toastBody} variant="success" position="inline" dir={dir} />
        </div>

        {status === 'submitted' ?
        <main className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-warning-light text-warning" aria-hidden>
              <ReceiptIcon className="h-9 w-9" />
            </span>
            <StatusChip status="pending" label={t.pending} dir={dir} className="mt-6" />
            <h2 className="mt-3 text-2xl font-bold text-text">{t.submittedTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{t.submittedBody}</p>
            <dl className="mt-6 w-full divide-y divide-border rounded-2xl bg-surface px-4 text-start shadow-card">
              <div className="flex items-center justify-between py-3">
                <dt className="text-sm text-text-secondary">{t.amount}</dt>
                <dd className="text-base font-extrabold text-text">{c.money(amount)}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-sm text-text-secondary">{t.methodLabel}</dt>
                <dd className="text-sm font-bold text-text">{settlementMethods.find((m) => m.id === method)?.name[locale]}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-sm text-text-secondary">{t.reference}</dt>
                <dd dir="ltr" className="text-sm font-bold text-text">STL-20931</dd>
              </div>
            </dl>
          </main> :

        <form
          noValidate
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}>
          
            <div className="flex-1 overflow-y-auto px-5 pb-6 pt-5">
              <div className="mb-5 flex items-center justify-between rounded-2xl bg-primary px-5 py-4 text-on-primary">
                <span className="text-sm font-semibold">{t.amount}</span>
                <span className="text-2xl font-extrabold">{c.money(amount)}</span>
              </div>

              <fieldset className="mb-5">
                <legend className="mb-2 text-sm font-semibold text-text">
                  {t.methodLabel}
                  <span aria-hidden className="ms-1 font-bold text-error">*</span>
                  <span className="sr-only"> ({t.required})</span>
                </legend>
                <div className="flex flex-col gap-2">
                  {settlementMethods.map((m) => {
                  const checked = method === m.id;
                  return (
                    <label
                      key={m.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 transition-colors focus-within:ring-2 focus-within:ring-primary ${
                      checked ? 'border-accent bg-accent-light' : 'border-border bg-surface'}`
                      }>
                      
                        <input type="radio" name={`settle-method-${locale}`} checked={checked} onChange={() => setMethod(m.id)} className="sr-only" />
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary [&>svg]:h-5 [&>svg]:w-5" aria-hidden>
                          {METHOD_ICON[m.id]}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-text">{m.name[locale]}</span>
                          <span className="block truncate text-xs text-text-secondary">{m.detail[locale]}</span>
                        </span>
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${checked ? 'border-accent bg-accent' : 'border-divider'}`} aria-hidden>
                          {checked && <CheckIcon className="h-3 w-3 text-on-accent" strokeWidth={3} />}
                        </span>
                      </label>);

                })}
                </div>
              </fieldset>

              <RequiredLabel required requiredText={t.required}>{t.receipt}</RequiredLabel>
              <UploadBox
              label={t.receiptHint}
              hint="JPG · PNG · PDF — 5MB"
              icon={<ReceiptIcon />}
              accept="image/*,.pdf"
              dir={dir}
              labels={c.upload}
              status={receipt.status}
              progress={receipt.progress}
              fileName={receipt.fileName}
              fileSize={receipt.fileSize}
              previewUrl={receipt.previewUrl}
              onFileSelect={(f) => select('receipt', f)}
              onRemove={receipt.status !== 'idle' ? () => remove('receipt') : undefined} />
            
            </div>

            <div className="shrink-0 border-t border-border bg-surface px-5 pb-6 pt-3 shadow-sheet">
              <p className="mb-2 text-center text-xs font-semibold text-text-secondary" aria-live="polite">
                {valid ? '\u00A0' : t.remaining}
              </p>
              <Button type="submit" variant="primary" size="lg" fullWidth disabled={!valid} loading={status === 'sending'} loadingText={t.sending}>
                {t.send}
              </Button>
            </div>
          </form>
        }
      </div>
    </>);

}