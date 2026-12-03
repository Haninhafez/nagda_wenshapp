import React from 'react';

interface RequiredLabelProps {
  htmlFor?: string;
  id?: string;
  children: React.ReactNode;
  required?: boolean;
  requiredText: string;
  aside?: React.ReactNode;
}

export function RequiredLabel({ htmlFor, id, children, required = false, requiredText, aside }: RequiredLabelProps) {
  return (
    <div className="mb-1.5 flex items-center justify-between gap-2">
      <label htmlFor={htmlFor} id={id} className="text-sm font-semibold text-text">
        {children}
        {required &&
        <>
            <span aria-hidden className="ms-1 font-bold text-error">*</span>
            <span className="sr-only"> ({requiredText})</span>
          </>
        }
      </label>
      {aside && <span className="text-xs text-text-secondary">{aside}</span>}
    </div>);

}