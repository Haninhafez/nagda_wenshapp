import React, { useState } from 'react';
import { CameraIcon, ScanSearchIcon } from 'lucide-react';
import { Button } from '../Button';
import { TextArea } from '../TextArea';
import { Toast } from '../Toast';
import { TopAppBar } from '../TopAppBar';
import { UploadBox } from '../UploadBox';
import { RequiredLabel } from '../RequiredLabel';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { useSimulatedUploads } from '../../hooks/useSimulatedUploads';
import { tripCopy } from '../../data/tripCopy';
import type { ScreenProps } from '../../types/locale';

const SIDES = ['front', 'back', 'right', 'left'] as const;
const KEYS = [...SIDES, 'scratches'] as const;

export function InspectionPhotosScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = tripCopy[locale];
  const t = c.inspection;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const { uploads, select, remove } = useSimulatedUploads(KEYS);
  const [notes, setNotes] = useState('');
  const [starting, setStarting] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  const remaining = SIDES.filter((s) => uploads[s].status !== 'uploaded').length;

  const start = () => {
    if (remaining > 0) return;
    setStarting(true);
    window.setTimeout(() => {
      setStarting(false);
      setToastOpen(true);
      window.setTimeout(() => flow.go('inTransit'), 800);
    }, 1000);
  };

  const box = (key: (typeof KEYS)[number], label: string, hint: string, icon: React.ReactNode, required: boolean) => {
    const u = uploads[key];
    return (
      <div key={key}>
        <RequiredLabel required={required} requiredText={t.required} aside={required ? undefined : t.optional}>
          {label}
        </RequiredLabel>
        <UploadBox
          label={hint}
          hint="JPG · PNG"
          icon={icon}
          accept="image/*"
          dir={dir}
          labels={c.upload}
          status={u.status}
          progress={u.progress}
          fileName={u.fileName}
          fileSize={u.fileSize}
          previewUrl={u.previewUrl}
          onFileSelect={(file) => select(key, file)}
          onRemove={u.status !== 'idle' ? () => remove(key) : undefined} />
        
      </div>);

  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <form
        noValidate
        className="relative flex min-h-0 flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault();
          start();
        }}>
        
        <div className="absolute inset-x-4 top-4 z-50">
          <Toast open={toastOpen} onClose={() => setToastOpen(false)} title={t.started} variant="success" position="inline" dir={dir} />
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6 pt-5">
          <p className="mb-5 text-sm leading-relaxed text-text-secondary">{t.intro}</p>

          <section className="mb-5 rounded-2xl bg-surface p-4 shadow-card">
            <h2 className="mb-4 text-base font-bold text-text">{t.sectionPhotos}</h2>
            <div className="flex flex-col gap-4">
              {SIDES.map((s) => box(s, t.sides[s], t.sideHint, <CameraIcon />, true))}
            </div>
          </section>

          <section className="rounded-2xl bg-surface p-4 shadow-card">
            <h2 className="mb-4 text-base font-bold text-text">{t.sectionExtra}</h2>
            <div className="flex flex-col gap-4">
              {box('scratches', t.scratches, t.scratchesHint, <ScanSearchIcon />, false)}
              <div>
                <RequiredLabel htmlFor="inspection-notes" requiredText={t.required} aside={t.optional}>
                  {t.notes}
                </RequiredLabel>
                <TextArea
                  id="inspection-notes"
                  rows={3}
                  value={notes}
                  maxLength={300}
                  placeholder={t.notesPlaceholder}
                  onChange={(e) => setNotes(e.target.value)} />
                
                <p dir="ltr" className="mt-1 text-end text-xs text-text-secondary">{notes.length}/300</p>
              </div>
            </div>
          </section>
        </div>

        <div className="shrink-0 border-t border-border bg-surface px-5 pb-6 pt-3 shadow-sheet">
          <p className="mb-2 text-center text-xs font-semibold text-text-secondary" aria-live="polite">
            {remaining > 0 ? t.remaining(remaining) : '\u00A0'}
          </p>
          <Button type="submit" variant="primary" size="lg" fullWidth disabled={remaining > 0} loading={starting} loadingText={t.starting}>
            {t.start}
          </Button>
        </div>
      </form>
    </>);

}