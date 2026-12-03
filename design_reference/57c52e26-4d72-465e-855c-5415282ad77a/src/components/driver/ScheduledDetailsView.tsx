import React, { useState } from 'react';
import { BanknoteIcon, CalendarClockIcon, FlagIcon, MapPinIcon, RouteIcon, TruckIcon } from 'lucide-react';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { Badge } from '../Badge';
import { CounterOfferSheet } from '../CounterOfferSheet';
import { RouteLegend } from '../RouteLegend';
import { Toast } from '../Toast';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { MapPlaceholder } from '../map/MapPlaceholder';
import { MapMarker } from '../map/MapMarker';
import { RouteOverlay } from '../map/RouteOverlay';
import { scheduledCopy, scheduledRequests, type ScheduledRequest } from '../../data/scheduledRequests';
import type { ScreenProps } from '../../types/locale';

const DRIVER = { x: 76, y: 46 };
const PICKUP = { x: 50, y: 36 };
const DESTINATION = { x: 22, y: 8 };
const LEG_TO_CLIENT = [DRIVER, { x: 76, y: 36 }, PICKUP];
const LEG_TO_DESTINATION = [PICKUP, { x: 50, y: 18 }, { x: 22, y: 18 }, DESTINATION];

interface ScheduledDetailsViewProps extends ScreenProps {
  request?: ScheduledRequest;
  onBack?: () => void;
  defaultCounterOpen?: boolean;
}

type ToastState = {open: boolean;title: string;description?: string;variant: 'success' | 'accent';};

export function ScheduledDetailsView({
  locale,
  onLocaleChange,
  request = scheduledRequests[0],
  onBack,
  defaultCounterOpen = false
}: ScheduledDetailsViewProps) {
  const t = scheduledCopy[locale];
  const d = t.details;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [counterOpen, setCounterOpen] = useState(defaultCounterOpen);
  const [sending, setSending] = useState(false);
  const [accepting, setAccepting] = useState(false);
  const [toast, setToast] = useState<ToastState>({ open: false, title: '', variant: 'accent' });

  const send = () => {
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setCounterOpen(false);
      setToast({ open: true, title: t.sentToast, variant: 'accent' });
    }, 1000);
  };

  const accept = () => {
    setAccepting(true);
    window.setTimeout(() => {
      setAccepting(false);
      setToast({ open: true, title: d.accepted, description: d.acceptedBody, variant: 'success' });
    }, 1000);
  };

  const rows = [
  { icon: <CalendarClockIcon />, label: d.dateTime, value: <>{request.date[locale]}{locale === 'ar' ? '، ' : ', '}<bdi dir="ltr">{request.time[locale]}</bdi></> },
  { icon: <TruckIcon />, label: d.serviceType, value: t.service },
  { icon: <MapPinIcon />, label: d.pickup, value: request.pickup[locale] },
  { icon: <FlagIcon />, label: d.destination, value: request.destination[locale] },
  { icon: <RouteIcon />, label: d.totalDistance, value: t.km(request.distanceKm + request.tripKm) },
  { icon: <BanknoteIcon />, label: d.fare, value: t.fare(request.fare), strong: true }];


  return (
    <>
      <TopAppBar title={d.appBar} navigation="back" onNavigationClick={onBack ?? flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="relative flex-1 overflow-hidden">
        <MapPlaceholder ariaLabel={d.mapLabel}>
          <RouteOverlay
            legs={[
            { points: LEG_TO_CLIENT, color: 'primary', label: t.km(request.distanceKm), labelAt: { x: 63, y: 36 } },
            { points: LEG_TO_DESTINATION, color: 'accent', label: t.km(request.tripKm), labelAt: { x: 36, y: 18 } }]
            } />
          
          <MapMarker at={DRIVER} variant="driver" heading={270} label={d.you} />
          <MapMarker at={PICKUP} variant="pickup" label={d.pickupPin} />
          <MapMarker at={DESTINATION} variant="destination" label={d.destinationPin} size="sm" />
        </MapPlaceholder>

        {/* Map geometry is physical (not mirrored), so the legend is pinned to the side kept clear of the route. */}
        <div className="absolute right-4 top-4 z-20">
          <RouteLegend
            card
            dir={dir}
            title={d.legendTitle}
            items={[
            { label: d.leg1, color: 'primary', meta: t.km(request.distanceKm) },
            { label: d.leg2, color: 'accent', meta: t.km(request.tripKm) }]
            } />
          
        </div>

        <div className="absolute inset-x-4 top-4 z-50">
          <Toast
            open={toast.open}
            onClose={() => setToast((s) => ({ ...s, open: false }))}
            title={toast.title}
            description={toast.description}
            variant={toast.variant}
            position="inline"
            dir={dir} />
          
        </div>

        <BottomSheet
          open
          contained
          showBackdrop={false}
          dismissible={false}
          dir={dir}
          title={
          <span className="flex items-center gap-2">
              {t.service}
              <Badge size="sm" variant="accentLight">{t.badge}</Badge>
            </span>
          }
          description={d.sheetDescription}
          footer={
          <div className="flex gap-3">
              <Button variant="primary" size="lg" fullWidth loading={accepting} loadingText={d.accepting} onClick={accept}>
                {d.accept}
              </Button>
              <Button variant="secondary" size="lg" fullWidth onClick={() => setCounterOpen(true)}>
                {d.counter}
              </Button>
            </div>
          }>
          
          <dl className="divide-y divide-border">
            {rows.map((r) =>
            <div key={r.label} className="flex items-center gap-3 py-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary [&>svg]:h-4 [&>svg]:w-4" aria-hidden>
                  {r.icon}
                </span>
                <dt className="shrink-0 text-sm text-text-secondary">{r.label}</dt>
                <dd className={`min-w-0 flex-1 truncate text-end ${r.strong ? 'text-lg font-extrabold' : 'text-sm font-bold'} text-text`}>
                  {r.value}
                </dd>
              </div>
            )}
          </dl>
        </BottomSheet>

        <CounterOfferSheet
          open={counterOpen}
          onClose={() => setCounterOpen(false)}
          onSend={send}
          sending={sending}
          clientFare={request.fare}
          min={request.fare + 1}
          step={5}
          quickAdds={[10, 20, 30]}
          currency="EGP"
          locale="en-US"
          contained
          labels={t.counter(request.fare)}
          dir={dir} />
        
      </main>
    </>);

}