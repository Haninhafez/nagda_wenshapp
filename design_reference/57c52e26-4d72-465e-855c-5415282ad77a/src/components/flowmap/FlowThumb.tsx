import React from 'react';
import type { FlowNode } from '../../data/flowMap';
import type { Locale } from '../../types/locale';

interface FlowThumbProps {
  node: FlowNode;
  locale: Locale;
  openLabel: string;
  onOpen: () => void;
}

/** Small labeled mini-phone thumbnail for a screen on the flow map. */
export function FlowThumb({ node, locale, openLabel, onOpen }: FlowThumbProps) {
  const Icon = node.icon;
  const hero = node.kind === 'hero';

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={openLabel}
      className="group flex w-[76px] shrink-0 flex-col items-center gap-1.5 rounded-xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
      
      <span
        className={`relative flex h-[84px] w-[48px] flex-col overflow-hidden rounded-lg border shadow-card transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-accent ${
        hero ? 'border-primary bg-primary' : 'border-border bg-background'}`
        }
        aria-hidden>
        
        {!hero && <span className="h-2.5 w-full shrink-0 bg-primary" />}
        <ThumbBody kind={node.kind} />
        <span
          className={`absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${
          hero ? 'bg-surface text-primary' : 'bg-surface text-primary shadow-card'}`
          }>
          
          <Icon className="h-3.5 w-3.5" />
        </span>
      </span>
      <span className="text-center text-[11px] font-semibold leading-tight text-text group-hover:text-primary">{node.label[locale]}</span>
    </button>);

}

function ThumbBody({ kind }: {kind: FlowNode['kind'];}) {
  switch (kind) {
    case 'hero':
      return <span className="mx-auto mt-auto mb-2 h-1 w-5 rounded-full bg-surface opacity-60" />;
    case 'map':
      return (
        <>
          <span className="flex-1 bg-primary-light" />
          <span className="flex h-6 shrink-0 flex-col gap-0.5 rounded-t-md bg-surface px-1.5 pt-1.5">
            <span className="h-0.5 w-6 rounded-full bg-border" />
            <span className="mt-auto mb-1 h-1.5 w-full rounded-sm bg-accent" />
          </span>
        </>);

    case 'list':
      return (
        <span className="flex flex-1 flex-col gap-1 p-1">
          {[0, 1, 2, 3].map((i) =>
          <span key={i} className="h-2.5 w-full rounded-sm border border-border bg-surface" />
          )}
        </span>);

    case 'status':
      return (
        <span className="flex flex-1 flex-col items-center gap-1 p-1.5">
          <span className="mt-1 h-7 w-7 rounded-full bg-success-light" />
          <span className="mt-auto h-1.5 w-full rounded-sm bg-accent" />
        </span>);

    case 'form':
    default:
      return (
        <span className="flex flex-1 flex-col gap-1 p-1.5">
          <span className="h-0.5 w-5 rounded-full bg-border" />
          <span className="h-2.5 w-full rounded-sm border border-border bg-surface" />
          <span className="h-2.5 w-full rounded-sm border border-border bg-surface" />
          <span className="mt-auto h-1.5 w-full rounded-sm bg-accent" />
        </span>);

  }
}