import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, HomeIcon } from 'lucide-react';
import { Button } from '../Button';
import { StatusChip } from '../StatusChip';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { accountStatusCopy } from '../../data/accountStatusCopy';
import type { ScreenProps } from '../../types/locale';

export function AccountApprovedScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = accountStatusCopy[locale];
  const t = c.success;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [loading, setLoading] = useState(false);

  return (
    <>
      <TopAppBar title={c.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="flex flex-1 flex-col px-5 pb-6 pt-5">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="relative flex h-32 w-32 items-center justify-center" aria-hidden>
            <div className="absolute inset-0 rounded-full bg-success-light" />
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-full bg-success">
              
              <CheckIcon className="h-10 w-10 text-surface" strokeWidth={3} />
            </motion.div>
          </div>
          <StatusChip status="approved" dir={dir} className="mt-6" />
          <h2 className="mt-3 text-2xl font-bold text-text">{t.title}</h2>
          <p className="mt-2 max-w-[300px] text-sm leading-relaxed text-text-secondary">{t.note}</p>
        </div>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          startIcon={<HomeIcon />}
          mirrorIconsInRtl={false}
          loading={loading}
          loadingText={t.loading}
          onClick={() => {
            setLoading(true);
            window.setTimeout(() => {
              setLoading(false);
              flow.go('homeOffline');
            }, 900);
          }}>
          
          {t.cta}
        </Button>
      </main>
    </>);

}