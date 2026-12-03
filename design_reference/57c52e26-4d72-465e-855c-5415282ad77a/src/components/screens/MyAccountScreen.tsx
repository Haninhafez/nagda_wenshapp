import React from 'react';
import { MyAccountView } from '../settings/MyAccountView';
import type { ScreenProps } from '../../types/locale';

export function MyAccountScreen(props: ScreenProps) {
  return <MyAccountView {...props} />;
}