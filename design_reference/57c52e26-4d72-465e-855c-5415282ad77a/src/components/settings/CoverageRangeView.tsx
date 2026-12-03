import React, { useState } from 'react';
import { RulerIcon } from 'lucide-react';
import { Button } from '../Button';
import { Input } from '../Input';
import { Toast } from '../Toast';
import { TopAppBar } from '../TopAppBar';
import { RequiredLabel } from '../RequiredLabel';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { MapPlaceholder } from '../map/MapPlaceholder';
import { MapMarker } from '../map/MapMarker';
import { driverProfile } from '../../data/driverProfile';
import { settingsCopy } from '../../data/settingsCopy';
import { toLatinDigits } from '../../utils/validation';
import type { ScreenProps } from '../../types/locale';

const MIN = driverProfile.coverageMin;
const MAX = driverProfile.coverageMax;

interface CoverageRangeViewProps extends ScreenProps {
  onBack?: () => void;
}

export function CoverageRangeView({ locale, onLocaleChange, onBack }: CoverageRangeViewProps) {
  const t = settingsCopy[locale].coverage;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [saved, setSaved] = useState(driverProfile.coverageKm);
  const [raw, setRaw] = useState(String(driverProfile.coverageKm));
  const [saving, setSaving] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  const value = Number(raw);
  const valid = raw !== '' && value >= MIN && value <= MAX;
  const sliderValue = valid ? value : Math.min(Math.max(value || MIN, MIN), MAX);
  const circlePct = 24 + (sliderValue - MIN) / (MAX - MIN) * 66;

  const save = () => {
    if (!valid || value === saved) return;
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSaved(value);
      setToastOpen(true);
    }, 900);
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
          <Toast open={toastOpen} onClose={() => setToastOpen(false)} title={t.saved(saved)} variant="success" position="inline" dir={dir} />
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6 pt-5">
          <div className="relative h-52 overflow-hidden rounded-2xl shadow-card">
            <MapPlaceholder ariaLabel={t.previewLabel}>
              <div
                className="absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-accent-light opacity-80 transition-all duration-300"
                style={{ width: `${circlePct}%` }}
                aria-hidden />
              
              <MapMarker at={{ x: 50, y: 50 }} variant="driver" pulsing />
            </MapPlaceholder>
            <span className="absolute bottom-3 start-3 rounded-full bg-surface px-3 py-1 text-sm font-extrabold text-text shadow-card">
              <bdi dir="ltr">{sliderValue}</bdi> {t.unit}
            </span>
          </div>

          <section className="mt-4 rounded-2xl bg-surface p-4 shadow-card">
            <h2 className="mb-4 text-base font-bold text-text">{t.title}</h2>
            <RequiredLabel htmlFor="coverage-km" required requiredText={settingsCopy[locale].account.required}>{t.label}</RequiredLabel>
            <Input
              id="coverage-km"
              dir="ltr"
              size="lg"
              inputMode="numeric"
              value={raw}
              required
              aria-required
              leadingIcon={<RulerIcon />}
              trailingIcon={<span className="text-sm font-bold text-text-secondary">{t.unit}</span>}
              helperText={valid ? t.helper : undefined}
              error={valid ? undefined : t.error(MIN, MAX)}
              onChange={(e) => setRaw(toLatinDigits(e.target.value).replace(/\D/g, '').slice(0, 3))}
              className="text-lg font-bold" />
            

            <div className="mt-6" dir="ltr">
              <input
                type="range"
                min={MIN}
                max={MAX}
                step={10}
                value={sliderValue}
                aria-label={t.sliderLabel}
                aria-valuetext={`${sliderValue} ${t.unit}`}
                onChange={(e) => setRaw(e.target.value)}
                className="h-2 w-full cursor-pointer accent-accent" />
              
              <div className="mt-1 flex justify-between text-xs font-semibold text-text-secondary">
                <span>{MIN} {t.unit}</span>
                <span>{MAX} {t.unit}</span>
              </div>
            </div>
          </section>

          <p className="mt-4 text-xs leading-relaxed text-text-secondary">{t.note}</p>
        </div>

        <div className="shrink-0 border-t border-border bg-surface px-5 pb-6 pt-3 shadow-sheet">
          <Button type="submit" variant="primary" size="lg" fullWidth disabled={!valid || value === saved} loading={saving} loadingText={t.saving}>
            {t.save}
          </Button>
        </div>
      </form>
    </>);

}