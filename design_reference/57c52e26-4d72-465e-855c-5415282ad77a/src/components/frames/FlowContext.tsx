import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

/** Every frame on the canvas, keyed by a short id. Values are the exact frame names. */
export const FRAMES = {
  splash: 'Splash — 390x844',
  phone: 'Phone — 390x844',
  otp: 'OTP — 390x844',
  registration: 'Driver Registration — 390x844',
  pending: 'Pending — 390x844',
  success: 'Success — 390x844',
  rejected: 'Rejected — 390x844',
  homeOffline: 'Home Offline — 390x844',
  homeOnline: 'Home Online — 390x844',
  requestDetails: 'Request Details — 390x844',
  counterOffer: 'Counter Offer — 390x844',
  scheduledTab: 'Scheduled Tab — 390x844',
  scheduledDetails: 'Scheduled Details — 390x844',
  scheduledCounter: 'Scheduled Counter Offer — 390x844',
  waiting: 'Waiting For Client — 390x844',
  onTheWay: 'On The Way — 390x844',
  arrivedCode: 'Arrived Code — 390x844',
  inspection: 'Inspection Photos — 390x844',
  supplies: 'Supplies Request — 390x844',
  inTransit: 'In Transit — 390x844',
  invoice: 'Invoice — 390x844',
  rateClient: 'Rate Client — 390x844',
  cancelTrip: 'Cancel Trip — 390x844',
  chat: 'Chat — 390x844',
  notifications: 'Notifications — 390x844',
  tripHistory: 'Trip History — 390x844',
  earnings: 'Earnings — 390x844',
  earningsTripDetail: 'Earnings Trip Detail — 390x844',
  commissionStatement: 'Commission Statement — 390x844',
  settleCommission: 'Settle Commission — 390x844',
  settings: 'Settings — 390x844',
  myAccount: 'My Account — 390x844',
  documents: 'Documents — 390x844',
  coverage: 'Coverage Range — 390x844',
  about: 'About Us — 390x844',
  terms: 'Terms and Conditions — 390x844',
  privacy: 'Privacy Policy — 390x844',
  faq: 'FAQs — 390x844',
  permissions: 'Permissions — 390x844',
  reportProblem: 'Report Problem — 390x844',
  errorStates: 'Error States — 390x844',
  emptyStates: 'Empty States — 390x844'
} as const;

export type FrameId = keyof typeof FRAMES;

/** Where each screen's back arrow leads (the previous screen in the flow). */
const BACK: Partial<Record<FrameId, FrameId>> = {
  phone: 'splash',
  otp: 'phone',
  registration: 'otp',
  pending: 'registration',
  success: 'pending',
  rejected: 'pending',
  requestDetails: 'homeOnline',
  counterOffer: 'requestDetails',
  scheduledDetails: 'scheduledTab',
  scheduledCounter: 'scheduledDetails',
  waiting: 'counterOffer',
  onTheWay: 'waiting',
  arrivedCode: 'onTheWay',
  inspection: 'arrivedCode',
  inTransit: 'inspection',
  supplies: 'inTransit',
  invoice: 'inTransit',
  rateClient: 'invoice',
  cancelTrip: 'onTheWay',
  chat: 'onTheWay',
  notifications: 'homeOnline',
  tripHistory: 'earnings',
  earningsTripDetail: 'earnings',
  commissionStatement: 'earnings',
  settleCommission: 'commissionStatement',
  myAccount: 'settings',
  documents: 'settings',
  coverage: 'settings',
  about: 'settings',
  terms: 'settings',
  privacy: 'settings',
  faq: 'settings',
  permissions: 'settings',
  reportProblem: 'settings',
  errorStates: 'homeOffline',
  emptyStates: 'homeOffline'
};

const ID_BY_NAME = Object.fromEntries(Object.entries(FRAMES).map(([id, name]) => [name, id])) as Record<string, FrameId>;

interface FlowContextValue {
  go: (id: FrameId) => void;
  active: FrameId | null;
}

const FlowContext = createContext<FlowContextValue>({ go: () => undefined, active: null });
const FrameNameContext = createContext<string | null>(null);

export function FlowProvider({ children }: {children: React.ReactNode;}) {
  const [active, setActive] = useState<FrameId | null>(null);
  const timer = useRef<number>();

  const go = useCallback((id: FrameId) => {
    const el = document.querySelector(`[data-frame-name="${FRAMES[id]}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    setActive(id);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(null), 1800);
  }, []);

  const value = useMemo(() => ({ go, active }), [go, active]);
  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>;
}

/** Wraps a single frame so screens inside it know which frame they belong to. */
export function FrameNameProvider({ name, children }: {name: string;children: React.ReactNode;}) {
  return <FrameNameContext.Provider value={name}>{children}</FrameNameContext.Provider>;
}

/** Navigation between canvas frames: go(id) jumps to a frame, back() returns to the previous screen. */
export function useFlow() {
  const { go, active } = useContext(FlowContext);
  const name = useContext(FrameNameContext);
  const current = name ? ID_BY_NAME[name] : undefined;

  const back = useCallback(() => {
    const target = current ? BACK[current] : undefined;
    if (target) go(target);
  }, [current, go]);

  return { go, back, current, isActive: current !== undefined && active === current };
}