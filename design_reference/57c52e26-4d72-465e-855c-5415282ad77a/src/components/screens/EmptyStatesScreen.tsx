import React from 'react';
import { BellOffIcon, InboxIcon, RouteIcon, WalletIcon } from 'lucide-react';
import { EmptyState } from '../EmptyState';
import { ContentPage } from '../content/ContentPage';
import { systemStatesCopy } from '../../data/systemStatesCopy';
import type { ScreenProps } from '../../types/locale';

export function EmptyStatesScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = systemStatesCopy[locale].empty;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  const states = [
  { icon: InboxIcon, title: t.requestsTitle, body: t.requestsBody },
  { icon: RouteIcon, title: t.tripsTitle, body: t.tripsBody },
  { icon: BellOffIcon, title: t.notifTitle, body: t.notifBody },
  { icon: WalletIcon, title: t.earningsTitle, body: t.earningsBody }];


  return (
    <ContentPage title={t.title} locale={locale} onLocaleChange={onLocaleChange}>
      <div className="flex flex-col gap-3">
        {states.map((s) =>
        <EmptyState key={s.title} bordered size="sm" dir={dir} variant="no-history" icon={s.icon} title={s.title} description={s.body} />
        )}
      </div>
    </ContentPage>);

}