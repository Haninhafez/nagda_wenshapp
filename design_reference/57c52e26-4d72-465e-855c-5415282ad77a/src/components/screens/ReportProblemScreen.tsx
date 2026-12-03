import React, { useState } from 'react';
import { CheckIcon, ChevronDownIcon, ImageIcon } from 'lucide-react';
import { Button } from '../Button';
import { UploadBox } from '../UploadBox';
import { TextArea } from '../TextArea';
import { RequiredLabel } from '../RequiredLabel';
import { ContentPage } from '../content/ContentPage';
import { ResultPanel } from '../trip/ResultPanel';
import { useSimulatedUploads } from '../../hooks/useSimulatedUploads';
import { problemCategories, systemStatesCopy } from '../../data/systemStatesCopy';
import { copy } from '../../data/copy';
import type { ScreenProps } from '../../types/locale';

const MIN_CHARS = 15;
const KEYS = ['photo'] as const;

export function ReportProblemScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = systemStatesCopy[locale];
  const t = c.report;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const { uploads, select, remove } = useSimulatedUploads(KEYS);
  const photo = uploads.photo;

  const valid = category !== '' && description.trim().length >= MIN_CHARS && photo.status !== 'uploading';

  const submit = () => {
    if (!valid) return;
    setStatus('sending');
    window.setTimeout(() => setStatus('sent'), 1000);
  };

  const reset = () => {
    setCategory('');
    setDescription('');
    remove('photo');
    setStatus('idle');
  };

  if (status === 'sent') {
    return (
      <ContentPage title={t.title} locale={locale} onLocaleChange={onLocaleChange}>
        <div className="flex min-h-[560px] flex-col">
          <ResultPanel
            icon={<CheckIcon strokeWidth={3} />}
            tone="success"
            title={t.doneTitle}
            body={t.doneBody}
            action={<Button variant="secondary" size="lg" fullWidth onClick={reset}>{t.newReport}</Button>} />
          
        </div>
      </ContentPage>);

  }

  return (
    <ContentPage
      title={t.title}
      locale={locale}
      onLocaleChange={onLocaleChange}
      footer={
      <div className="flex flex-col gap-2">
          <p className="text-center text-xs font-semibold text-text-secondary" aria-live="polite">{valid ? '\u00A0' : t.missing}</p>
          <Button variant="primary" size="lg" fullWidth disabled={!valid} loading={status === 'sending'} loadingText={t.submitting} onClick={submit}>
            {t.submit}
          </Button>
        </div>
      }>
      
      <p className="mb-4 text-sm leading-relaxed text-text-secondary">{t.intro}</p>

      <section className="flex flex-col gap-4 rounded-2xl bg-surface p-4 shadow-card">
        <div>
          <RequiredLabel htmlFor="report-category" required requiredText={c.required}>{t.category}</RequiredLabel>
          <div className="relative">
            <select
              id="report-category"
              value={category}
              required
              aria-required
              onChange={(e) => setCategory(e.target.value)}
              className={`h-12 w-full appearance-none rounded-xl border border-border bg-surface pe-10 ps-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-light ${
              category ? 'font-semibold text-text' : 'text-text-subtle'}`
              }>
              
              <option value="" disabled>{t.categoryPlaceholder}</option>
              {problemCategories.map((p) =>
              <option key={p.id} value={p.id}>{p.label[locale]}</option>
              )}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" aria-hidden />
          </div>
        </div>

        <div>
          <RequiredLabel htmlFor="report-description" required requiredText={c.required}>{t.description}</RequiredLabel>
          <TextArea
            id="report-description"
            rows={5}
            maxLength={500}
            required
            aria-required
            aria-describedby="report-description-hint"
            value={description}
            placeholder={t.descriptionPlaceholder}
            onChange={(e) => setDescription(e.target.value)} />
          
          <div id="report-description-hint" className="mt-1 flex justify-between text-xs text-text-secondary">
            <span>{t.descriptionHint(MIN_CHARS)}</span>
            <span dir="ltr">{description.length}/500</span>
          </div>
        </div>

        <div>
          <RequiredLabel requiredText={c.required} aside={c.optional}>{t.photo}</RequiredLabel>
          <UploadBox
            label={t.photoHint}
            hint="JPG · PNG — 5MB"
            icon={<ImageIcon />}
            accept="image/*"
            dir={dir}
            labels={copy[locale].upload}
            status={photo.status}
            progress={photo.progress}
            fileName={photo.fileName}
            fileSize={photo.fileSize}
            previewUrl={photo.previewUrl}
            onFileSelect={(f) => select('photo', f)}
            onRemove={photo.status !== 'idle' ? () => remove('photo') : undefined} />
          
        </div>
      </section>
    </ContentPage>);

}