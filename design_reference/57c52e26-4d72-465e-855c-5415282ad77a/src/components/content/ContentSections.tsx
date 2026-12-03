import React from 'react';
import type { ContentSection } from '../../data/contentPages';
import type { Locale } from '../../types/locale';

interface ContentSectionsProps {
  sections: ContentSection[];
  locale: Locale;
  numbered?: boolean;
}

/** Renders legal/policy sections as readable cards. */
export function ContentSections({ sections, locale, numbered = false }: ContentSectionsProps) {
  return (
    <ol className="flex flex-col gap-3">
      {sections.map((s, i) =>
      <li key={s.title.en} className="rounded-2xl bg-surface p-4 shadow-card">
          <h2 className="flex items-start gap-3 text-base font-bold text-text">
            {numbered ?
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary" aria-hidden>
                {i + 1}
              </span> :

          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden />
          }
            <span className="pt-0.5">
              {numbered && <span className="sr-only">{i + 1}. </span>}
              {s.title[locale]}
            </span>
          </h2>
          <div className={`mt-2 flex flex-col gap-2 ${numbered ? 'ps-10' : 'ps-5'}`}>
            {s.body.map((p) =>
          <p key={p.en} className="text-sm leading-7 text-text-secondary">{p[locale]}</p>
          )}
          </div>
        </li>
      )}
    </ol>);

}