import React from 'react';
import { twMerge } from 'tailwind-merge';

type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Multi-line field styled to match the design-system Input. */
export function TextArea({ className, ...rest }: TextAreaProps) {
  return (
    <textarea
      className={twMerge(
        'w-full resize-none rounded-xl border border-border bg-surface px-3 py-2.5 text-sm leading-relaxed text-text placeholder:text-text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-light',
        className
      )}
      {...rest} />);


}