import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClockIcon, FileTextIcon, RefreshCwIcon } from 'lucide-react';
import { Button } from '../Button';
import { StatusChip } from '../StatusChip';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { accountStatusCopy } from '../../data/accountStatusCopy';
import type { ScreenProps } from '../../types/locale';

export function PendingScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = accountStatusCopy[locale];
  const t = c.pending;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [state, setState] = useState<'idle' | 'refreshing' | 'checked'>('idle');

  const refresh = () => {
    setState('refreshing');
    window.setTimeout(() => {
      setState('idle');
      flow.go('success');
    }, 1200);
  };

  return (
    <>
      <TopAppBar title={c.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="flex flex-1 flex-col px-5 pb-6 pt-5">
        <div className="flex flex-col items-center text-center">
          <PendingIllustration />
          <StatusChip status="pending" dir={dir} className="mt-6" />
          <h2 className="mt-3 text-2xl font-bold text-text">{t.title}</h2>
          <p className="mt-2 max-w-[300px] text-sm leading-relaxed text-text-secondary">{t.note}</p>
        </div>

        <dl className="mt-8 divide-y divide-border rounded-2xl bg-surface px-4 shadow-card">
          <div className="flex items-center justify-between py-3.5">
            <dt className="text-sm text-text-secondary">{t.submittedLabel}</dt>
            <dd className="text-sm font-bold text-text">{t.submittedValue}</dd>
          </div>
          <div className="flex items-center justify-between py-3.5">
            <dt className="text-sm text-text-secondary">{t.etaLabel}</dt>
            <dd className="text-sm font-bold text-text">{t.etaValue}</dd>
          </div>
        </dl>

        {state === 'checked' &&
        <p role="status" className="mt-4 text-center text-sm text-text-secondary">{t.stillPending}</p>
        }

        <div className="mt-auto">
          <Button
            variant="outline"
            size="lg"
            fullWidth
            startIcon={<RefreshCwIcon />}
            mirrorIconsInRtl={false}
            loading={state === 'refreshing'}
            loadingText={t.refreshing}
            onClick={refresh}>
            
            {t.refresh}
          </Button>
        </div>
      </main>
    </>);

}

function PendingIllustration() {
  return (
    <div className="relative h-36 w-36" aria-hidden>
      <div className="absolute inset-0 rounded-full bg-primary-light" />
      <div className="absolute inset-6 flex items-center justify-center rounded-2xl bg-surface shadow-card">
        <FileTextIcon className="h-12 w-12 text-primary" strokeWidth={1.5} />
      </div>
      <motion.div
        className="absolute bottom-3 end-2 flex h-11 w-11 items-center justify-center rounded-full bg-warning-light shadow-card"
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
        
        <ClockIcon className="h-6 w-6 text-warning" />
      </motion.div>
    </div>);

}