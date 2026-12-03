import React, { useState } from 'react';
import { BellIcon, InfoIcon, MapPinIcon } from 'lucide-react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { StatusChip } from '../StatusChip';
import { ContentPage } from '../content/ContentPage';
import { systemStatesCopy } from '../../data/systemStatesCopy';
import type { ScreenProps } from '../../types/locale';

type PermState = 'idle' | 'requesting' | 'granted';

export function PermissionsScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = systemStatesCopy[locale];
  const t = c.permissions;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const [location, setLocation] = useState<PermState>('idle');
  const [notif, setNotif] = useState<PermState>('idle');

  const request = (set: (s: PermState) => void) => {
    set('requesting');
    window.setTimeout(() => set('granted'), 800);
  };

  const cards = [
  {
    id: 'location',
    icon: <MapPinIcon />,
    title: t.locationTitle,
    body: t.locationBody,
    note: t.locationNote,
    required: true,
    state: location,
    onAllow: () => request(setLocation)
  },
  {
    id: 'notifications',
    icon: <BellIcon />,
    title: t.notifTitle,
    body: t.notifBody,
    note: undefined,
    required: false,
    state: notif,
    onAllow: () => request(setNotif)
  }];


  return (
    <ContentPage
      title={t.title}
      locale={locale}
      onLocaleChange={onLocaleChange}
      footer={
      <div className="flex flex-col gap-2">
          {location !== 'granted' && <p className="text-center text-xs font-semibold text-text-secondary">{t.needLocation}</p>}
          <Button variant="primary" size="lg" fullWidth disabled={location !== 'granted'}>
            {t.continue}
          </Button>
        </div>
      }>
      
      <p className="mb-4 text-sm leading-relaxed text-text-secondary">{t.intro}</p>
      <ul className="flex flex-col gap-3">
        {cards.map((p) =>
        <li key={p.id} className="rounded-2xl bg-surface p-4 shadow-card">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary [&>svg]:h-5 [&>svg]:w-5" aria-hidden>
                {p.icon}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-text">{p.title}</h2>
                  <Badge size="sm" variant={p.required ? 'accentLight' : 'neutral'}>{p.required ? c.required : c.optional}</Badge>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-text-secondary">{p.body}</p>
              </div>
            </div>

            {p.note &&
          <p className="mt-3 flex items-start gap-2 rounded-xl bg-warning-light p-3 text-xs font-semibold leading-relaxed text-text">
                <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden />
                {p.note}
              </p>
          }

            <div className="mt-4" aria-live="polite">
              {p.state === 'granted' ?
            <StatusChip status="approved" label={t.granted} dir={dir} /> :

            <Button
              variant={p.required ? 'primary' : 'outline'}
              size="md"
              fullWidth
              loading={p.state === 'requesting'}
              loadingText={t.allowing}
              onClick={p.onAllow}>
              
                  {t.allow}
                </Button>
            }
            </div>
          </li>
        )}
      </ul>
    </ContentPage>);

}