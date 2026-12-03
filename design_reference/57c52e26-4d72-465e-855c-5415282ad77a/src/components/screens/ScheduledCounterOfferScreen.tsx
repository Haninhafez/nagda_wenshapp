import React from 'react';
import { ScheduledDetailsView } from '../driver/ScheduledDetailsView';
import type { ScreenProps } from '../../types/locale';

export function ScheduledCounterOfferScreen(props: ScreenProps) {
  return <ScheduledDetailsView {...props} defaultCounterOpen />;
}