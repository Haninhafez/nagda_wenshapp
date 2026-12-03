import React from 'react';
import { RequestDetailsView } from '../driver/RequestDetailsView';
import type { ScreenProps } from '../../types/locale';

export function CounterOfferScreen(props: ScreenProps) {
  return <RequestDetailsView {...props} defaultCounterOpen />;
}