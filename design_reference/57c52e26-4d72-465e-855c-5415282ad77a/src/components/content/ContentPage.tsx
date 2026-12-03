import React from 'react';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import type { Locale } from '../../types/locale';

interface ContentPageProps {
  title: string;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onBack?: () => void;
  /** Sticky area under the scroll region (e.g. a CTA) */
  footer?: React.ReactNode;
  /** Content pinned above the scroll region (e.g. a search field) */
  header?: React.ReactNode;
  /** Overlay content (e.g. a toast) positioned over the scroll region */
  overlay?: React.ReactNode;
  children: React.ReactNode;
}

/** Reusable text/content layout: TopAppBar with back arrow + scrollable body + optional footer. */
export function ContentPage({ title, locale, onLocaleChange, onBack, footer, header, overlay, children }: ContentPageProps) {
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();

  return (
    <>
      <TopAppBar title={title} navigation="back" onNavigationClick={onBack ?? flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      {header && <div className="shrink-0 border-b border-border bg-surface px-5 py-3">{header}</div>}
      <div className="relative flex min-h-0 flex-1 flex-col">
        {overlay && <div className="absolute inset-x-4 top-4 z-50">{overlay}</div>}
        <main className="flex-1 overflow-y-auto px-5 pb-6 pt-5">{children}</main>
        {footer && <div className="shrink-0 border-t border-border bg-surface px-5 pb-6 pt-3 shadow-sheet">{footer}</div>}
      </div>
    </>);

}