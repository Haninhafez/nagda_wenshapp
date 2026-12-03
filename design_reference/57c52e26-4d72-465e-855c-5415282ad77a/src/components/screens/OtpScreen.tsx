import React, { useEffect, useState } from 'react';
import { CheckCircle2Icon, MessageSquareIcon, PencilIcon, RotateCwIcon } from 'lucide-react';
import { Button } from '../Button';
import { OTPInput } from '../OTPInput';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { copy } from '../../data/copy';
import { formatCountdown } from '../../utils/validation';
import type { ScreenProps } from '../../types/locale';

const RESEND_SECONDS = 60;
const SAMPLE_PHONE = '+20 101 234 5678';

type Status = 'idle' | 'verifying' | 'error' | 'success';

export function OtpScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = copy[locale].otp;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [resent, setResent] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [secondsLeft]);

  const verify = (value: string) => {
    if (value.length !== 6) return;
    setStatus('verifying');
    window.setTimeout(() => {
      const ok = value !== '000000';
      setStatus(ok ? 'success' : 'error');
      if (ok) window.setTimeout(() => flow.go('registration'), 700);
    }, 1200);
  };

  const resend = () => {
    setSecondsLeft(RESEND_SECONDS);
    setCode('');
    setStatus('idle');
    setResent(true);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="flex flex-1 flex-col px-5 pb-6 pt-5">
        <div className="mb-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light">
            <MessageSquareIcon className="h-6 w-6 text-primary" aria-hidden />
          </div>
          <h2 className="text-2xl font-bold text-text">{t.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            {t.subtitle}{' '}
            <bdi dir="ltr" className="font-bold text-text">{SAMPLE_PHONE}</bdi>
          </p>
          <button
            type="button"
            className="mt-2 inline-flex items-center gap-1.5 rounded-md text-sm font-bold text-primary underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            
            <PencilIcon className="h-3.5 w-3.5" aria-hidden />
            {t.wrongNumber}
          </button>
        </div>

        <div className="rounded-2xl bg-surface p-4 shadow-card">
          <OTPInput
            length={6}
            value={code}
            dir={dir}
            label={t.label}
            onChange={(v) => {
              setCode(v);
              if (status === 'error') setStatus('idle');
            }}
            onComplete={verify}
            error={status === 'error' ? t.error : undefined}
            disabled={status === 'verifying' || status === 'success'} />
          

          <div className="mt-4 flex items-center justify-center text-sm" aria-live="polite">
            {secondsLeft > 0 ?
            <span className="text-text-secondary">
                {t.resendIn}{' '}
                <bdi dir="ltr" className="font-bold tabular-nums text-text">{formatCountdown(secondsLeft)}</bdi>
              </span> :

            <button
              type="button"
              onClick={resend}
              className="inline-flex items-center gap-1.5 rounded-md font-bold text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              
                <RotateCwIcon className="h-4 w-4" aria-hidden />
                {t.resend}
              </button>
            }
          </div>
        </div>

        {status === 'success' &&
        <div role="status" className="mt-4 flex items-center gap-2 rounded-xl bg-success-light px-3 py-2.5 text-sm font-semibold text-success">
            <CheckCircle2Icon className="h-4 w-4 shrink-0" aria-hidden />
            {t.success}
          </div>
        }
        {resent && status === 'idle' && secondsLeft > RESEND_SECONDS - 5 &&
        <p role="status" className="mt-4 text-center text-sm text-text-secondary">{t.resent}</p>
        }

        <div className="mt-auto">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            disabled={code.length !== 6 || status === 'success'}
            loading={status === 'verifying'}
            loadingText={t.verifying}
            onClick={() => verify(code)}>
            
            {t.verify}
          </Button>
        </div>
      </main>
    </>);

}