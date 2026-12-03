import React from 'react';

export interface MapPoint {
  x: number;
  y: number;
}

interface MapPlaceholderProps {
  /** Route polyline in 0–100 map coordinates (driver → client) */
  route?: MapPoint[];
  routeLabel?: string;
  routeLabelAt?: MapPoint;
  ariaLabel: string;
  children?: React.ReactNode;
  className?: string;
}

const ROADS: string[] = [
'0,18 100,18',
'0,36 100,36',
'0,62 100,62',
'0,84 100,84',
'22,0 22,100',
'50,0 50,100',
'76,0 76,100',
'58,0 100,26',
'0,72 30,100'];


const GRID = Array.from({ length: 19 }, (_, i) => (i + 1) * 5);

export function MapPlaceholder({ route, routeLabel, routeLabelAt, ariaLabel, children, className = '' }: MapPlaceholderProps) {
  const routePoints = route?.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div dir="ltr" role="img" aria-label={ariaLabel} className={`absolute inset-0 overflow-hidden bg-background ${className}`}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {GRID.map((v) =>
        <g key={v} className="stroke-border">
            <line x1={v} y1={0} x2={v} y2={100} strokeWidth={1} vectorEffect="non-scaling-stroke" />
            <line x1={0} y1={v} x2={100} y2={v} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          </g>
        )}

        <rect x={54} y={40} width={18} height={18} rx={2} className="fill-success-light" />
        <rect x={26} y={66} width={20} height={14} rx={2} className="fill-primary-light" />
        <rect x={80} y={66} width={20} height={14} rx={2} className="fill-surface" />
        <rect x={2} y={22} width={16} height={10} rx={2} className="fill-surface" />

        {ROADS.map((pts) =>
        <polyline key={`o-${pts}`} points={pts} fill="none" className="stroke-divider" strokeWidth={14} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        )}
        {ROADS.map((pts) =>
        <polyline key={`r-${pts}`} points={pts} fill="none" className="stroke-surface" strokeWidth={10} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        )}

        {routePoints &&
        <>
            <polyline points={routePoints} fill="none" className="stroke-surface" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <polyline points={routePoints} fill="none" className="stroke-primary" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </>
        }
      </svg>

      {routeLabel && routeLabelAt &&
      <span
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-on-primary shadow-card"
        style={{ left: `${routeLabelAt.x}%`, top: `${routeLabelAt.y}%` }}>
        
          {routeLabel}
        </span>
      }

      {children}
    </div>);

}