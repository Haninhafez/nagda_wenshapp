import React from 'react';
import { MapPinMarker } from '../MapPinMarker';
import type { MapPoint } from './MapPlaceholder';

interface MapMarkerProps {
  at: MapPoint;
  variant: 'pickup' | 'destination' | 'driver';
  label?: string;
  pulsing?: boolean;
  selected?: boolean;
  heading?: number;
  size?: 'sm' | 'md' | 'lg';
}

/** Positions a MapPinMarker at a 0–100 map coordinate. */
export function MapMarker({ at, variant, ...rest }: MapMarkerProps) {
  return (
    <div className="absolute z-10" style={{ left: `${at.x}%`, top: `${at.y}%` }}>
      <div className={variant === 'driver' ? '-translate-x-1/2 -translate-y-1/2' : '-translate-x-1/2 -translate-y-full'}>
        <MapPinMarker variant={variant} {...rest} />
      </div>
    </div>);

}