import React, { useEffect } from 'react';
import { CheckCircle2Icon, CreditCardIcon, MailIcon, RulerIcon, TruckIcon, UserIcon, UserSquareIcon } from 'lucide-react';
import { Button } from '../Button';
import { Input } from '../Input';
import { TopAppBar } from '../TopAppBar';
import { UploadBox } from '../UploadBox';
import { RequiredLabel } from '../RequiredLabel';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { copy } from '../../data/copy';
import { useDriverRegistration, type UploadKey } from './useDriverRegistration';
import type { ScreenProps } from '../../types/locale';

export function DriverRegistrationScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = copy[locale];
  const t = c.registration;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const f = useDriverRegistration();
  const flow = useFlow();

  useEffect(() => {
    if (f.submitState !== 'submitted') return;
    const id = window.setTimeout(() => flow.go('pending'), 900);
    return () => window.clearTimeout(id);
  }, [f.submitState, flow.go]);

  const upload = (key: UploadKey, label: string, hint: string, icon: React.ReactNode) => {
    const u = f.uploads[key];
    return (
      <div>
        <RequiredLabel required requiredText={c.required}>{label}</RequiredLabel>
        <UploadBox
          label={hint}
          hint="JPG · PNG · PDF — 5MB"
          icon={icon}
          accept="image/*,.pdf"
          dir={dir}
          labels={c.upload}
          status={u.status}
          progress={u.progress}
          fileName={u.fileName}
          fileSize={u.fileSize}
          previewUrl={u.previewUrl}
          onFileSelect={(file) => f.selectFile(key, file)}
          onRemove={u.status !== 'idle' ? () => f.removeFile(key) : undefined} />
        
      </div>);

  };

  if (f.submitState === 'submitted') {
    return (
      <>
        <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
        <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
        <main className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-success-light">
            <CheckCircle2Icon className="h-10 w-10 text-success" aria-hidden />
          </div>
          <h2 className="text-2xl font-bold text-text">{t.successTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{t.successBody}</p>
          <Button variant="outline" size="md" className="mt-8" onClick={() => f.setSubmitState('idle')}>
            {t.editAgain}
          </Button>
        </main>
      </>);

  }

  const coverageError = f.touched.coverage && !f.coverageValid ? t.coverageError : undefined;
  const emailError = f.touched.email && !f.emailValid ? t.emailError : undefined;

  return (
    <>
      <TopAppBar title={t.appBar} subtitle={t.subtitle} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <form
        className="flex min-h-0 flex-1 flex-col"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          f.submit();
        }}>
        
        <div className="flex-1 overflow-y-auto px-5 pb-6 pt-5">
          <p className="mb-5 text-sm leading-relaxed text-text-secondary">{t.intro}</p>

          <Section title={t.sectionPersonal}>
            <div>
              <RequiredLabel htmlFor="reg-name" required requiredText={c.required}>{t.fullName}</RequiredLabel>
              <Input
                id="reg-name"
                dir={dir}
                autoComplete="name"
                placeholder={t.fullNamePlaceholder}
                leadingIcon={<UserIcon />}
                value={f.fullName}
                required
                aria-required
                onChange={(e) => f.setFullName(e.target.value)}
                onBlur={() => f.touch('fullName')} />
              
            </div>
            <div>
              <RequiredLabel htmlFor="reg-email" requiredText={c.required} aside={t.emailOptional}>{t.email}</RequiredLabel>
              <Input
                id="reg-email"
                dir="ltr"
                type="email"
                autoComplete="email"
                placeholder={t.emailPlaceholder}
                leadingIcon={<MailIcon />}
                value={f.email}
                error={emailError}
                onChange={(e) => f.setEmail(e.target.value.trim())}
                onBlur={() => f.touch('email')} />
              
            </div>
            {upload('profile', t.profilePhoto, t.profileHint, <UserSquareIcon />)}
          </Section>

          <Section title={t.sectionDocs}>
            {upload('license', t.license, t.licenseHint, <CreditCardIcon />)}
          </Section>

          <Section title={t.sectionWinch}>
            <div>
              <RequiredLabel htmlFor="reg-plate" required requiredText={c.required}>{t.plate}</RequiredLabel>
              <Input
                id="reg-plate"
                dir={dir}
                placeholder={t.platePlaceholder}
                leadingIcon={<TruckIcon />}
                value={f.plate}
                required
                aria-required
                onChange={(e) => f.setPlate(e.target.value.toUpperCase())}
                onBlur={() => f.touch('plate')} />
              
            </div>
            {upload('winch', t.winchPhoto, t.winchHint, <TruckIcon />)}
            <div>
              <RequiredLabel htmlFor="reg-coverage" required requiredText={c.required}>{t.coverage}</RequiredLabel>
              <Input
                id="reg-coverage"
                dir="ltr"
                type="text"
                inputMode="numeric"
                placeholder={t.coveragePlaceholder}
                leadingIcon={<RulerIcon />}
                trailingIcon={<span className="text-sm font-semibold text-text-secondary">{t.coverageUnit}</span>}
                value={f.coverage}
                required
                aria-required
                helperText={coverageError ? undefined : t.coverageHelper}
                error={coverageError}
                onChange={(e) => f.setCoverage(e.target.value)}
                onBlur={() => f.touch('coverage')} />
              
            </div>
          </Section>
        </div>

        <div className="shrink-0 border-t border-border bg-surface px-5 pb-6 pt-3 shadow-sheet">
          <p className="mb-2 text-center text-xs font-semibold text-text-secondary" aria-live="polite">
            {f.remaining > 0 ? t.remaining(f.remaining) : '\u00A0'}
          </p>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={!f.canSubmit}
            loading={f.submitState === 'submitting'}
            loadingText={t.submitting}>
            
            {t.submit}
          </Button>
        </div>
      </form>
    </>);

}

function Section({ title, children }: {title: string;children: React.ReactNode;}) {
  return (
    <section className="mb-5 rounded-2xl bg-surface p-4 shadow-card">
      <h2 className="mb-4 text-base font-bold text-text">{title}</h2>
      <div className="flex flex-col gap-4">{children}</div>
    </section>);

}