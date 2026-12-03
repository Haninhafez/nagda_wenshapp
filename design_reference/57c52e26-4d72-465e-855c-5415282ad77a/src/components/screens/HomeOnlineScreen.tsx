import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeftIcon, RotateCcwIcon, ZapIcon } from 'lucide-react';
import { Badge } from '../Badge';
import { OnlineToggle } from '../OnlineToggle';
import { RequestCard } from '../RequestCard';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { MapPlaceholder } from '../map/MapPlaceholder';
import { MapMarker } from '../map/MapMarker';
import { DriverNav } from '../driver/DriverNav';
import { DRIVER_HOME_POINT } from './HomeOfflineScreen';
import { driverHomeCopy, sampleRequest } from '../../data/driverHomeCopy';
import type { ScreenProps } from '../../types/locale';

export function HomeOnlineScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = driverHomeCopy[locale];
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [online, setOnline] = useState(true);
  const [showCard, setShowCard] = useState(true);
  const [expired, setExpired] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [accepting, setAccepting] = useState(false);

  const restart = () => {
    setExpired(false);
    setResetKey((k) => k + 1);
    setShowCard(true);
  };

  const dismissAndReturn = () => {
    setShowCard(false);
    window.setTimeout(restart, 2500);
  };

  const goOffline = (on: boolean) => {
    setOnline(on);
    if (!on) {
      window.setTimeout(() => {
        flow.go('homeOffline');
        setOnline(true);
      }, 400);
    }
  };

  const openDetails = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (!expired) flow.go('requestDetails');
  };

  return (
    <>
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="relative flex-1 overflow-hidden">
        <MapPlaceholder ariaLabel={t.map.mapLabel}>
          <MapMarker at={DRIVER_HOME_POINT} variant="driver" label={t.map.you} pulsing={online} />
          {online && showCard && <MapMarker at={{ x: 76, y: 18 }} variant="pickup" size="sm" />}
        </MapPlaceholder>

        <div className="absolute inset-x-4 top-4 z-20">
          <OnlineToggle variant="card" online={online} onChange={goOffline} labels={t.toggle} dir={dir} />
        </div>

        {online && !showCard &&
        <p role="status" className="absolute inset-x-4 bottom-4 z-20 rounded-2xl bg-surface px-4 py-3 text-center text-sm font-semibold text-text-secondary shadow-card">
            {t.request.waiting}
          </p>
        }

        <AnimatePresence>
          {online && showCard &&
          <motion.div
            key={resetKey}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            exit={{ y: '110%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="absolute inset-x-3 bottom-3 z-30">
            
              <div className="mb-2 flex items-center justify-between gap-2">
                <Badge icon={<ZapIcon />}>{t.request.instant}</Badge>
                {expired ?
              <button
                type="button"
                onClick={restart}
                className="inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1.5 text-xs font-bold text-primary shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                
                    <RotateCcwIcon className="h-3.5 w-3.5" aria-hidden />
                    {t.request.restart}
                  </button> :

              <button
                type="button"
                onClick={() => flow.go('requestDetails')}
                className="inline-flex items-center gap-0.5 rounded-full bg-surface px-3 py-1.5 text-xs font-bold text-primary shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                
                    {t.request.details}
                    <ChevronLeftIcon className={`h-3.5 w-3.5 ${dir === 'ltr' ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
              }
              </div>
              <div onClick={openDetails} className={expired ? '' : 'cursor-pointer'}>
                <RequestCard
                resetKey={resetKey}
                distanceKm={sampleRequest.distanceKm}
                fare={sampleRequest.fare}
                currency="EGP"
                locale="en-US"
                duration={sampleRequest.durationSec}
                accepting={accepting}
                labels={t.request.cardLabels}
                dir={dir}
                onExpire={() => setExpired(true)}
                onAccept={() => {
                  setAccepting(true);
                  window.setTimeout(() => {
                    setAccepting(false);
                    flow.go('requestDetails');
                  }, 900);
                }}
                onCounterOffer={() => flow.go('counterOffer')}
                onReject={dismissAndReturn} />
              
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </main>
      <DriverNav locale={locale} initialTab="home" />
    </>);

}