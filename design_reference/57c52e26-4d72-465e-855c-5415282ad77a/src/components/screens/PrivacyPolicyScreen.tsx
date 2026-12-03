import React from 'react';
import { ShieldCheckIcon } from 'lucide-react';
import { ContentPage } from '../content/ContentPage';
import { ContentSections } from '../content/ContentSections';
import { contentCopy, privacySections } from '../../data/contentPages';
import type { ScreenProps } from '../../types/locale';

export function PrivacyPolicyScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = contentCopy[locale].privacy;

  return (
    <ContentPage title={t.title} locale={locale} onLocaleChange={onLocaleChange}>
      <div className="mb-4 flex items-start gap-3 rounded-2xl bg-primary-light p-4">
        <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
        <div>
          <p className="text-sm leading-7 text-text">{t.intro}</p>
          <p className="mt-1 text-xs font-semibold text-text-secondary">{t.updated}</p>
        </div>
      </div>
      <ContentSections sections={privacySections} locale={locale} />
    </ContentPage>);

}