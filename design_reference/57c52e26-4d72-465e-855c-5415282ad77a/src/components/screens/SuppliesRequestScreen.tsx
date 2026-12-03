import React, { useState } from 'react';
import { CheckIcon, PackageIcon, XIcon } from 'lucide-react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Input } from '../Input';
import { TopAppBar } from '../TopAppBar';
import { RequiredLabel } from '../RequiredLabel';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { PreviewStateBar } from '../frames/PreviewStateBar';
import { ResultPanel } from '../trip/ResultPanel';
import { tripEndCopy, tripEndSample } from '../../data/tripEndCopy';
import { toLatinDigits } from '../../utils/validation';
import type { ScreenProps } from '../../types/locale';

type State = 'pending' | 'approved' | 'rejected';

export function SuppliesRequestScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = tripEndCopy[locale];
  const t = c.supplies;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [state, setState] = useState<State>('pending');
  const [cost, setCost] = useState('');
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState<'approve' | 'reject' | null>(null);

  const amount = Number(cost);
  const valid = cost !== '' && amount >= 1 && amount <= tripEndSample.maxCost;
  const shownCost = valid ? amount : tripEndSample.suggestedCost;

  const act = (kind: 'approve' | 'reject') => {
    if (kind === 'approve' && !valid) return;
    setBusy(kind);
    window.setTimeout(() => {
      setBusy(null);
      setState(kind === 'approve' ? 'approved' : 'rejected');
    }, 900);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <PreviewStateBar
        label={c.previewState}
        value={state}
        onChange={setState}
        options={[
        { value: 'pending', label: t.states.pending },
        { value: 'approved', label: t.states.approved },
        { value: 'rejected', label: t.states.rejected }]
        } />
      

      <main className="flex flex-1 flex-col px-5 pb-6 pt-5">
        {state === 'pending' &&
        <form
          noValidate
          className="flex flex-1 flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            act('approve');
          }}>
          
            <section aria-labelledby="supplies-title" className="overflow-hidden rounded-2xl bg-surface shadow-card">
              <div className="flex items-center gap-3 border-b border-border p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent" aria-hidden>
                  <PackageIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 id="supplies-title" className="text-base font-bold text-text">{t.title}</h2>
                  <p className="text-xs text-text-secondary">
                    {t.from} {tripEndSample.clientName[locale]}
                  </p>
                </div>
                <Badge size="sm" dot pulse>{t.states.pending}</Badge>
              </div>

              <div className="flex flex-col gap-4 p-4">
                <div>
                  <p className="text-xs text-text-secondary">{t.item}</p>
                  <p className="mt-1 text-lg font-extrabold text-text">{tripEndSample.supplyItem[locale]}</p>
                </div>
                <div className="rounded-xl bg-background p-3">
                  <p className="text-xs text-text-secondary">{t.note}</p>
                  <p className="mt-1 text-sm leading-relaxed text-text">{tripEndSample.supplyNote[locale]}</p>
                </div>
                <div>
                  <RequiredLabel htmlFor="supply-cost" required requiredText={t.required}>{t.costLabel}</RequiredLabel>
                  <Input
                  id="supply-cost"
                  dir="ltr"
                  size="lg"
                  inputMode="numeric"
                  placeholder={String(tripEndSample.suggestedCost)}
                  value={cost}
                  required
                  aria-required
                  trailingIcon={<span className="text-sm font-bold text-text-secondary">{t.costUnit}</span>}
                  helperText={touched && !valid ? undefined : t.costHelper}
                  error={touched && !valid ? t.costError : undefined}
                  onChange={(e) => setCost(toLatinDigits(e.target.value).replace(/\D/g, '').slice(0, 5))}
                  onBlur={() => setTouched(true)}
                  className="text-lg font-bold" />
                
                </div>
              </div>
            </section>

            <div className="mt-auto flex flex-col gap-2 pt-6">
              <Button type="submit" variant="primary" size="lg" fullWidth disabled={!valid || busy !== null} loading={busy === 'approve'} loadingText={t.approving}>
                {t.approve}
              </Button>
              <Button type="button" variant="ghost" size="lg" fullWidth disabled={busy !== null} loading={busy === 'reject'} onClick={() => act('reject')}>
                {t.reject}
              </Button>
            </div>
          </form>
        }

        {state === 'approved' &&
        <ResultPanel
          icon={<CheckIcon strokeWidth={3} />}
          tone="success"
          title={t.approvedTitle}
          body={t.approvedBody(shownCost)}
          action={<Button variant="primary" size="lg" fullWidth onClick={() => setState('pending')}>{t.backToTrip}</Button>}>
          
            <div className="mt-6 flex w-full items-center justify-between rounded-2xl bg-surface px-4 py-3 shadow-card">
              <span className="text-sm font-semibold text-text">{tripEndSample.supplyItem[locale]}</span>
              <span className="text-lg font-extrabold text-text">{c.currency(shownCost)}</span>
            </div>
          </ResultPanel>
        }

        {state === 'rejected' &&
        <ResultPanel
          icon={<XIcon strokeWidth={2.5} />}
          tone="neutral"
          title={t.rejectedTitle}
          body={t.rejectedBody}
          action={<Button variant="secondary" size="lg" fullWidth onClick={() => setState('pending')}>{t.backToTrip}</Button>} />

        }
      </main>
    </>);

}