export const accountStatusCopy = {
  ar: {
    appBar: 'حالة الحساب',
    pending: {
      title: 'حسابك تحت المراجعة',
      note: 'نراجع مستنداتك الآن. تستغرق المراجعة عادةً حتى 24 ساعة، وسنرسل لك إشعاراً فور الانتهاء.',
      submittedLabel: 'تاريخ الإرسال',
      submittedValue: '20 أكتوبر 2026',
      etaLabel: 'المدة المتوقعة',
      etaValue: 'حتى 24 ساعة',
      refresh: 'تحديث الحالة',
      refreshing: 'جارٍ التحديث',
      stillPending: 'لا يزال حسابك قيد المراجعة.'
    },
    success: {
      title: 'تم قبول حسابك',
      note: 'يمكنك الآن استقبال طلبات الونش القريبة منك ضمن نطاق تغطيتك.',
      cta: 'الذهاب إلى الرئيسية',
      loading: 'جارٍ الفتح'
    },
    rejected: {
      title: 'لم يتم قبول طلبك',
      note: 'راجع السبب أدناه، عدّل البيانات المطلوبة ثم أعد إرسال الطلب.',
      reasonTitle: 'سبب الرفض',
      reasonBody: 'صورة رخصة القيادة غير واضحة، ولا يمكن قراءة تاريخ الانتهاء.',
      fixTitle: 'المطلوب',
      fixItems: ['ارفع صورة واضحة للوجه الأمامي من الرخصة', 'تأكد من ظهور تاريخ الانتهاء كاملاً'],
      cta: 'عدّل وأعد الإرسال',
      support: 'تواصل مع الدعم'
    }
  },
  en: {
    appBar: 'Account status',
    pending: {
      title: 'Your account is under review',
      note: "We're reviewing your documents. Review usually takes up to 24 hours, and we'll notify you as soon as it's done.",
      submittedLabel: 'Submitted',
      submittedValue: 'Oct 20, 2026',
      etaLabel: 'Expected time',
      etaValue: 'Up to 24 hours',
      refresh: 'Refresh status',
      refreshing: 'Refreshing',
      stillPending: 'Your account is still under review.'
    },
    success: {
      title: 'Your account is approved',
      note: 'You can now receive nearby winch requests within your coverage range.',
      cta: 'Go to Home',
      loading: 'Opening'
    },
    rejected: {
      title: 'Application not approved',
      note: 'Check the reason below, update the required details, then resubmit.',
      reasonTitle: 'Rejection reason',
      reasonBody: 'The driver license photo is blurry and the expiry date is unreadable.',
      fixTitle: 'What to fix',
      fixItems: ['Upload a clear photo of the license front side', 'Make sure the full expiry date is visible'],
      cta: 'Edit and resubmit',
      support: 'Contact support'
    }
  }
};