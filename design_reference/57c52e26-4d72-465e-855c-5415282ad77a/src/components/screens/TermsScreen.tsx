import React from 'react';
import { ContentPage } from '../content/ContentPage';
import { ContentSections } from '../content/ContentSections';
import { contentCopy, termsSections } from '../../data/contentPages';
import type { ScreenProps } from '../../types/locale';

export function TermsScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = contentCopy[locale].terms;

  return (
    <ContentPage title={t.title} locale={locale} onLocaleChange={onLocaleChange}>
      <p className="mb-4 text-xs font-semibold text-text-secondary">{t.updated}</p>
      <ContentSections sections={termsSections} locale={locale} numbered />
    </ContentPage>);

}