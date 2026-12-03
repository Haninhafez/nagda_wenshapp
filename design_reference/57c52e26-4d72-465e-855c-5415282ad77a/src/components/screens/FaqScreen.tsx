import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon, HeadphonesIcon, SearchIcon, XIcon } from 'lucide-react';
import { Button } from '../Button';
import { EmptyState } from '../EmptyState';
import { Input } from '../Input';
import { Toast } from '../Toast';
import { ContentPage } from '../content/ContentPage';
import { contentCopy, faqItems } from '../../data/contentPages';
import type { ScreenProps } from '../../types/locale';

export function FaqScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = contentCopy[locale].faq;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);
  const [toastOpen, setToastOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqItems;
    return faqItems.filter((f) => f.q[locale].toLowerCase().includes(q) || f.a[locale].toLowerCase().includes(q));
  }, [query, locale]);

  return (
    <ContentPage
      title={t.title}
      locale={locale}
      onLocaleChange={onLocaleChange}
      header={
      <Input
        type="search"
        dir={dir}
        value={query}
        placeholder={t.search}
        aria-label={t.search}
        leadingIcon={<SearchIcon />}
        trailingIcon={
        query ?
        <button type="button" onClick={() => setQuery('')} aria-label={t.clear} className="rounded-full p-1 text-text-secondary hover:text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <XIcon className="h-4 w-4" />
              </button> :
        undefined
        }
        onChange={(e) => setQuery(e.target.value)} />

      }
      overlay={<Toast open={toastOpen} onClose={() => setToastOpen(false)} title={t.contactToast} variant="success" position="inline" dir={dir} />}
      footer={
      <div className="flex flex-col gap-2">
          <p className="text-center text-xs font-semibold text-text-secondary">{t.stillNeedHelp}</p>
          <Button variant="primary" size="lg" fullWidth startIcon={<HeadphonesIcon />} mirrorIconsInRtl={false} onClick={() => setToastOpen(true)}>
            {t.contact}
          </Button>
        </div>
      }>
      
      {query && <p className="mb-3 text-xs font-semibold text-text-secondary" aria-live="polite">{t.results(results.length)}</p>}

      {results.length === 0 ?
      <EmptyState variant="no-results" title={t.emptyTitle} description={t.emptyBody} dir={dir} className="mt-8" /> :

      <ul className="flex flex-col gap-2">
          {results.map((f) => {
          const open = openId === f.id;
          return (
            <li key={f.id} className="overflow-hidden rounded-2xl bg-surface shadow-card">
                <h2>
                  <button
                  type="button"
                  id={`faq-q-${f.id}`}
                  aria-expanded={open}
                  aria-controls={`faq-a-${f.id}`}
                  onClick={() => setOpenId(open ? null : f.id)}
                  className="flex w-full items-center gap-3 p-4 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
                  
                    <span className={`flex-1 text-sm font-bold ${open ? 'text-primary' : 'text-text'}`}>{f.q[locale]}</span>
                    <ChevronDownIcon className={`h-5 w-5 shrink-0 text-text-secondary transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                </h2>
                <AnimatePresence initial={false}>
                  {open &&
                <motion.div
                  id={`faq-a-${f.id}`}
                  role="region"
                  aria-labelledby={`faq-q-${f.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}>
                  
                      <p className="border-t border-border px-4 pb-4 pt-3 text-sm leading-7 text-text-secondary">{f.a[locale]}</p>
                    </motion.div>
                }
                </AnimatePresence>
              </li>);

        })}
        </ul>
      }
    </ContentPage>);

}