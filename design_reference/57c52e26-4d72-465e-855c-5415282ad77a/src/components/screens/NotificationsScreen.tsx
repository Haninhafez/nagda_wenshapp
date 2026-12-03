import React, { useState } from 'react';
import { BellOffIcon, CalendarClockIcon, CheckCheckIcon, CircleCheckIcon, IdCardIcon, ZapIcon } from 'lucide-react';
import { EmptyState } from '../EmptyState';
import { TopAppBar } from '../TopAppBar';
import { FrameToolbar } from '../frames/FrameToolbar';
import { useFlow } from '../frames/FlowContext';
import { PreviewStateBar } from '../frames/PreviewStateBar';
import { driverNotifications, type NotificationKind } from '../../data/notifications';
import { driverSupportCopy } from '../../data/driverSupportCopy';
import type { ScreenProps } from '../../types/locale';

const KIND_STYLE: Record<NotificationKind, {icon: React.ReactNode;tone: string;}> = {
  newRequest: { icon: <ZapIcon />, tone: 'bg-accent-light text-accent' },
  offerAccepted: { icon: <CircleCheckIcon />, tone: 'bg-success-light text-success' },
  scheduledReminder: { icon: <CalendarClockIcon />, tone: 'bg-primary-light text-primary' },
  licenseAlert: { icon: <IdCardIcon />, tone: 'bg-warning-light text-warning' }
};

export function NotificationsScreen({ locale, onLocaleChange }: ScreenProps) {
  const t = driverSupportCopy[locale].notifications;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const flow = useFlow();
  const [view, setView] = useState<'list' | 'empty'>('list');
  const [readIds, setReadIds] = useState<string[]>([]);

  const items = view === 'empty' ? [] : driverNotifications;
  const isUnread = (id: string, unread: boolean) => unread && !readIds.includes(id);
  const unreadCount = items.filter((n) => isUnread(n.id, n.unread)).length;
  const groups = [
  { key: 'today' as const, label: t.today },
  { key: 'earlier' as const, label: t.earlier }];


  return (
    <>
      <TopAppBar
        title={t.appBar}
        navigation="back"
        onNavigationClick={flow.back}
        dir={dir}
        action={
        unreadCount > 0 ?
        { icon: <CheckCheckIcon />, label: t.markAll, badge: unreadCount, onClick: () => setReadIds(driverNotifications.map((n) => n.id)) } :
        undefined
        } />
      
      <FrameToolbar locale={locale} onLocaleChange={onLocaleChange} />
      <PreviewStateBar
        label={driverSupportCopy[locale].previewState}
        value={view}
        onChange={setView}
        options={[
        { value: 'list', label: t.states.list },
        { value: 'empty', label: t.states.empty }]
        } />
      

      <main className="flex flex-1 flex-col overflow-y-auto px-5 pb-6 pt-5">
        {items.length === 0 ?
        <div className="flex flex-1 items-center justify-center">
            <EmptyState variant="no-history" icon={BellOffIcon} title={t.emptyTitle} description={t.emptyBody} dir={dir} />
          </div> :

        groups.map((g) => {
          const list = items.filter((n) => n.group === g.key);
          if (list.length === 0) return null;
          return (
            <section key={g.key} aria-labelledby={`notif-${g.key}`} className="mb-5">
                <h2 id={`notif-${g.key}`} className="mb-2 px-1 text-sm font-bold text-text-secondary">{g.label}</h2>
                <ul className="overflow-hidden rounded-2xl bg-surface shadow-card">
                  {list.map((n, i) => {
                  const unread = isUnread(n.id, n.unread);
                  const k = KIND_STYLE[n.kind];
                  return (
                    <li key={n.id} className={i > 0 ? 'border-t border-border' : ''}>
                        <button
                        type="button"
                        onClick={() => setReadIds((p) => p.includes(n.id) ? p : [...p, n.id])}
                        className={`flex w-full items-start gap-3 p-4 text-start transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${
                        unread ? 'bg-background' : ''}`
                        }>
                        
                          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl [&>svg]:h-5 [&>svg]:w-5 ${k.tone}`} aria-hidden>
                            {k.icon}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className={`text-sm text-text ${unread ? 'font-extrabold' : 'font-semibold'}`}>{n.title[locale]}</span>
                              <span className="shrink-0 text-[11px] text-text-secondary">{n.time[locale]}</span>
                            </span>
                            <span className="mt-0.5 block text-sm leading-relaxed text-text-secondary">{n.body[locale]}</span>
                          </span>
                          {unread &&
                        <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-accent">
                              <span className="sr-only">{t.unread}</span>
                            </span>
                        }
                        </button>
                      </li>);

                })}
                </ul>
              </section>);

        })
        }
      </main>
    </>);

}