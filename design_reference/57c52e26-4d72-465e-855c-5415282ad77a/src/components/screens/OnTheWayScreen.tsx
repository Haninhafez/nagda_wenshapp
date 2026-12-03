import React, { useState } from 'react';
import { MapPinIcon, MessageCircleIcon, MessageSquareTextIcon, PhoneIcon, UserIcon } from 'lucide-react';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { IconButton } from '../IconButton';
import { Toast } from '../Toast';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { MapPlaceholder } from '../map/MapPlaceholder';
import { MapMarker } from '../map/MapMarker';
import { tripCopy, tripSample } from '../../data/tripCopy';
import type { ScreenProps } from '../../types/locale';

const DRIVER = { x: 22, y: 44 };
const CLIENT = { x: 76, y: 18 };
const ROUTE = [DRIVER, { x: 22, y: 18 }, CLIENT];

type ToastState = {open: boolean;title: string;variant: 'success' | 'info' | 'accent' | 'warning';};

export function OnTheWayScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = tripCopy[locale].onTheWay;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [toast, setToast] = useState<ToastState>({ open: false, title: '', variant: 'info' });
  const fare = locale === 'ar' ? `${tripSample.offer} جنيه` : `${tripSample.offer} EGP`;
  const notify = (title: string, variant: ToastState['variant']) => setToast({ open: true, title, variant });

  const stats = [
  { label: t.eta, value: t.minutes(tripSample.etaMin) },
  { label: t.distance, value: t.km(tripSample.distanceKm) },
  { label: t.fare, value: fare }];


  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="relative flex-1 overflow-hidden">
        <MapPlaceholder ariaLabel={t.mapLabel} route={ROUTE} routeLabel={t.km(tripSample.distanceKm)} routeLabelAt={{ x: 49, y: 18 }}>
          <MapMarker at={DRIVER} variant="driver" heading={0} label={t.you} />
          <MapMarker at={CLIENT} variant="pickup" label={t.clientPin} pulsing />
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
              <div className="flex gap-3">
                <Button variant="outline" size="lg" fullWidth onClick={() => notify(t.nearbyToast, 'info')}>
                  {t.nearby}
                </Button>
                <Button variant="primary" size="lg" fullWidth onClick={() => {
                notify(t.arrivedToast, 'success');
                window.setTimeout(() => flow.go('arrivedCode'), 700);
              }}>
                  {t.arrived}
                </Button>
              </div>
              <button
              type="button"
              onClick={() => flow.go('cancelTrip')}
              className="mx-auto rounded-md px-3 py-1 text-sm font-bold text-error underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              
                {t.cancel}
              </button>
            </div>
          }>
          
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary" aria-hidden>
              <UserIcon className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-text-secondary">{t.client}</p>
              <p className="truncate text-base font-bold text-text">{tripSample.clientName[locale]}</p>
            </div>
            <div className="flex gap-2">
              <IconButton
                variant="primary"
                aria-label={t.call}
                icon={<PhoneIcon />}
                onClick={() => window.open(`tel:${tripSample.clientPhone}`, '_self')} />
              
              <IconButton
                variant="surface"
                aria-label={t.whatsapp}
                icon={<MessageCircleIcon />}
                onClick={() => window.open(`https://wa.me/${tripSample.clientPhone.replace('+', '')}`, '_blank', 'noopener')} />
              
              <IconButton variant="surface" aria-label={t.chat} icon={<MessageSquareTextIcon />} onClick={() => flow.go('chat')} />
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-xl bg-background p-3">
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
            <div>
              <p className="text-xs text-text-secondary">{t.pickup}</p>
              <p className="text-sm font-semibold leading-relaxed text-text">{tripSample.pickup[locale]}</p>
            </div>
          </div>

          <dl className="mt-3 grid grid-cols-3 gap-2">
            {stats.map((s) =>
            <div key={s.label} className="flex flex-col items-center rounded-xl border border-border px-2 py-2.5">
                <dt className="text-[11px] text-text-secondary">{s.label}</dt>
                <dd className="mt-0.5 text-base font-extrabold text-text">{s.value}</dd>
              </div>
            )}
          </dl>
        </BottomSheet>
      </main>
    </>);

}