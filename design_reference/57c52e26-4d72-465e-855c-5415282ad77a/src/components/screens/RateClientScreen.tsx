import React, { useState } from 'react';
import { CheckIcon, HeartHandshakeIcon, SkipForwardIcon } from 'lucide-react';
import { Button } from '../Button';
import { Chip } from '../Chip';
import { Rating } from '../Rating';
import { TextArea } from '../TextArea';
import { TopAppBar } from '../TopAppBar';
import { RequiredLabel } from '../RequiredLabel';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { ResultPanel } from '../trip/ResultPanel';
import { tripEndCopy, tripEndSample } from '../../data/tripEndCopy';
import type { ScreenProps } from '../../types/locale';

type Status = 'idle' | 'submitting' | 'submitted' | 'skipped';

export function RateClientScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = tripEndCopy[locale].rate;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [stars, setStars] = useState(0);
  const [tags, setTags] = useState<number[]>([]);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const toggleTag = (i: number) => setTags((p) => p.includes(i) ? p.filter((x) => x !== i) : [...p, i]);

  const submit = () => {
    if (stars === 0) return;
    setStatus('submitting');
    window.setTimeout(() => setStatus('submitted'), 1000);
  };

  const reset = () => {
    setStars(0);
    setTags([]);
    setComment('');
    setStatus('idle');
  };

  return (
    <>
      <TopAppBar title={t.appBar} navigation="back" onNavigationClick={flow.back} dir={dir} />
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <main className="flex min-h-0 flex-1 flex-col px-5 pb-6 pt-5">
        {status === 'submitted' || status === 'skipped' ?
        <ResultPanel
          icon={status === 'submitted' ? <HeartHandshakeIcon /> : <SkipForwardIcon />}
          tone={status === 'submitted' ? 'success' : 'neutral'}
          title={status === 'submitted' ? t.thanksTitle : t.skippedTitle}
          body={status === 'submitted' ? t.thanksBody : t.skippedBody}
          action={
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => {
              reset();
              flow.go('homeOnline');
            }}>
            
                {t.backHome}
              </Button>
          }>
          
            {status === 'submitted' && <Rating value={stars} readOnly size="md" label={t.ratingLabel} className="mt-4" />}
          </ResultPanel> :

        <form
          noValidate
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}>
          
            <div className="flex-1 overflow-y-auto">
              <section className="flex flex-col items-center rounded-2xl bg-surface p-5 text-center shadow-card">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-lg font-bold text-on-primary" aria-hidden>
                  {tripEndSample.clientInitials[locale]}
                </span>
                <p className="mt-2 text-base font-bold text-text">{tripEndSample.clientName[locale]}</p>
                <h2 className="mt-4 text-lg font-bold text-text">{t.title}</h2>
                <div className="mt-3">
                  <Rating value={stars} onChange={setStars} size="lg" label={t.ratingLabel} />
                </div>
                <p className="mt-2 h-5 text-sm font-semibold text-accent" aria-live="polite">{t.levels[stars]}</p>
              </section>

              <section className="mt-4 rounded-2xl bg-surface p-4 shadow-card">
                <h3 id="rate-tags" className="mb-3 text-sm font-semibold text-text">{t.tagsLabel}</h3>
                <div role="group" aria-labelledby="rate-tags" className="flex flex-wrap gap-2">
                  {t.tags.map((tag, i) => {
                  const on = tags.includes(i);
                  return (
                    <Chip key={tag} selected={on} aria-pressed={on} onClick={() => toggleTag(i)} icon={on ? <CheckIcon /> : undefined}>
                        {tag}
                      </Chip>);

                })}
                </div>

                <div className="mt-4">
                  <RequiredLabel htmlFor="rate-comment" requiredText="" aside={t.optional}>{t.comment}</RequiredLabel>
                  <TextArea
                  id="rate-comment"
                  rows={3}
                  maxLength={250}
                  value={comment}
                  placeholder={t.commentPlaceholder}
                  onChange={(e) => setComment(e.target.value)} />
                
                  <p dir="ltr" className="mt-1 text-end text-xs text-text-secondary">{comment.length}/250</p>
                </div>
              </section>
            </div>

            <div className="flex flex-col gap-1 pt-4">
              {stars === 0 && <p className="mb-1 text-center text-xs text-text-secondary">{t.chooseStars}</p>}
              <Button type="submit" variant="primary" size="lg" fullWidth disabled={stars === 0} loading={status === 'submitting'} loadingText={t.submitting}>
                {t.submit}
              </Button>
              <button
              type="button"
              onClick={() => setStatus('skipped')}
              className="mx-auto rounded-md px-3 py-1.5 text-sm font-bold text-primary underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              
                {t.skip}
              </button>
            </div>
          </form>
        }
      </main>
    </>);

}