import React from 'react';
import { ExternalLinkIcon, GlobeIcon, MailIcon, TruckIcon } from 'lucide-react';
import { Logo } from '../Logo';
import { SettingsGroup, SettingsRow } from '../SettingsRow';
import { ContentPage } from '../content/ContentPage';
import { appInfo, contentCopy, socialLinks } from '../../data/contentPages';
import type { ScreenProps } from '../../types/locale';

export function AboutUsScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = contentCopy[locale].about;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <ContentPage title={t.title} locale={locale} onLocaleChange={onLocaleChange}>
      <section className="flex flex-col items-center rounded-2xl bg-surface px-5 py-6 text-center shadow-card">
        <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary" aria-hidden>
          <TruckIcon className="h-10 w-10 text-on-primary" strokeWidth={1.75} />
        </span>
        <h2 className="mt-4 text-2xl font-extrabold text-text">{t.appName}</h2>
        <div className="mt-1 flex items-center gap-1.5 text-sm text-text-secondary">
          {t.partOf}
          <Logo size="sm" name={locale === 'ar' ? 'عطلان' : 'Otlan'} />
        </div>
        <span className="mt-3 rounded-full bg-background px-3 py-1 text-xs font-semibold text-text-secondary">
          {t.version} <bdi dir="ltr">{appInfo.version}</bdi>
        </span>
      </section>

      <section className="mt-4 rounded-2xl bg-surface p-4 shadow-card">
        <p className="text-sm leading-7 text-text">{t.description}</p>
        <p className="mt-3 text-sm leading-7 text-text-secondary">{t.mission}</p>
      </section>

      <div className="mt-4">
        <SettingsGroup title={t.followUs} dir={dir}>
          {socialLinks.map((s) =>
          <SettingsRow
            key={s.id}
            icon={s.id === 'website' ? <GlobeIcon /> : <ExternalLinkIcon />}
            label={s.label[locale]}
            value={s.handle}
            href={s.href}
            dir={dir} />

          )}
        </SettingsGroup>
      </div>

      <div className="mt-4">
        <SettingsGroup title={t.contact} dir={dir}>
          <SettingsRow icon={<MailIcon />} label={appInfo.email} href={`mailto:${appInfo.email}`} dir={dir} />
        </SettingsGroup>
      </div>

      <p className="mt-6 text-center text-xs text-text-subtle">{t.rights}</p>
    </ContentPage>);

}