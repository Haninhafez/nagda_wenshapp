import React, { useState } from 'react';
import { HeadphonesIcon, IdCardIcon, MapPinOffIcon, RefreshCwIcon, ShieldAlertIcon, WifiOffIcon } from 'lucide-react';
import { EmptyState } from '../EmptyState';
import { Toast } from '../Toast';
import { ContentPage } from '../content/ContentPage';
import { systemStatesCopy } from '../../data/systemStatesCopy';
import type { ScreenProps } from '../../types/locale';

export function ErrorStatesScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = systemStatesCopy[locale].errors;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const [toastOpen, setToastOpen] = useState(false);
  const act = () => setToastOpen(true);

  return (
    <ContentPage
      title={t.title}
      locale={locale}
      onLocaleChange={onLocaleChange}
      overlay={<Toast open={toastOpen} onClose={() => setToastOpen(false)} title={t.actionToast} variant="info" position="inline" dir={dir} />}>
      
      <div className="flex flex-col gap-3">
        <EmptyState
          bordered
          size="sm"
          dir={dir}
          variant="offline"
          icon={WifiOffIcon}
          title={t.offlineTitle}
          description={t.offlineBody}
          secondaryAction={{ label: t.retry, icon: RefreshCwIcon, onClick: act }} />
        
        <EmptyState
          bordered
          size="sm"
          dir={dir}
          variant="no-location"
          icon={MapPinOffIcon}
          title={t.gpsTitle}
          description={t.gpsBody}
          secondaryAction={{ label: t.enableGps, onClick: act }} />
        
        <EmptyState
          bordered
          size="sm"
          dir={dir}
          variant="no-results"
          icon={ShieldAlertIcon}
          title={t.suspendedTitle}
          description={t.suspendedBody}
          secondaryAction={{ label: t.support, icon: HeadphonesIcon, onClick: act }} />
        
        <EmptyState
          bordered
          size="sm"
          dir={dir}
          variant="no-results"
          icon={IdCardIcon}
          title={t.licenseTitle}
          description={t.licenseBody}
          action={{ label: t.updateDoc, onClick: act }} />
        
      </div>
    </ContentPage>);

}