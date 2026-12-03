import React, { useState } from 'react';
import {
  BellIcon,
  FileCheckIcon,
  FileTextIcon,
  GlobeIcon,
  HeadphonesIcon,
  HelpCircleIcon,
  InfoIcon,
  LogOutIcon,
  MoonIcon,
  RulerIcon,
  ShieldIcon,
  Trash2Icon,
  TruckIcon,
  UserIcon } from
'lucide-react';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { DangerButton } from '../DangerButton';
import { OnlineToggle } from '../OnlineToggle';
import { SettingsGroup, SettingsRow } from '../SettingsRow';
import { Toast } from '../Toast';
import { TopAppBar } from '../TopAppBar';
import { useTheme } from '../ds/ThemeProvider';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { DriverNav } from '../driver/DriverNav';
import { driverProfile } from '../../data/driverProfile';
import { settingsCopy } from '../../data/settingsCopy';
import type { ScreenProps } from '../../types/locale';

type Confirm = 'logout' | 'delete' | null;

export function SettingsScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = settingsCopy[locale].settings;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const { theme, setTheme } = useTheme();
  const flow = useFlow();
  const [confirm, setConfirm] = useState<Confirm>(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{open: boolean;title: string;variant: 'info' | 'success';}>({ open: false, title: '', variant: 'info' });

  const runConfirm = () => {
    const kind = confirm;
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setConfirm(null);
      setToast({ open: true, title: kind === 'delete' ? t.deleteRequested : t.loggedOut, variant: 'success' });
    }, 900);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="none" dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="relative min-h-0 flex-1">
        <div className="absolute inset-x-4 top-4 z-50">
          <Toast open={toast.open} onClose={() => setToast((s) => ({ ...s, open: false }))} title={toast.title} variant={toast.variant} position="inline" dir={dir} />
        </div>

        <div className="flex h-full flex-col gap-4 overflow-y-auto px-5 pb-6 pt-5">
          <SettingsGroup title={t.groupAccount} dir={dir}>
            <SettingsRow icon={<UserIcon />} label={t.account} value={driverProfile.name[locale]} onClick={() => flow.go('myAccount')} dir={dir} />
            <SettingsRow icon={<TruckIcon />} label={t.winch} value={driverProfile.plate[locale]} onClick={() => flow.go('myAccount')} dir={dir} />
            <SettingsRow icon={<FileCheckIcon />} label={t.documents} onClick={() => flow.go('documents')} dir={dir} />
            <SettingsRow icon={<RulerIcon />} label={t.range} value={`${driverProfile.coverageKm}`} onClick={() => flow.go('coverage')} dir={dir} />
          </SettingsGroup>

          <SettingsGroup title={t.groupPrefs} dir={dir}>
            <SettingsRow icon={<BellIcon />} label={t.notifications} onClick={() => flow.go('notifications')} dir={dir} />
            <SettingsRow
              icon={<GlobeIcon />}
              label={t.language}
              value={t.languageValue}
              onClick={() => onLocaleChange(locale === 'ar' ? 'en' : 'ar')}
              dir={dir} />
            
            <SettingsRow
              icon={<MoonIcon />}
              label={t.darkMode}
              dir={dir}
              trailing={
              <OnlineToggle
                variant="switch"
                online={theme === 'dark'}
                onChange={(on) => setTheme(on ? 'dark' : 'light')}
                labels={{ switchLabel: t.darkMode }}
                dir={dir} />

              } />
            
          </SettingsGroup>

          <SettingsGroup title={t.groupAbout} dir={dir}>
            <SettingsRow icon={<InfoIcon />} label={t.about} onClick={() => flow.go('about')} dir={dir} />
            <SettingsRow icon={<FileTextIcon />} label={t.terms} onClick={() => flow.go('terms')} dir={dir} />
            <SettingsRow icon={<ShieldIcon />} label={t.privacy} onClick={() => flow.go('privacy')} dir={dir} />
            <SettingsRow icon={<HelpCircleIcon />} label={t.faq} onClick={() => flow.go('faq')} dir={dir} />
            <SettingsRow icon={<HeadphonesIcon />} label={t.support} onClick={() => flow.go('reportProblem')} dir={dir} />
          </SettingsGroup>

          <SettingsGroup dir={dir}>
            <SettingsRow icon={<LogOutIcon />} label={t.logout} destructive showChevron={false} onClick={() => setConfirm('logout')} dir={dir} />
            <SettingsRow icon={<Trash2Icon />} label={t.deleteAccount} destructive showChevron={false} onClick={() => setConfirm('delete')} dir={dir} />
          </SettingsGroup>

          <p className="pb-2 text-center text-xs text-text-subtle">{t.version}</p>
        </div>

        <BottomSheet
          open={confirm !== null}
          onClose={() => !busy && setConfirm(null)}
          contained
          dir={dir}
          closeLabel={t.close}
          title={confirm === 'delete' ? t.deleteTitle : t.logoutTitle}
          description={confirm === 'delete' ? t.deleteBody : t.logoutBody}
          footer={
          <div className="flex flex-col gap-2">
              <DangerButton size="lg" fullWidth loading={busy} onClick={runConfirm}>
                {confirm === 'delete' ? t.confirmDelete : t.confirmLogout}
              </DangerButton>
              <Button variant="ghost" size="lg" fullWidth disabled={busy} onClick={() => setConfirm(null)}>
                {t.cancel}
              </Button>
            </div>
          } />
        
      </main>
      <DriverNav locale={locale} initialTab="settings" />
    </>);

}