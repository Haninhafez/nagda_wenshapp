import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCheckIcon, PhoneIcon, SendIcon } from 'lucide-react';
import { Badge } from '../Badge';
import { Chip } from '../Chip';
import { IconButton } from '../IconButton';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { chatClient, chatMessages, type ChatMessage } from '../../data/chatMessages';
import { driverSupportCopy } from '../../data/driverSupportCopy';
import type { ScreenProps } from '../../types/locale';

interface LiveMessage {
  id: string;
  from: 'driver' | 'client';
  text: string;
  time: string;
}

export function ChatScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = driverSupportCopy[locale].chat;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [extra, setExtra] = useState<LiveMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const messages: LiveMessage[] = [
  ...chatMessages.map((m: ChatMessage) => ({ id: m.id, from: m.from, text: m.text[locale], time: m.time })),
  ...extra];


  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [extra.length, typing]);

  const now = () => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const send = (text: string) => {
    const value = text.trim();
    if (!value) return;
    setExtra((p) => [...p, { id: `d-${Date.now()}`, from: 'driver', text: value, time: now() }]);
    setDraft('');
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setExtra((p) => [...p, { id: `c-${Date.now()}`, from: 'client', text: t.autoReply, time: now() }]);
    }, 1600);
  };

  return (
    <>
      <TopAppBar
        title={chatClient.name[locale]}
        subtitle={typing ? t.typing : t.online}
        navigation="back"
        navigationLabel={t.back}
        onNavigationClick={flow.back}
        dir={dir}
        action={{ icon: <PhoneIcon />, label: t.call, onClick: () => window.open(`tel:${chatClient.phone}`, '_self') }} />
      
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />

      <div ref={listRef} role="log" aria-label={t.messagesLabel} aria-live="polite" className="flex flex-1 flex-col gap-2 overflow-y-auto px-5 pb-6 pt-5">
        <div className="mb-2 flex justify-center">
          <Badge size="sm" variant="neutral">{t.today}</Badge>
        </div>
        {messages.map((m) => {
          const mine = m.from === 'driver';
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className={`flex max-w-[78%] flex-col ${mine ? 'self-end items-end' : 'self-start items-start'}`}>
              
              <div
                className={`px-3.5 py-2.5 text-sm leading-relaxed ${
                mine ?
                'rounded-2xl rounded-ee-md bg-primary text-on-primary' :
                'rounded-2xl rounded-es-md bg-surface text-text shadow-card'}`
                }>
                
                {m.text}
              </div>
              <span className="mt-1 flex items-center gap-1 text-[11px] text-text-secondary">
                <bdi dir="ltr">{m.time}</bdi>
                {mine && <CheckCheckIcon className="h-3.5 w-3.5 text-primary" aria-label={t.read} />}
              </span>
            </motion.div>);

        })}
        {typing &&
        <div className="flex gap-1 self-start rounded-2xl rounded-es-md bg-surface px-4 py-3 shadow-card" aria-label={t.typing}>
            {[0, 1, 2].map((i) =>
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-text-secondary"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }} />

          )}
          </div>
        }
      </div>

      <div className="shrink-0 border-t border-border bg-surface pb-6 pt-3 shadow-sheet">
        <div role="group" aria-label={t.quickLabel} className="flex gap-2 overflow-x-auto px-5 pb-3">
          {t.quick.map((q) =>
          <Chip key={q} onClick={() => send(q)}>
              {q}
            </Chip>
          )}
        </div>
        <form
          className="flex items-center gap-2 px-5"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}>
          
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            dir="auto"
            className="h-12 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-sm text-text placeholder:text-text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-light" />
          
          <IconButton
            type="submit"
            variant="accent"
            size="md"
            aria-label={t.send}
            disabled={!draft.trim()}
            icon={<SendIcon className={dir === 'rtl' ? '-scale-x-100' : ''} />} />
          
        </form>
      </div>
    </>);

}