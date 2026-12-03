export const problemCategories = [
{ id: 'app', label: { ar: 'مشكلة في التطبيق', en: 'App problem' } },
{ id: 'payment', label: { ar: 'الأرباح أو العمولة', en: 'Earnings or commission' } },
{ id: 'client', label: { ar: 'مشكلة مع عميل', en: 'Problem with a client' } },
{ id: 'trip', label: { ar: 'مشكلة في رحلة', en: 'Trip problem' } },
{ id: 'account', label: { ar: 'الحساب والمستندات', en: 'Account and documents' } },
{ id: 'other', label: { ar: 'أخرى', en: 'Other' } }] as
const;

export const systemStatesCopy = {
  ar: {
    required: 'مطلوب',
    optional: 'اختياري',
    permissions: {
      title: 'الأذونات',
      intro: 'نحتاج بعض الأذونات عشان توصلك الطلبات القريبة وتتابع رحلاتك.',
      locationTitle: 'الموقع',
      locationBody: 'لعرض الطلبات القريبة منك ومشاركة موقعك مع العميل أثناء الرحلة.',
      locationNote: 'اختر "السماح دائماً" — الموقع في الخلفية مطلوب لاستقبال الطلبات والتطبيق مغلق.',
      notifTitle: 'الإشعارات',
      notifBody: 'لتنبيهك بالطلبات الجديدة وردود العملاء والتذكيرات.',
      allow: 'السماح',
      allowing: 'جارٍ الطلب',
      granted: 'مسموح',
      continue: 'متابعة',
      needLocation: 'إذن الموقع مطلوب للمتابعة'
    },
    report: {
      title: 'الإبلاغ عن مشكلة',
      intro: 'اوصف المشكلة وفريق الدعم هيرد عليك في أسرع وقت.',
      category: 'نوع المشكلة',
      categoryPlaceholder: 'اختر نوع المشكلة',
      description: 'وصف المشكلة',
      descriptionPlaceholder: 'اكتب تفاصيل المشكلة، ومتى حدثت، ورقم الرحلة إن وجد',
      descriptionHint: (n: number) => `${n} أحرف على الأقل`,
      photo: 'صورة توضيحية',
      photoHint: 'لقطة شاشة أو صورة للمشكلة',
      submit: 'إرسال البلاغ',
      submitting: 'جارٍ الإرسال',
      missing: 'اختر نوع المشكلة واكتب وصفاً كافياً',
      doneTitle: 'تم استلام بلاغك',
      doneBody: 'رقم البلاغ #RP-3071. هنرد عليك خلال 24 ساعة.',
      newReport: 'بلاغ جديد'
    },
    errors: {
      title: 'حالات الخطأ',
      offlineTitle: 'لا يوجد إنترنت',
      offlineBody: 'تأكد من اتصالك بالإنترنت لتستقبل الطلبات.',
      retry: 'إعادة المحاولة',
      gpsTitle: 'GPS مقفول',
      gpsBody: 'فعّل خدمة الموقع عشان نعرض لك الطلبات القريبة.',
      enableGps: 'تفعيل الموقع',
      suspendedTitle: 'الحساب موقوف مؤقتًا',
      suspendedBody: 'تم إيقاف استقبال الطلبات مؤقتاً لحين مراجعة حسابك.',
      support: 'تواصل مع الدعم',
      licenseTitle: 'الرخصة منتهية',
      licenseBody: 'انتهت صلاحية رخصة القيادة. حدّثها لتعود لاستقبال الطلبات.',
      updateDoc: 'حدّث المستند',
      actionToast: 'تم تنفيذ الإجراء في المعاينة'
    },
    empty: {
      title: 'الحالات الفارغة',
      requestsTitle: 'لا توجد طلبات حاليًا',
      requestsBody: 'خليك متصل، وهنبلغك أول ما يوصل طلب قريب منك.',
      tripsTitle: 'لا توجد رحلات',
      tripsBody: 'رحلاتك المكتملة والملغاة هتظهر هنا.',
      notifTitle: 'لا توجد إشعارات',
      notifBody: 'الطلبات الجديدة والتذكيرات هتظهر هنا.',
      earningsTitle: 'لا توجد أرباح بعد',
      earningsBody: 'ابدأ أول رحلة وهتظهر أرباحك هنا.',
      goOnline: 'اتصل الآن'
    }
  },
  en: {
    required: 'required',
    optional: 'Optional',
    permissions: {
      title: 'Permissions',
      intro: 'We need a few permissions so nearby requests reach you and you can track trips.',
      locationTitle: 'Location',
      locationBody: 'To show nearby requests and share your location with the client during a trip.',
      locationNote: 'Choose "Allow all the time" — background location is needed to receive requests while the app is closed.',
      notifTitle: 'Notifications',
      notifBody: 'To alert you about new requests, client replies and reminders.',
      allow: 'Allow',
      allowing: 'Requesting',
      granted: 'Allowed',
      continue: 'Continue',
      needLocation: 'Location permission is required to continue'
    },
    report: {
      title: 'Report a problem',
      intro: 'Describe the problem and our support team will get back to you soon.',
      category: 'Problem type',
      categoryPlaceholder: 'Choose a problem type',
      description: 'Description',
      descriptionPlaceholder: 'Describe the problem, when it happened, and the trip ID if any',
      descriptionHint: (n: number) => `At least ${n} characters`,
      photo: 'Supporting photo',
      photoHint: 'Screenshot or photo of the problem',
      submit: 'Send report',
      submitting: 'Sending',
      missing: 'Choose a problem type and add enough detail',
      doneTitle: 'Report received',
      doneBody: "Report #RP-3071. We'll reply within 24 hours.",
      newReport: 'New report'
    },
    errors: {
      title: 'Error states',
      offlineTitle: 'No internet',
      offlineBody: 'Check your connection to keep receiving requests.',
      retry: 'Try again',
      gpsTitle: 'GPS is off',
      gpsBody: 'Turn on location services so we can show nearby requests.',
      enableGps: 'Turn on location',
      suspendedTitle: 'Account temporarily suspended',
      suspendedBody: 'Receiving requests is paused while your account is reviewed.',
      support: 'Contact support',
      licenseTitle: 'License expired',
      licenseBody: 'Your driver license has expired. Update it to receive requests again.',
      updateDoc: 'Update document',
      actionToast: 'Action triggered in the preview'
    },
    empty: {
      title: 'Empty states',
      requestsTitle: 'No requests right now',
      requestsBody: "Stay online and we'll alert you when a nearby request arrives.",
      tripsTitle: 'No trips',
      tripsBody: 'Your completed and cancelled trips will appear here.',
      notifTitle: 'No notifications',
      notifBody: 'New requests and reminders will appear here.',
      earningsTitle: 'No earnings yet',
      earningsBody: 'Complete your first trip and your earnings will show here.',
      goOnline: 'Go online'
    }
  }
};