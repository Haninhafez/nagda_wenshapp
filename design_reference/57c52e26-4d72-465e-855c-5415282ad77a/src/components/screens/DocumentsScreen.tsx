import React from 'react';
import { DocumentsView } from '../settings/DocumentsView';
import type { ScreenProps } from '../../types/locale';

export function DocumentsScreen(props: ScreenProps) {
  return <DocumentsView {...props} />;
}