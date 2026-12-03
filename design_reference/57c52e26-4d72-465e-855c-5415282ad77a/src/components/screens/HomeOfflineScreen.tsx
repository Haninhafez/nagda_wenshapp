import React, { useState } from 'react';
import { OnlineToggle } from '../OnlineToggle';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { MapPlaceholder } from '../map/MapPlaceholder';
import { MapMarker } from '../map/MapMarker';
import { DriverNav } from '../driver/DriverNav';
import { driverHomeCopy } from '../../data/driverHomeCopy';
import type { ScreenProps } from '../../types/locale';

export const DRIVER_HOME_POINT = { x: 50, y: 36 };

export function HomeOfflineScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = driverHomeCopy[locale];
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [online, setOnline] = useState(false);

  const toggle = (on: boolean) => {
    setOnline(on);
    if (on) {
      window.setTimeout(() => {
        flow.go('homeOnline');
        setOnline(false);
      }, 400);
    }
  };

  return (
    <>
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="relative flex-1 overflow-hidden">
        <MapPlaceholder ariaLabel={t.map.mapLabel}>
          <MapMarker at={DRIVER_HOME_POINT} variant="driver" label={t.map.you} />
        </MapPlaceholder>
        <div className="absolute inset-x-4 top-4 z-20">
          <OnlineToggle variant="card" online={online} onChange={toggle} labels={t.toggle} dir={dir} />
        </div>
      </main>
      <DriverNav locale={locale} initialTab="home" />
    </>);

}