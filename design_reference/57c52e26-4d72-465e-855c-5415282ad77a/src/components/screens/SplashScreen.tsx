import React from 'react';
import { motion } from 'framer-motion';
import { TruckIcon } from 'lucide-react';
import { Logo } from '../Logo';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { copy } from '../../data/copy';
import type { ScreenProps } from '../../types/locale';

export function SplashScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = copy[locale].splash;
  const flow = useFlow();
  const next = () => flow.go('phone');

  return (
    <>
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main
        role="button"
        tabIndex={0}
        aria-label={t.appName}
        onClick={next}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            next();
          }
        }}
        className="flex flex-1 cursor-pointer flex-col items-center justify-between bg-primary px-8 pb-12 pt-24 text-on-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-accent">
        
        <div />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="flex flex-col items-center text-center">
          
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-surface shadow-card">
            <TruckIcon className="h-12 w-12 text-primary" strokeWidth={1.75} aria-hidden />
          </div>
          <Logo tone="inverse" size="lg" name={locale === 'ar' ? 'عطلان' : 'Otlan'} />
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-on-primary">{t.appName}</h1>
          <p className="mt-3 max-w-[260px] text-base leading-relaxed text-on-primary opacity-80">{t.tagline}</p>
        </motion.div>

        <div className="flex flex-col items-center gap-4" role="status" aria-label={t.loading}>
          <div className="flex gap-2" aria-hidden>
            {[0, 1, 2].map((i) =>
            <motion.span
              key={i}
              className="h-2 w-2 rounded-full bg-surface"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />

            )}
          </div>
          <span className="text-xs font-semibold text-on-primary opacity-70">{t.partOf}</span>
        </div>
      </main>
    </>);

}