import React, { useState } from 'react';
import { FlagIcon, InfoIcon, MessageSquareTextIcon, PhoneIcon } from 'lucide-react';
import { Badge } from '../Badge';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { IconButton } from '../IconButton';
import { Toast } from '../Toast';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { MapPlaceholder } from '../map/MapPlaceholder';
import { MapMarker } from '../map/MapMarker';
import { RouteOverlay } from '../map/RouteOverlay';
import { tripEndCopy, tripEndSample } from '../../data/tripEndCopy';
import type { ScreenProps } from '../../types/locale';

const PICKUP = { x: 22, y: 46 };
const DRIVER = { x: 22, y: 30 };
const DESTINATION = { x: 76, y: 8 };
const DONE_LEG = [PICKUP, DRIVER];
const REMAINING_LEG = [DRIVER, { x: 22, y: 18 }, { x: 76, y: 18 }, DESTINATION];

type ToastState = {open: boolean;title: string;variant: 'success' | 'info';};

export function InTransitScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = tripEndCopy[locale].transit;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [toast, setToast] = useState<ToastState>({ open: false, title: '', variant: 'info' });
  const [arriving, setArriving] = useState(false);

  const arrive = () => {
    setArriving(true);
    window.setTimeout(() => {
      setArriving(false);
      setToast({ open: true, title: t.arrivedToast, variant: 'success' });
      window.setTimeout(() => flow.go('invoice'), 800);
    }, 900);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="relative flex-1 overflow-hidden">
        <MapPlaceholder ariaLabel={t.mapLabel}>
          <RouteOverlay
            legs={[
            { points: DONE_LEG, color: 'primary' },
            { points: REMAINING_LEG, color: 'accent', label: t.km(tripEndSample.remainingKm), labelAt: { x: 49, y: 18 } }]
            } />
          
          <MapMarker at={PICKUP} variant="pickup" size="sm" label={t.pickupPin} />
          <MapMarker at={DESTINATION} variant="destination" label={t.destinationPin} />
          <MapMarker at={DRIVER} variant="driver" heading={0} selected />
        </MapPlaceholder>

        <div className="absolute inset-x-4 top-4 z-50">
          <Toast open={toast.open} onClose={() => setToast((s) => ({ ...s, open: false }))} title={toast.title} variant={toast.variant} position="inline" dir={dir} />
        </div>

        <BottomSheet
          open
          contained
          showBackdrop={false}
          dismissible={false}
          dir={dir}
          aria-label={t.sheetLabel}
          footer={
          <div className="flex flex-col gap-2">
              <Button variant="primary" size="lg" fullWidth loading={arriving} onClick={arrive} startIcon={<FlagIcon />} mirrorIconsInRtl={false}>
                {t.arrived}
              </Button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-text-secondary">
                <InfoIcon className="h-3.5 w-3.5" aria-hidden />
                {t.cancelNote}
              </p>
            </div>
          }>
          
          <div className="flex items-center justify-between gap-3">
            <Badge variant="accent" dot pulse>{t.status}</Badge>
            <div className="flex gap-2">
              <IconButton
                variant="primary"
                aria-label={t.call}
                icon={<PhoneIcon />}
                onClick={() => window.open(`tel:${tripEndSample.clientPhone}`, '_self')} />
              
              <IconButton
                variant="surface"
                aria-label={t.chat}
                icon={<MessageSquareTextIcon />}
                onClick={() => flow.go('chat')} />
              
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-xl bg-background p-3">
            <FlagIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            <div>
              <p className="text-xs text-text-secondary">{t.destination}</p>
              <p className="text-sm font-semibold leading-relaxed text-text">{tripEndSample.destination[locale]}</p>
            </div>
          </div>

          <dl className="mt-3 grid grid-cols-2 gap-2">
            <div className="flex flex-col items-center rounded-xl border border-border px-2 py-2.5">
              <dt className="text-xs text-text-secondary">{t.remaining}</dt>
              <dd className="mt-0.5 text-lg font-extrabold text-text">{t.km(tripEndSample.remainingKm)}</dd>
            </div>
            <div className="flex flex-col items-center rounded-xl border border-border px-2 py-2.5">
              <dt className="text-xs text-text-secondary">{t.eta}</dt>
              <dd className="mt-0.5 text-lg font-extrabold text-text">{t.minutes(tripEndSample.etaMin)}</dd>
            </div>
          </dl>
        </BottomSheet>
      </main>
    </>);

}