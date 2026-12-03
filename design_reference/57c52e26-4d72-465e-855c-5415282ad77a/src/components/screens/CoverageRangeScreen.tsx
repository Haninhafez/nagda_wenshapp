import React from 'react';
import { CoverageRangeView } from '../settings/CoverageRangeView';
import type { ScreenProps } from '../../types/locale';

export function CoverageRangeScreen(props: ScreenProps) {
  return <CoverageRangeView {...props} />;
}