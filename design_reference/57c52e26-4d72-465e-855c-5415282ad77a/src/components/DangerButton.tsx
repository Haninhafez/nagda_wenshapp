import React from 'react';
import { Button } from './Button';

type DangerButtonProps = Omit<React.ComponentProps<typeof Button>, 'variant'>;

/** Destructive action: the design-system Button recolored with the --error token. */
export function DangerButton({ className = '', ...rest }: DangerButtonProps) {
  return (
    <Button
      variant="primary"
      className={`bg-error text-on-accent hover:bg-error hover:opacity-90 active:bg-error active:opacity-80 ${className}`}
      {...rest} />);


}