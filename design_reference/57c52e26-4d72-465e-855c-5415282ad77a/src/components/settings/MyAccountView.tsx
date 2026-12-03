import React, { useRef, useState } from 'react';
import { CameraIcon, LockIcon, MailIcon, TruckIcon, UserIcon } from 'lucide-react';
import { Avatar } from '../Avatar';
import { Button } from '../Button';
import { IconButton } from '../IconButton';
import { Input } from '../Input';
import { Rating } from '../Rating';
import { Toast } from '../Toast';
import { TopAppBar } from '../TopAppBar';
import { UploadBox } from '../UploadBox';
import { RequiredLabel } from '../RequiredLabel';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { driverProfile } from '../../data/driverProfile';
import { settingsCopy } from '../../data/settingsCopy';
import { isValidEmail } from '../../utils/validation';
import type { ScreenProps } from '../../types/locale';

interface MyAccountViewProps extends ScreenProps {
  onBack?: () => void;
}

interface WinchPhoto {
  status: 'idle' | 'uploading' | 'uploaded';
  progress: number;
  fileName?: string;
  fileSize?: number;
  previewUrl?: string;
}

export function MyAccountView({ locale, onLocaleChange, onBack }: MyAccountViewProps) {
  const c = settingsCopy[locale];
  const t = c.account;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const fileRef = useRef<HTMLInputElement>(null);

  const [photo, setPhoto] = useState<string | undefined>();
  const [name, setName] = useState(driverProfile.name[locale]);
  const [email, setEmail] = useState(driverProfile.email);
  const [plate, setPlate] = useState(driverProfile.plate[locale]);
  const [winch, setWinch] = useState<WinchPhoto>({ status: 'uploaded', progress: 100, ...driverProfile.winchPhoto });
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  const emailOk = isValidEmail(email);
  const valid = name.trim().length >= 3 && emailOk && plate.trim().length >= 2 && winch.status === 'uploaded';
  const touch = () => setDirty(true);

  const pickWinch = (file: File) => {
    touch();
    const previewUrl = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined;
    setWinch({ status: 'uploading', progress: 0, fileName: file.name, fileSize: file.size, previewUrl });
    let p = 0;
    const id = window.setInterval(() => {
      p += 25;
      setWinch((w) => ({ ...w, progress: Math.min(p, 100), status: p >= 100 ? 'uploaded' : 'uploading' }));
      if (p >= 100) window.clearInterval(id);
    }, 220);
  };

  const save = () => {
    if (!valid || !dirty) return;
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setDirty(false);
      setToastOpen(true);
    }, 1000);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={onBack ?? flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <form
        noValidate
        className="relative flex min-h-0 flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}>
        
        <div className="absolute inset-x-4 top-4 z-50">
          <Toast open={toastOpen} onClose={() => setToastOpen(false)} title={t.saved} variant="success" position="inline" dir={dir} />
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6 pt-5">
          <section className="flex flex-col items-center rounded-2xl bg-surface p-5 shadow-card">
            <div className="relative">
              <Avatar src={photo} name={name || driverProfile.name[locale]} size="xl" />
              <IconButton
                size="sm"
                variant="primary"
                aria-label={t.editPhoto}
                icon={<CameraIcon />}
                onClick={() => fileRef.current?.click()}
                className="absolute -bottom-1 -end-1" />
              
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="sr-only"
                tabIndex={-1}
                aria-hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    setPhoto(URL.createObjectURL(f));
                    touch();
                  }
                }} />
              
            </div>
            <p className="mt-3 text-lg font-bold text-text">{name || driverProfile.name[locale]}</p>
            <dl className="mt-4 grid w-full grid-cols-2 divide-x divide-border rounded-xl bg-background py-3 rtl:divide-x-reverse">
              <div className="flex flex-col items-center gap-1">
                <dt className="text-xs text-text-secondary">{t.rating}</dt>
                <dd><Rating value={driverProfile.rating} compact readOnly label={t.rating} /></dd>
                <dd className="text-[11px] text-text-secondary">{t.reviews(driverProfile.reviews)}</dd>
              </div>
              <div className="flex flex-col items-center gap-1">
                <dt className="text-xs text-text-secondary">{t.trips}</dt>
                <dd className="text-xl font-extrabold text-text">{driverProfile.trips}</dd>
              </div>
            </dl>
          </section>

          <section className="mt-4 flex flex-col gap-4 rounded-2xl bg-surface p-4 shadow-card">
            <div>
              <RequiredLabel htmlFor="acc-name" required requiredText={t.required}>{t.name}</RequiredLabel>
              <Input id="acc-name" dir={dir} leadingIcon={<UserIcon />} value={name} required aria-required onChange={(e) => {setName(e.target.value);touch();}} />
            </div>
            <div>
              <RequiredLabel htmlFor="acc-phone" requiredText={t.required}>{t.phone}</RequiredLabel>
              <Input id="acc-phone" dir="ltr" value={driverProfile.phone} readOnly aria-readonly trailingIcon={<LockIcon className="h-4 w-4 text-text-secondary" />} helperText={t.phoneHelper} className="text-text-secondary" />
            </div>
            <div>
              <RequiredLabel htmlFor="acc-email" required requiredText={t.required}>{t.email}</RequiredLabel>
              <Input
                id="acc-email"
                dir="ltr"
                type="email"
                leadingIcon={<MailIcon />}
                value={email}
                error={!emailOk ? t.emailError : undefined}
                onChange={(e) => {setEmail(e.target.value.trim());touch();}} />
              
            </div>
          </section>

          <section className="mt-4 flex flex-col gap-4 rounded-2xl bg-surface p-4 shadow-card">
            <h2 className="text-base font-bold text-text">{t.winchSection}</h2>
            <div>
              <RequiredLabel htmlFor="acc-plate" required requiredText={t.required}>{t.plate}</RequiredLabel>
              <Input id="acc-plate" dir={dir} leadingIcon={<TruckIcon />} value={plate} required aria-required onChange={(e) => {setPlate(e.target.value.toUpperCase());touch();}} />
            </div>
            <div>
              <RequiredLabel required requiredText={t.required}>{t.winchPhoto}</RequiredLabel>
              <UploadBox
                label={t.winchHint}
                hint="JPG · PNG — 5MB"
                icon={<TruckIcon />}
                accept="image/*"
                dir={dir}
                labels={c.upload}
                status={winch.status}
                progress={winch.progress}
                fileName={winch.fileName}
                fileSize={winch.fileSize}
                previewUrl={winch.previewUrl}
                onFileSelect={pickWinch}
                onRemove={() => {setWinch({ status: 'idle', progress: 0 });touch();}} />
              
            </div>
          </section>
        </div>

        <div className="shrink-0 border-t border-border bg-surface px-5 pb-6 pt-3 shadow-sheet">
          <p className="mb-2 text-center text-xs font-semibold text-text-secondary" aria-live="polite">{dirty ? '\u00A0' : t.noChanges}</p>
          <Button type="submit" variant="primary" size="lg" fullWidth disabled={!dirty || !valid} loading={saving} loadingText={t.saving}>
            {t.save}
          </Button>
        </div>
      </form>
    </>);

}