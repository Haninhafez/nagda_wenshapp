import React from 'react';
import { AlertCircleIcon, CircleDotIcon, HeadphonesIcon, PencilIcon } from 'lucide-react';
import { Button } from '../Button';
import { StatusChip } from '../StatusChip';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { accountStatusCopy } from '../../data/accountStatusCopy';
import type { ScreenProps } from '../../types/locale';

export function RejectedScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = accountStatusCopy[locale];
  const t = c.rejected;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();

  return (
    <>
      <TopAppBar title={c.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="flex flex-1 flex-col px-5 pb-6 pt-5">
        <div>
          <StatusChip status="rejected" dir={dir} />
          <h2 className="mt-3 text-2xl font-bold text-text">{t.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{t.note}</p>
        </div>

        <section aria-labelledby="reject-reason" className="mt-6 overflow-hidden rounded-2xl bg-surface shadow-card">
          <div className="flex items-start gap-3 border-s-4 border-error bg-error-light p-4">
            <AlertCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-error" aria-hidden />
            <div>
              <h3 id="reject-reason" className="text-sm font-bold text-error">{t.reasonTitle}</h3>
              <p className="mt-1 text-sm leading-relaxed text-text">{t.reasonBody}</p>
            </div>
          </div>
          <div className="p-4">
            <h3 className="text-sm font-bold text-text">{t.fixTitle}</h3>
            <ul className="mt-2 flex flex-col gap-2">
              {t.fixItems.map((item) =>
              <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-text-secondary">
                  <CircleDotIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              )}
            </ul>
          </div>
        </section>

        <div className="mt-auto flex flex-col gap-2">
          <Button variant="primary" size="lg" fullWidth startIcon={<PencilIcon />} mirrorIconsInRtl={false} onClick={() => flow.go('registration')}>
            {t.cta}
          </Button>
          <Button variant="ghost" size="md" fullWidth startIcon={<HeadphonesIcon />} mirrorIconsInRtl={false} onClick={() => flow.go('reportProblem')}>
            {t.support}
          </Button>
        </div>
      </main>
    </>);

}