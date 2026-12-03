import React, { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, MousePointerClickIcon } from 'lucide-react';
import { ThemeProvider } from '../ds/ThemeProvider';
import { FrameToolbar } from '../frames/FrameToolbar';
import { FlowGroupPanel } from './FlowGroupPanel';
import { flowGroups, flowMapCopy } from '../../data/flowMap';
import type { Locale } from '../../types/locale';

const FRAME_NAME = 'App Flow Map — 1440x900';

/** Wide overview frame: every screen as a clickable thumbnail, grouped by area. */
export function FlowMapFrame() {
  const [locale, setLocale] = useState<Locale>('ar');
  const t = flowMapCopy[locale];
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const Arrow = locale === 'ar' ? ArrowLeftIcon : ArrowRightIcon;
  const total = flowGroups.reduce((s, g) => s + g.main.length + g.branches.length, 0);

  return (
    <figure className="flex flex-col gap-3" aria-label={FRAME_NAME} data-frame-name={FRAME_NAME}>
      <figcaption dir="ltr" className="text-sm font-bold text-text-secondary">{FRAME_NAME}</figcaption>
      <ThemeProvider defaultTheme="light" className="h-[900px] w-[1440px] shrink-0 overflow-hidden rounded-[28px] shadow-xl">
        <div lang={locale} dir={dir} className="flex h-full w-full flex-col bg-background font-body text-text">
          <FrameToolbar locale={locale} onLocaleChange={setLocale} />

          <header className="flex shrink-0 items-end justify-between gap-6 px-8 pb-5 pt-6">
            <div>
              <h2 className="text-2xl font-extrabold text-text">{t.title}</h2>
              <p className="mt-1 text-sm text-text-secondary">{t.subtitle(total)}</p>
            </div>
            <ul className="flex items-center gap-5 text-xs font-semibold text-text-secondary">
              <li className="flex items-center gap-1.5">
                <Arrow className="h-4 w-4 text-primary" aria-hidden />
                {t.legendMain}
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-4 w-7 rounded-full border border-dashed border-divider bg-surface" aria-hidden />
                {t.legendBranch}
              </li>
              <li className="flex items-center gap-1.5">
                <MousePointerClickIcon className="h-4 w-4 text-accent" aria-hidden />
                {t.legendClick}
              </li>
            </ul>
          </header>

          <main className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-5 px-8 pb-8">
            {flowGroups.map((g, i) =>
            <FlowGroupPanel key={g.id} group={g} index={i} locale={locale} />
            )}
          </main>
        </div>
      </ThemeProvider>
    </figure>);

}