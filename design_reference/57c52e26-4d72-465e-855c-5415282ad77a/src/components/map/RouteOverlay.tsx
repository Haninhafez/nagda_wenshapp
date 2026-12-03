import React from 'react';
import type { MapPoint } from './MapPlaceholder';

export interface RouteLeg {
  points: MapPoint[];
  color: 'primary' | 'accent';
  label?: string;
  labelAt?: MapPoint;
}

const STROKE = { primary: 'stroke-primary', accent: 'stroke-accent' };
const CHIP = { primary: 'bg-primary text-on-primary', accent: 'bg-accent text-on-accent' };

/** Draws one or more route legs over a MapPlaceholder (same 0–100 coordinate space). */
export function RouteOverlay({ legs }: {legs: RouteLeg[];}) {
  return (
    <>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {legs.map((leg, i) => {
          const pts = leg.points.map((p) => `${p.x},${p.y}`).join(' ');
          return (
            <g key={i}>
              <polyline points={pts} fill="none" className="stroke-surface" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <polyline points={pts} fill="none" className={STROKE[leg.color]} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </g>);

        })}
      </svg>
      {legs.map((leg, i) =>
      leg.label && leg.labelAt ?
      <span
        key={`l-${i}`}
        className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full px-2.5 py-1 text-xs font-bold shadow-card ${CHIP[leg.color]}`}
        style={{ left: `${leg.labelAt.x}%`, top: `${leg.labelAt.y}%` }}>
        
            {leg.label}
          </span> :
      null
      )}
    </>);

}