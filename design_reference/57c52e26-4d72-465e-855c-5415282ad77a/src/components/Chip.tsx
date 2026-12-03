import React from 'react';
import { twMerge } from 'tailwind-merge';

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Selected/active state — accent outline on the light accent tint. */
  selected?: boolean;
  icon?: React.ReactNode;
}

/** Shared pill chip for filters, quick tags and quick replies. */
export function Chip({ selected = false, icon, className, children, type = 'button', ...rest }: ChipProps) {
  return (
    <button
      type={type}
      className={twMerge(
        'inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50',
        selected ? 'border-accent bg-accent-light text-text' : 'border-border bg-surface text-text-secondary hover:text-text',
        className
      )}
      {...rest}>
      
      {icon && <span className="flex text-accent [&>svg]:h-3.5 [&>svg]:w-3.5" aria-hidden>{icon}</span>}
      {children}
    </button>);

}