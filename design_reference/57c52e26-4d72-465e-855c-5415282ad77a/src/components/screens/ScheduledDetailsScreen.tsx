import React from 'react';
import { ScheduledDetailsView } from '../driver/ScheduledDetailsView';
import type { ScreenProps } from '../../types/locale';

export function ScheduledDetailsScreen(props: ScreenProps) {
  return <ScheduledDetailsView {...props} />;
}