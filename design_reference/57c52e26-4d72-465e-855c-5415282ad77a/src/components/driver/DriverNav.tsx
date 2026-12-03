import React from 'react';
import { CalendarClockIcon, HomeIcon, SettingsIcon, WalletIcon } from 'lucide-react';
import { BottomNavigation } from '../BottomNavigation';
import { useFlow, type FrameId } from '../frames/FlowContext';
import { driverHomeCopy } from '../../data/driverHomeCopy';
import type { Locale } from '../../types/locale';

type DriverTab = 'home' | 'scheduled' | 'earnings' | 'settings';

const TAB_FRAME: Record<DriverTab, FrameId> = {
  home: 'homeOffline',
  scheduled: 'scheduledTab',
  earnings: 'earnings',
  settings: 'settings'
};

/** Driver bottom navigation. The active tab is fixed per screen; tapping another tab jumps to its frame. */
export function DriverNav({ locale, initialTab = 'home' }: {locale: Locale;initialTab?: DriverTab;}) {
  const t = driverHomeCopy[locale].nav;
  const flow = useFlow();

  const select = (value: string) => {
    const tab = value as DriverTab;
    if (tab === initialTab) return;
    flow.go(TAB_FRAME[tab]);
  };

  return (
    <BottomNavigation
      fixed={false}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      ariaLabel={t.aria}
      value={initialTab}
      onChange={select}
      className="relative z-20 shrink-0"
      items={[
      { value: 'home', label: t.home, icon: <HomeIcon /> },
      { value: 'scheduled', label: t.scheduled, icon: <CalendarClockIcon /> },
      { value: 'earnings', label: t.earnings, icon: <WalletIcon /> },
      { value: 'settings', label: t.settings, icon: <SettingsIcon /> }]
      } />);


}