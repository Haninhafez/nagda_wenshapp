import React, { useState } from 'react';
import { AlertTriangleIcon, CheckIcon, XCircleIcon } from 'lucide-react';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { DangerButton } from '../DangerButton';
import { TextArea } from '../TextArea';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { MapPlaceholder } from '../map/MapPlaceholder';
import { MapMarker } from '../map/MapMarker';
import { driverSupportCopy } from '../../data/driverSupportCopy';
import type { ScreenProps } from '../../types/locale';

const DRIVER = { x: 22, y: 44 };
const CLIENT = { x: 76, y: 18 };
const ROUTE = [DRIVER, { x: 22, y: 18 }, CLIENT];
const OTHER_INDEX = 3;

export function CancelTripScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = driverSupportCopy[locale].cancel;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [open, setOpen] = useState(true);
  const [reason, setReason] = useState<number | null>(null);
  const [other, setOther] = useState('');
  const [status, setStatus] = useState<'idle' | 'cancelling' | 'done'>('idle');

  const valid = reason !== null && (reason !== OTHER_INDEX || other.trim().length >= 3);

  const confirm = () => {
    if (!valid) return;
    setStatus('cancelling');
    window.setTimeout(() => setStatus('done'), 1000);
  };

  const close = () => {
    setOpen(false);
    if (status === 'done') {
      setStatus('idle');
      setReason(null);
      setOther('');
    }
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="relative flex-1 overflow-hidden">
        <MapPlaceholder ariaLabel={t.mapLabel} route={ROUTE}>
          <MapMarker at={DRIVER} variant="driver" heading={0} />
          <MapMarker at={CLIENT} variant="pickup" pulsing />
        </MapPlaceholder>

        {!open &&
        <div className="absolute inset-x-4 bottom-4 z-20">
            <Button variant="outline" size="lg" fullWidth startIcon={<XCircleIcon />} mirrorIconsInRtl={false} onClick={() => setOpen(true)}>
              {t.openSheet}
            </Button>
          </div>
        }

        <BottomSheet
          open={open}
          onClose={close}
          contained
          dir={dir}
          closeLabel={t.close}
          title={status === 'done' ? undefined : t.title}
          description={status === 'done' ? undefined : t.description}
          footer={
          status === 'done' ?
          <Button variant="secondary" size="lg" fullWidth onClick={close}>{t.close}</Button> :

          <div className="flex flex-col gap-2">
                <DangerButton
              size="lg"
              fullWidth
              disabled={!valid}
              loading={status === 'cancelling'}
              loadingText={t.confirming}
              onClick={confirm}>
              
                  {t.confirm}
                </DangerButton>
                <Button variant="ghost" size="lg" fullWidth onClick={close} disabled={status === 'cancelling'}>
                  {t.back}
                </Button>
              </div>

          }>
          
          {status === 'done' ?
          <div role="status" className="flex flex-col items-center py-6 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-error-light text-error" aria-hidden>
                <CheckIcon className="h-8 w-8" strokeWidth={3} />
              </span>
              <h2 className="mt-4 text-xl font-bold text-text">{t.doneTitle}</h2>
              <p className="mt-1 text-sm text-text-secondary">{t.doneBody}</p>
            </div> :

          <>
              <fieldset>
                <legend className="sr-only">{t.reasonsLabel}</legend>
                <div className="flex flex-col gap-2">
                  {t.reasons.map((r, i) => {
                  const checked = reason === i;
                  return (
                    <label
                      key={r}
                      className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border px-4 transition-colors focus-within:ring-2 focus-within:ring-primary ${
                      checked ? 'border-accent bg-accent-light' : 'border-border bg-surface hover:border-divider'}`
                      }>
                      
                        <input
                        type="radio"
                        name={`cancel-reason-${locale}`}
                        checked={checked}
                        onChange={() => setReason(i)}
                        className="sr-only" />
                      
                        <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${checked ? 'border-accent' : 'border-divider'}`}
                        aria-hidden>
                        
                          {checked && <span className="h-2.5 w-2.5 rounded-full bg-accent" />}
                        </span>
                        <span className="text-sm font-semibold text-text">{r}</span>
                      </label>);

                })}
                </div>
              </fieldset>

              {reason === OTHER_INDEX &&
            <TextArea
              rows={2}
              value={other}
              maxLength={200}
              autoFocus
              aria-label={t.otherPlaceholder}
              placeholder={t.otherPlaceholder}
              onChange={(e) => setOther(e.target.value)}
              className="mt-3" />

            }

              <div role="note" className="mt-4 flex items-start gap-3 rounded-xl bg-warning-light p-3">
                <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden />
                <p className="text-sm font-semibold leading-relaxed text-text">{t.warning}</p>
              </div>
            </>
          }
        </BottomSheet>
      </main>
    </>);

}