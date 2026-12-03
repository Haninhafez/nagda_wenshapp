import React, { useState } from 'react';
import { CommissionStatementView } from '../earnings/CommissionStatementView';
import { SettleCommissionView } from '../earnings/SettleCommissionView';
import type { ScreenProps } from '../../types/locale';

export function CommissionStatementScreen(props: ScreenProps) {
  const [settling, setSettling] = useState(false);
  return settling ?
  <SettleCommissionView {...props} onBack={() => setSettling(false)} /> :

  <CommissionStatementView {...props} onPay={() => setSettling(true)} />;

}