import React from 'react';
import { EarningsTripDetailView } from '../earnings/EarningsTripDetailView';
import type { ScreenProps } from '../../types/locale';

export function EarningsTripDetailScreen(props: ScreenProps) {
  return <EarningsTripDetailView {...props} />;
}