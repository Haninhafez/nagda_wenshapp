import React, { useState } from 'react';
import { CheckCircle2Icon, KeyRoundIcon } from 'lucide-react';
import { Button } from '../Button';
import { OTPInput } from '../OTPInput';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { tripCopy, tripSample } from '../../data/tripCopy';
import type { ScreenProps } from '../../types/locale';

type Status = 'idle' | 'checking' | 'error' | 'success';

export function ArrivedCodeScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = tripCopy[locale].code;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const confirm = () => {
    if (code.length !== 4) return;
    setStatus('checking');
    window.setTimeout(() => {
      const ok = code === tripSample.arrivalCode;
      setStatus(ok ? 'success' : 'error');
      if (ok) window.setTimeout(() => flow.go('inspection'), 800);
    }, 900);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="flex flex-1 flex-col px-5 pb-6 pt-5">
        <div className="mb-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light">
            <KeyRoundIcon className="h-6 w-6 text-primary" aria-hidden />
          </div>
          <h2 className="text-2xl font-bold text-text">{t.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{t.subtitle}</p>
        </div>

        <div className="rounded-2xl bg-surface p-4 shadow-card">
          <OTPInput
            length={4}
            value={code}
            dir={dir}
            label={t.label}
            onChange={(v) => {
              setCode(v);
              if (status === 'error') setStatus('idle');
            }}
            error={status === 'error' ? t.error : undefined}
            disabled={status === 'checking' || status === 'success'} />
          
          {status !== 'error' && <p className="mt-3 text-center text-sm text-text-secondary">{t.helper}</p>}
        </div>

        {status === 'success' &&
        <div role="status" className="mt-4 flex items-center gap-2 rounded-xl bg-success-light px-3 py-2.5 text-sm font-semibold text-success">
            <CheckCircle2Icon className="h-4 w-4 shrink-0" aria-hidden />
            {t.success}
          </div>
        }

        <div className="mt-auto">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            disabled={code.length !== 4 || status === 'success'}
            loading={status === 'checking'}
            loadingText={t.confirming}
            onClick={confirm}>
            
            {t.confirm}
          </Button>
        </div>
      </main>
    </>);

}