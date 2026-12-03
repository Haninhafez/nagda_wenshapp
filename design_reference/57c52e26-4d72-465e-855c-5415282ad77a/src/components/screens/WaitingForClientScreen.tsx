import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckIcon, HomeIcon, TimerOffIcon, UserXIcon } from 'lucide-react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Toast } from '../Toast';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { PreviewStateBar } from '../frames/PreviewStateBar';
import { RadarPulse } from '../trip/RadarPulse';
import { useCountdown } from '../../hooks/useCountdown';
import { tripCopy, tripSample } from '../../data/tripCopy';
import { formatCountdown } from '../../utils/validation';
import type { ScreenProps } from '../../types/locale';

type WaitState = 'waiting' | 'accepted' | 'declined';

export function WaitingForClientScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = tripCopy[locale].waiting;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [state, setState] = useState<WaitState>('waiting');
  const [resetKey, setResetKey] = useState(0);
  const [cancelling, setCancelling] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const left = useCountdown(tripSample.waitSeconds, state === 'waiting', resetKey);
  const expired = state === 'waiting' && left <= 0;
  const fare = locale === 'ar' ? `${tripSample.offer} جنيه` : `${tripSample.offer} EGP`;

  const changeState = (s: WaitState) => {
    setState(s);
    setResetKey((k) => k + 1);
  };

  const cancel = () => {
    setCancelling(true);
    window.setTimeout(() => {
      setCancelling(false);
      setToastOpen(true);
      setResetKey((k) => k + 1);
    }, 900);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <PreviewStateBar
        label={tripCopy[locale].previewState}
        value={state}
        onChange={changeState}
        options={[
        { value: 'waiting', label: t.states.waiting },
        { value: 'accepted', label: t.states.accepted },
        { value: 'declined', label: t.states.declined }]
        } />
      

      <main className="relative flex flex-1 flex-col px-5 pb-6 pt-5">
        <div className="absolute inset-x-4 top-4 z-50">
          <Toast open={toastOpen} onClose={() => setToastOpen(false)} title={t.cancelled} variant="info" position="inline" dir={dir} />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={expired ? 'expired' : state}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex flex-1 flex-col">
            
            {state === 'waiting' && !expired &&
            <>
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <Badge variant="accentLight" size="sm">{t.sentChip}</Badge>
                  <div className="my-6"><RadarPulse /></div>
                  <h2 className="text-2xl font-bold text-text">{t.title}</h2>
                  <p className="mt-2 max-w-[280px] text-sm leading-relaxed text-text-secondary">{t.subtitle}</p>
                </div>
                <div className="mb-5 grid grid-cols-2 divide-x divide-border rounded-2xl bg-surface py-3 shadow-card rtl:divide-x-reverse">
                  <div className="flex flex-col items-center gap-0.5 px-3">
                    <span className="text-xs text-text-secondary">{t.yourOffer}</span>
                    <span className="text-lg font-extrabold text-text">{fare}</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 px-3" aria-live="polite">
                    <span className="text-xs text-text-secondary">{t.expiresIn}</span>
                    <bdi dir="ltr" className={`text-lg font-extrabold tabular-nums ${left <= 10 ? 'text-error' : 'text-text'}`}>
                      {formatCountdown(left)}
                    </bdi>
                  </div>
                </div>
                <Button variant="outline" size="lg" fullWidth loading={cancelling} loadingText={t.cancelling} onClick={cancel}>
                  {t.cancel}
                </Button>
              </>
            }

            {expired &&
            <ResultView
              icon={<TimerOffIcon className="h-10 w-10 text-text-secondary" />}
              tone="neutral"
              title={t.expiredTitle}
              body={t.expiredBody}
              action={<Button variant="secondary" size="lg" fullWidth startIcon={<HomeIcon />} mirrorIconsInRtl={false} onClick={() => flow.go('homeOnline')}>{t.backHome}</Button>} />

            }

            {state === 'accepted' &&
            <ResultView
              icon={<CheckIcon className="h-10 w-10 text-success" strokeWidth={3} />}
              tone="success"
              title={t.acceptedTitle}
              body={t.acceptedBody}
              extra={
              <div className="mt-6 flex w-full items-center justify-between rounded-2xl bg-surface px-4 py-3 shadow-card">
                    <span className="text-sm text-text-secondary">{t.yourOffer}</span>
                    <span className="text-lg font-extrabold text-text">{fare}</span>
                  </div>
              }
              action={<Button variant="primary" size="lg" fullWidth onClick={() => flow.go('onTheWay')}>{t.startTrip}</Button>} />

            }

            {state === 'declined' &&
            <ResultView
              icon={<UserXIcon className="h-10 w-10 text-text-secondary" />}
              tone="neutral"
              title={t.declinedTitle}
              body={t.declinedBody}
              action={<Button variant="secondary" size="lg" fullWidth startIcon={<HomeIcon />} mirrorIconsInRtl={false} onClick={() => flow.go('homeOnline')}>{t.backHome}</Button>} />

            }
          </motion.div>
        </AnimatePresence>
      </main>
    </>);

}

interface ResultViewProps {
  icon: React.ReactNode;
  tone: 'success' | 'neutral';
  title: string;
  body: string;
  extra?: React.ReactNode;
  action: React.ReactNode;
}

function ResultView({ icon, tone, title, body, extra, action }: ResultViewProps) {
  return (
    <>
      <div role="status" className="flex flex-1 flex-col items-center justify-center text-center">
        <div className={`flex h-24 w-24 items-center justify-center rounded-full ${tone === 'success' ? 'bg-success-light' : 'bg-surface shadow-card'}`} aria-hidden>
          {icon}
        </div>
        <h2 className="mt-6 text-2xl font-bold text-text">{title}</h2>
        <p className="mt-2 max-w-[280px] text-sm leading-relaxed text-text-secondary">{body}</p>
        {extra}
      </div>
      {action}
    </>);

}