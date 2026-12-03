import React, { useState } from 'react';
import { AlertTriangleIcon, CalendarIcon, IdCardIcon, RefreshCwIcon, TruckIcon } from 'lucide-react';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { StatusChip } from '../StatusChip';
import { Toast } from '../Toast';
import { TopAppBar } from '../TopAppBar';
import { UploadBox } from '../UploadBox';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { useSimulatedUploads } from '../../hooks/useSimulatedUploads';
import { driverDocuments, type DocumentStatus } from '../../data/driverProfile';
import { settingsCopy } from '../../data/settingsCopy';
import type { ScreenProps } from '../../types/locale';

const KEYS = ['license'] as const;

interface DocumentsViewProps extends ScreenProps {
  onBack?: () => void;
}

export function DocumentsView({ locale, onLocaleChange, onBack }: DocumentsViewProps) {
  const c = settingsCopy[locale];
  const t = c.documents;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [licenseStatus, setLicenseStatus] = useState<DocumentStatus>(driverDocuments[0].status);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const { uploads, select, remove } = useSimulatedUploads(KEYS);
  const file = uploads.license;

  const docs = [
  { ...driverDocuments[0], label: t.license, icon: <IdCardIcon />, status: licenseStatus },
  { ...driverDocuments[1], label: t.winch, icon: <TruckIcon />, status: driverDocuments[1].status }];

  const showWarning = licenseStatus === 'approved';

  const submit = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSheetOpen(false);
      setLicenseStatus('pending');
      remove('license');
      setToastOpen(true);
    }, 1000);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={onBack ?? flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="relative flex min-h-0 flex-1 flex-col">
        <div className="absolute inset-x-4 top-4 z-50">
          <Toast open={toastOpen} onClose={() => setToastOpen(false)} title={t.submitted} variant="success" position="inline" dir={dir} />
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6 pt-5">
          <p className="mb-4 text-sm leading-relaxed text-text-secondary">{t.intro}</p>

          {showWarning &&
          <div role="alert" className="mb-4 flex items-start gap-3 rounded-2xl bg-warning-light p-4">
              <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden />
              <div>
                <p className="text-sm font-bold text-text">{t.warningTitle}</p>
                <p className="mt-1 text-sm leading-relaxed text-text-secondary">{t.warningBody}</p>
              </div>
            </div>
          }

          <ul className="overflow-hidden rounded-2xl bg-surface shadow-card">
            {docs.map((d, i) =>
            <li key={d.id} className={`flex items-center gap-3 p-4 ${i > 0 ? 'border-t border-border' : ''}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary [&>svg]:h-5 [&>svg]:w-5" aria-hidden>
                  {d.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-text">{d.label}</p>
                  <p className={`mt-0.5 flex items-center gap-1 text-xs ${d.expiringSoon && d.status === 'approved' ? 'font-bold text-warning' : 'text-text-secondary'}`}>
                    <CalendarIcon className="h-3.5 w-3.5" aria-hidden />
                    {t.expires} {d.expiry[locale]}
                  </p>
                </div>
                <StatusChip status={d.status} size="sm" dir={dir} />
              </li>
            )}
          </ul>
        </div>

        <div className="shrink-0 border-t border-border bg-surface px-5 pb-6 pt-3 shadow-sheet">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            startIcon={<RefreshCwIcon />}
            mirrorIconsInRtl={false}
            disabled={licenseStatus === 'pending'}
            onClick={() => setSheetOpen(true)}>
            
            {t.update}
          </Button>
        </div>

        <BottomSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          contained
          dir={dir}
          closeLabel={t.close}
          title={t.sheetTitle}
          description={t.sheetDescription}
          footer={
          <Button variant="primary" size="lg" fullWidth disabled={file.status !== 'uploaded'} loading={submitting} loadingText={t.submitting} onClick={submit}>
              {t.submit}
            </Button>
          }>
          
          <UploadBox
            label={t.upload}
            hint={t.uploadHint}
            icon={<IdCardIcon />}
            accept="image/*,.pdf"
            dir={dir}
            labels={c.upload}
            status={file.status}
            progress={file.progress}
            fileName={file.fileName}
            fileSize={file.fileSize}
            previewUrl={file.previewUrl}
            onFileSelect={(f) => select('license', f)}
            onRemove={file.status !== 'idle' ? () => remove('license') : undefined} />
          
        </BottomSheet>
      </main>
    </>);

}