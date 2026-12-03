import React from 'react';

interface PreviewStateBarProps<T extends string> {
  label: string;
  value: T;
  options: {value: T;label: string;}[];
  onChange: (value: T) => void;
}

/** Prototype-only strip for switching a frame between its designed states. */
export function PreviewStateBar<T extends string>({ label, value, options, onChange }: PreviewStateBarProps<T>) {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4">
      <span className="text-xs font-semibold text-text-secondary">{label}</span>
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
              className={`h-7 rounded-full px-3 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              active ? 'bg-primary text-on-primary' : 'text-text-secondary hover:text-text'}`
              }>
              
              {o.label}
            </button>);

        })}
      </div>
    </div>);

}