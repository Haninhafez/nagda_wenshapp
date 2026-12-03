const fmt = (n: number) => n.toLocaleString('en-US');

export const earningsCopy = {
  ar: {
    money: (n: number) => `${fmt(n)} جنيه`,
    km: (n: number) => `${n} كم`,
    earnings: {
      appBar: 'الأرباح',
      periodsLabel: 'الفترة',
      periods: { today: 'اليوم', week: 'الأسبوع', month: 'الشهر' },
      totalLabel: 'إجمالي الأرباح',
      chartLabel: (p: string) => `رسم بياني لأرباح ${p}`,
      highest: 'الأعلى',
      regular: 'باقي الفترات',
      trips: 'عدد الرحلات',
      net: 'الصافي',
      commission: 'عمولة المنصة',
      recent: 'آخر الرحلات',
      statement: 'كشف العمولة'
    },
    detail: {
      appBar: 'تفاصيل الرحلة',
      trip: 'رقم الرحلة',
      route: 'المسار',
      from: 'من',
      to: 'إلى',
      breakdown: 'تفاصيل المبلغ',
      fare: 'السعر المتفق عليه',
      supplies: 'المستلزمات',
      total: 'إجمالي الرحلة',
      commission: (pct: number) => `عمولة المنصة (${pct}%)`,
      net: 'صافي ربحك',
      payment: 'طريقة الدفع',
      cash: 'كاش',
      cashNote: 'العمولة مستحقة للمنصة لأن الدفع كان كاش.'
    },
    statement: {
      appBar: 'كشف العمولة',
      dueLabel: 'المستحق للمنصة',
      dueNote: 'عن رحلات الكاش',
      dueBy: 'يُرجى السداد قبل 25 أكتوبر',
      tripsTitle: 'رحلات الكاش',
      commission: 'العمولة',
      tripTotal: 'إجمالي الرحلة',
      pay: 'سداد العمولة'
    },
    settle: {
      appBar: 'سداد العمولة',
      amount: 'المبلغ المطلوب',
      methodLabel: 'طريقة الدفع',
      receipt: 'إيصال الدفع',
      receiptHint: 'صورة واضحة للإيصال أو لقطة شاشة للتحويل',
      required: 'مطلوب',
      send: 'إرسال الإيصال',
      sending: 'جارٍ الإرسال',
      remaining: 'اختر طريقة الدفع وارفع الإيصال',
      toastTitle: 'تم إرسال الإيصال',
      toastBody: 'سنراجع الإيصال خلال 24 ساعة.',
      submittedTitle: 'تم استلام إيصالك',
      submittedBody: 'سنراجع الدفع ونحدّث رصيد العمولة فور التأكيد.',
      pending: 'قيد المراجعة',
      reference: 'رقم المرجع'
    },
    upload: { browse: 'اضغط للاختيار', uploading: 'جارٍ الرفع', uploaded: 'تم الرفع', remove: 'إزالة' }
  },
  en: {
    money: (n: number) => `${fmt(n)} EGP`,
    km: (n: number) => `${n} km`,
    earnings: {
      appBar: 'Earnings',
      periodsLabel: 'Period',
      periods: { today: 'Today', week: 'Week', month: 'Month' },
      totalLabel: 'Total earnings',
      chartLabel: (p: string) => `Earnings chart for ${p}`,
      highest: 'Highest',
      regular: 'Other periods',
      trips: 'Trips',
      net: 'Net',
      commission: 'Platform fee',
      recent: 'Recent trips',
      statement: 'Commission statement'
    },
    detail: {
      appBar: 'Trip details',
      trip: 'Trip ID',
      route: 'Route',
      from: 'From',
      to: 'To',
      breakdown: 'Breakdown',
      fare: 'Agreed fare',
      supplies: 'Supplies',
      total: 'Trip total',
      commission: (pct: number) => `Platform fee (${pct}%)`,
      net: 'Your net',
      payment: 'Payment method',
      cash: 'Cash',
      cashNote: 'The platform fee is owed because this trip was paid in cash.'
    },
    statement: {
      appBar: 'Commission statement',
      dueLabel: 'Owed to platform',
      dueNote: 'From cash trips',
      dueBy: 'Please settle before Oct 25',
      tripsTitle: 'Cash trips',
      commission: 'Fee',
      tripTotal: 'Trip total',
      pay: 'Settle commission'
    },
    settle: {
      appBar: 'Settle commission',
      amount: 'Amount due',
      methodLabel: 'Payment method',
      receipt: 'Payment receipt',
      receiptHint: 'Clear photo of the receipt or a transfer screenshot',
      required: 'required',
      send: 'Send receipt',
      sending: 'Sending',
      remaining: 'Choose a payment method and upload the receipt',
      toastTitle: 'Receipt sent',
      toastBody: "We'll review it within 24 hours.",
      submittedTitle: 'Receipt received',
      submittedBody: "We'll review the payment and update your commission balance once confirmed.",
      pending: 'Under review',
      reference: 'Reference'
    },
    upload: { browse: 'Tap to choose', uploading: 'Uploading', uploaded: 'Uploaded', remove: 'Remove' }
  }
};