import React, { useState } from 'react';
import { ThemeProvider } from '../ds/ThemeProvider';
import { FrameNameProvider, useFlow } from './FlowContext';
import type { Locale } from '../../types/locale';

interface DeviceFrameProps {
  name: string;
  children: (locale: Locale, setLocale: (l: Locale) => void) => React.ReactNode;
}

export function DeviceFrame({ name, children }: DeviceFrameProps) {
  return (
    <FrameNameProvider name={name}>
      <DeviceFrameInner name={name}>{children}</DeviceFrameInner>
    </FrameNameProvider>);

}

function DeviceFrameInner({ name, children }: DeviceFrameProps) {
  const [locale, setLocale] = useState<Locale>('ar');
  const { isActive } = useFlow();

  return (
    <figure className="flex flex-col gap-3" aria-label={name} data-frame-name={name}>
      <figcaption dir="ltr" className={`text-sm font-bold transition-colors ${isActive ? 'text-accent' : 'text-text-secondary'}`}>
        {name}
      </figcaption>
      <ThemeProvider
        defaultTheme="light"
        className={`w-device h-device shrink-0 overflow-hidden rounded-[28px] shadow-xl transition-shadow duration-300 ${
        isActive ? 'ring-4 ring-accent ring-offset-4 ring-offset-divider' : ''}`
        }>
        
        <div
          lang={locale}
          dir={locale === 'ar' ? 'rtl' : 'ltr'}
          className="relative flex h-full w-full flex-col bg-background font-body text-text">
          
          {children(locale, setLocale)}
        </div>
      </ThemeProvider>
    </figure>);

}