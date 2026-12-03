import React, { useState } from 'react';
import { CheckCircle2Icon, PhoneIcon } from 'lucide-react';
import { Button } from '../Button';
import { Input } from '../Input';
import { TopAppBar } from '../TopAppBar';
import { RequiredLabel } from '../RequiredLabel';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { copy } from '../../data/copy';
import { isValidEgyptPhone, toLatinDigits } from '../../utils/validation';
import type { ScreenProps } from '../../types/locale';

export function PhoneScreen({ locale, onLocaleChange }: ScreenProps) {
  const c = copy[locale];
  const t = c.phone;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [phone, setPhone] = useState('');
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent'>('idle');

  const valid = isValidEgyptPhone(phone);
  const showError = touched && phone.length > 0 && !valid;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) {
      setTouched(true);
      return;
    }
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('sent');
      window.setTimeout(() => flow.go('otp'), 700);
    }, 1200);
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <form onSubmit={handleSubmit} className="flex flex-1 flex-col px-5 pb-6 pt-5" noValidate>
        <div className="mb-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light">
            <PhoneIcon className="h-6 w-6 text-primary" aria-hidden />
          </div>
          <h2 className="text-2xl font-bold text-text">{t.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{t.subtitle}</p>
        </div>

        <div className="rounded-2xl bg-surface p-4 shadow-card">
          <div className="flex items-start gap-3" dir="ltr">
            <div className="w-[104px] shrink-0" dir={dir}>
              <RequiredLabel htmlFor="country-code" requiredText={c.required}>
                {t.countryLabel}
              </RequiredLabel>
              <Input
                id="country-code"
                dir="ltr"
                value="+20"
                readOnly
                aria-label={t.countryLabel}
                leadingIcon={<span aria-hidden className="text-base">🇪🇬</span>}
                className="font-bold" />
              
            </div>
            <div className="min-w-0 flex-1" dir={dir}>
              <RequiredLabel htmlFor="phone-number" required requiredText={c.required}>
                {t.phoneLabel}
              </RequiredLabel>
              <Input
                id="phone-number"
                dir="ltr"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={11}
                placeholder="01XXXXXXXXX"
                value={phone}
                required
                aria-required
                onChange={(e) => {
                  setPhone(toLatinDigits(e.target.value).replace(/\D/g, '').slice(0, 11));
                  if (status === 'sent') setStatus('idle');
                }}
                onBlur={() => setTouched(true)}
                className="font-semibold tracking-wider" />
              
            </div>
          </div>
          <p className={`mt-2 text-xs ${showError ? 'text-error' : 'text-text-secondary'}`} role={showError ? 'alert' : undefined}>
            {showError ? t.phoneError : t.phoneHelper}
          </p>
        </div>

        {status === 'sent' &&
        <div role="status" className="mt-4 flex items-center gap-2 rounded-xl bg-success-light px-3 py-2.5 text-sm font-semibold text-success">
            <CheckCircle2Icon className="h-4 w-4 shrink-0" aria-hidden />
            {t.sent}
          </div>
        }

        <div className="mt-auto flex flex-col gap-3">
          <p className="text-center text-xs leading-relaxed text-text-secondary">{t.terms}</p>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={!valid}
            loading={status === 'loading'}
            loadingText={t.sending}>
            
            {t.continue}
          </Button>
        </div>
      </form>
    </>);

}