import React, { useState } from 'react';
import { BanknoteIcon, MapPinIcon, NavigationIcon, TruckIcon } from 'lucide-react';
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
import { driverHomeCopy, sampleRequest } from '../../data/driverHomeCopy';
import type { ScreenProps } from '../../types/locale';

const DRIVER = { x: 22, y: 44 };
const CLIENT = { x: 76, y: 18 };
const ROUTE = [DRIVER, { x: 22, y: 18 }, CLIENT];
const LABEL_AT = { x: 49, y: 18 };

interface RequestDetailsViewProps extends ScreenProps {
  onBack?: () => void;
  defaultCounterOpen?: boolean;
}

type ToastState = {open: boolean;title: string;description?: string;variant: 'success' | 'accent';};

export function RequestDetailsView({ locale, onLocaleChange, onBack, defaultCounterOpen = false }: RequestDetailsViewProps) {
  const t = driverHomeCopy[locale];
  const d = t.details;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [counterOpen, setCounterOpen] = useState(defaultCounterOpen);

  const openCounter = () => {
    if (flow.current === 'requestDetails') flow.go('counterOffer');else
    setCounterOpen(true);
  };
  const [sending, setSending] = useState(false);
  const [accepting, setAccepting] = useState(false);
  const [toast, setToast] = useState<ToastState>({ open: false, title: '', variant: 'accent' });

  const send = () => {
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setCounterOpen(false);
      setToast({ open: true, title: t.counter.sentTitle, variant: 'accent' });
      window.setTimeout(() => flow.go('waiting'), 1200);
    }, 1000);
  };

  const accept = () => {
    setAccepting(true);
    window.setTimeout(() => {
      setAccepting(false);
      setToast({ open: true, title: d.accepted, description: d.acceptedBody, variant: 'success' });
      window.setTimeout(() => flow.go('onTheWay'), 1200);
    }, 1000);
  };

  const rows = [
  { icon: <MapPinIcon />, label: d.pickup, value: d.pickupValue },
  { icon: <NavigationIcon />, label: d.distance, value: d.distanceValue },
  { icon: <BanknoteIcon />, label: d.fare, value: d.fareValue, strong: true },
  { icon: <TruckIcon />, label: d.service, value: d.serviceValue }];


  return (
    <>
      <TopAppBar title={d.appBar} navigation="back" onNavigationClick={onBack ?? flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="relative flex-1 overflow-hidden">
        <MapPlaceholder ariaLabel={t.map.mapLabel} route={ROUTE} routeLabel={d.routeLabel} routeLabelAt={LABEL_AT}>
          <MapMarker at={DRIVER} variant="driver" heading={0} />
          <MapMarker at={CLIENT} variant="pickup" label={t.map.client} pulsing />
        </MapPlaceholder>

        <div className="absolute start-4 top-4 z-20">
          <RouteLegend card dir={dir} items={[{ label: d.legendDriver, color: 'primary', meta: d.distanceValue }]} />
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
              {d.sheetTitle}
              <Badge size="sm">{t.request.instant}</Badge>
            </span>
          }
          description={d.sheetDescription}
          footer={
          <div className="flex gap-3">
              <Button variant="primary" size="lg" fullWidth loading={accepting} loadingText={d.accepting} onClick={accept}>
                {d.accept}
              </Button>
              <Button variant="secondary" size="lg" fullWidth onClick={openCounter}>
                {d.counter}
              </Button>
            </div>
          }>
          
          <dl className="divide-y divide-border">
            {rows.map((r) =>
            <div key={r.label} className="flex items-center gap-3 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary [&>svg]:h-4 [&>svg]:w-4" aria-hidden>
                  {r.icon}
                </span>
                <dt className="flex-1 text-sm text-text-secondary">{r.label}</dt>
                <dd className={`text-end ${r.strong ? 'text-lg font-extrabold' : 'text-sm font-bold'} text-text`}>{r.value}</dd>
              </div>
            )}
          </dl>
        </BottomSheet>

        <CounterOfferSheet
          open={counterOpen}
          onClose={() => setCounterOpen(false)}
          onSend={send}
          sending={sending}
          clientFare={sampleRequest.fare}
          min={sampleRequest.fare + 1}
          step={5}
          quickAdds={[10, 20, 30]}
          currency="EGP"
          locale="en-US"
          contained
          labels={t.counter}
          dir={dir} />
        
      </main>
    </>);

}