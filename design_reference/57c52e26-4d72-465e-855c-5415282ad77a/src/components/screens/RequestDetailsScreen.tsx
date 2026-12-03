import React from 'react';
import { RequestDetailsView } from '../driver/RequestDetailsView';
import type { ScreenProps } from '../../types/locale';

export function RequestDetailsScreen(props: ScreenProps) {
  return <RequestDetailsView {...props} />;
}