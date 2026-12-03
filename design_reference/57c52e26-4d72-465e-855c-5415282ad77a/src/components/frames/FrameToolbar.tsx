import React from 'react';
import { MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from '../ds/ThemeProvider';
import { copy } from '../../data/copy';
import type { Locale } from '../../types/locale';

interface FrameToolbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function FrameToolbar({ locale, onLocaleChange }: FrameToolbarProps) {
  const { theme, setTheme } = useTheme();
  const t = copy[locale].toolbar;

  return (
    <div className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-surface px-4">
      <Segmented
        label={t.language}
        value={locale}
        onChange={(v) => onLocaleChange(v as Locale)}
        options={[
        { value: 'ar', label: 'ع' },
        { value: 'en', label: 'EN' }]
        } />
      
      <Segmented
        label={t.theme}
        value={theme}
        onChange={(v) => setTheme(v as 'light' | 'dark')}
        options={[
        { value: 'light', label: t.light, icon: <SunIcon className="h-3.5 w-3.5" aria-hidden /> },
        { value: 'dark', label: t.dark, icon: <MoonIcon className="h-3.5 w-3.5" aria-hidden /> }]
        } />
      
    </div>);

}

interface SegmentedOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface SegmentedProps {
  label: string;
  value: string;
  options: SegmentedOption[];
  onChange: (value: string) => void;
}

function Segmented({ label, value, options, onChange }: SegmentedProps) {
  return (
    <div role="radiogroup" aria-label={label} className="flex items-center gap-0.5 rounded-full bg-background p-0.5">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`flex h-8 min-w-[40px] items-center justify-center gap-1 rounded-full px-3 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            active ? 'bg-primary text-on-primary' : 'text-text-secondary hover:text-text'}`
            }>
            
            {o.icon}
            {o.label}
          </button>);

      })}
    </div>);

}