type L = {ar: string;en: string;};

export interface ContentSection {
  title: L;
  body: L[];
}

export interface FaqItem {
  id: string;
  q: L;
  a: L;
}

export const appInfo = {
  version: '1.0.0 (build 42)',
  email: 'support@otlan.app',
  website: 'otlan.app'
};

export const contentCopy = {
  ar: {
    about: {
      title: 'من نحن',
      appName: 'وينش احتياطي',
      partOf: 'جزء من عطلان',
      description:
      'وينش احتياطي هو تطبيق السائقين في منصة عطلان. بنوصّل أصحاب الونش بالعملاء العالقين على الطريق في أسرع وقت، بأسعار واضحة وعروض عادلة للطرفين.',
      mission: 'هدفنا إن كل عربية متعطلة تلاقي ونش قريب خلال دقائق، وإن كل سائق يشتغل بشفافية ويستلم أرباحه بسهولة.',
      version: 'الإصدار',
      followUs: 'تابعنا',
      contact: 'تواصل معنا',
      rights: '© 2026 عطلان. جميع الحقوق محفوظة.'
    },
    terms: { title: 'الشروط والأحكام', updated: 'آخر تحديث: 1 نوفمبر 2026' },
    privacy: { title: 'سياسة الخصوصية', updated: 'آخر تحديث: 1 نوفمبر 2026', intro: 'خصوصيتك مهمة لنا. توضح هذه السياسة البيانات التي نجمعها وكيف نستخدمها ونحميها.' },
    faq: {
      title: 'الأسئلة الشائعة',
      search: 'ابحث في الأسئلة',
      clear: 'مسح البحث',
      results: (n: number) => `${n} نتيجة`,
      emptyTitle: 'لا توجد نتائج',
      emptyBody: 'جرّب كلمة أخرى أو تواصل معنا مباشرة.',
      stillNeedHelp: 'لم تجد إجابتك؟',
      contact: 'تواصل معنا',
      contactToast: 'سيتواصل معك فريق الدعم قريباً'
    }
  },
  en: {
    about: {
      title: 'About us',
      appName: 'Backup Winch',
      partOf: 'Part of Otlan',
      description:
      "Backup Winch is the driver app of the Otlan platform. We connect winch owners with stranded clients as fast as possible, with clear prices and fair offers for both sides.",
      mission: 'Our goal is for every broken-down car to find a nearby winch within minutes, and for every driver to work transparently and get paid easily.',
      version: 'Version',
      followUs: 'Follow us',
      contact: 'Contact us',
      rights: '© 2026 Otlan. All rights reserved.'
    },
    terms: { title: 'Terms and conditions', updated: 'Last updated: Nov 1, 2026' },
    privacy: { title: 'Privacy policy', updated: 'Last updated: Nov 1, 2026', intro: 'Your privacy matters to us. This policy explains what data we collect and how we use and protect it.' },
    faq: {
      title: 'FAQs',
      search: 'Search questions',
      clear: 'Clear search',
      results: (n: number) => `${n} result${n === 1 ? '' : 's'}`,
      emptyTitle: 'No results',
      emptyBody: 'Try another word or contact us directly.',
      stillNeedHelp: "Didn't find your answer?",
      contact: 'Contact us',
      contactToast: 'Our support team will reach out soon'
    }
  }
};

export const socialLinks = [
{ id: 'facebook', label: { ar: 'فيسبوك', en: 'Facebook' }, handle: '@otlan.app', href: 'https://facebook.com' },
{ id: 'instagram', label: { ar: 'إنستجرام', en: 'Instagram' }, handle: '@otlan.app', href: 'https://instagram.com' },
{ id: 'x', label: { ar: 'إكس', en: 'X' }, handle: '@otlan_app', href: 'https://x.com' },
{ id: 'website', label: { ar: 'الموقع', en: 'Website' }, handle: 'otlan.app', href: 'https://otlan.app' }] as
const;

export const termsSections: ContentSection[] = [
{
  title: { ar: 'قبول الشروط', en: 'Acceptance of terms' },
  body: [
  { ar: 'باستخدامك تطبيق وينش احتياطي، فإنك توافق على هذه الشروط. إذا لم توافق عليها، يُرجى عدم استخدام التطبيق.', en: 'By using the Backup Winch app, you agree to these terms. If you do not agree, please do not use the app.' }]

},
{
  title: { ar: 'أهلية السائق', en: 'Driver eligibility' },
  body: [
  { ar: 'يجب أن تكون حاصلاً على رخصة قيادة سارية ومناسبة لنوع الونش، وأن تكون جميع مستنداتك محدثة.', en: 'You must hold a valid driver license suitable for your winch type, and keep all documents up to date.' },
  { ar: 'نحتفظ بحق إيقاف أي حساب تنتهي مستنداته أو تثبت عدم صحتها.', en: 'We may suspend any account whose documents expire or prove invalid.' }]

},
{
  title: { ar: 'الأسعار والعروض', en: 'Prices and offers' },
  body: [
  { ar: 'السعر المتفق عليه بينك وبين العميل هو السعر النهائي للرحلة، وتُضاف إليه المستلزمات المعتمدة فقط.', en: 'The price agreed between you and the client is final; only approved supplies may be added.' }]

},
{
  title: { ar: 'عمولة المنصة', en: 'Platform commission' },
  body: [
  { ar: 'تستحق المنصة عمولة بنسبة 10% من إجمالي كل رحلة. في رحلات الكاش، يلتزم السائق بسداد العمولة خلال 7 أيام.', en: 'The platform earns a 10% commission on each trip total. For cash trips, drivers must settle it within 7 days.' }]

},
{
  title: { ar: 'الإلغاء', en: 'Cancellation' },
  body: [
  { ar: 'الإلغاء المتكرر بدون سبب مقبول قد يؤثر على تقييمك وأولوية ظهور الطلبات لك.', en: 'Repeated cancellations without a valid reason may affect your rating and request priority.' }]

},
{
  title: { ar: 'تعديل الشروط', en: 'Changes to terms' },
  body: [
  { ar: 'قد نعدّل هذه الشروط من وقت لآخر، وسنبلغك بأي تغيير جوهري عبر التطبيق.', en: 'We may update these terms from time to time and will notify you of material changes in the app.' }]

}];


export const privacySections: ContentSection[] = [
{
  title: { ar: 'البيانات التي نجمعها', en: 'Data we collect' },
  body: [
  { ar: 'الاسم ورقم الهاتف والبريد الإلكتروني وصور المستندات وبيانات الونش، بالإضافة إلى موقعك أثناء الاتصال.', en: 'Name, phone, email, document photos and winch details, plus your location while you are online.' }]

},
{
  title: { ar: 'كيف نستخدم بياناتك', en: 'How we use your data' },
  body: [
  { ar: 'لعرض الطلبات القريبة منك، وتسهيل التواصل مع العملاء، وحساب الأرباح والعمولة، وتحسين جودة الخدمة.', en: 'To show nearby requests, enable client communication, calculate earnings and commission, and improve service quality.' }]

},
{
  title: { ar: 'مشاركة البيانات', en: 'Data sharing' },
  body: [
  { ar: 'نشارك اسمك وموقعك ورقم لوحة الونش مع العميل أثناء الرحلة فقط. لا نبيع بياناتك لأي طرف ثالث.', en: 'We share your name, location and plate number with the client only during a trip. We never sell your data.' }]

},
{
  title: { ar: 'الموقع الجغرافي', en: 'Location' },
  body: [
  { ar: 'نستخدم موقعك فقط عندما تكون متصلاً أو أثناء رحلة نشطة. يمكنك إيقاف الاتصال في أي وقت.', en: 'We use your location only while you are online or on an active trip. You can go offline at any time.' }]

},
{
  title: { ar: 'حقوقك', en: 'Your rights' },
  body: [
  { ar: 'يمكنك طلب نسخة من بياناتك أو تعديلها أو حذف حسابك من الإعدادات أو بالتواصل مع الدعم.', en: 'You can request a copy of your data, correct it, or delete your account from Settings or via support.' }]

}];


export const faqItems: FaqItem[] = [
{
  id: 'range',
  q: { ar: 'كيف أعدل النطاق؟', en: 'How do I change my coverage range?' },
  a: { ar: 'من الإعدادات اختر "النطاق (كم)"، ثم حرّك المؤشر أو اكتب المسافة بين 10 و 500 كم واضغط حفظ.', en: 'Go to Settings › Coverage range, move the slider or type a distance between 10 and 500 km, then tap Save.' }
},
{
  id: 'payout',
  q: { ar: 'متى أستلم أرباحي؟', en: 'When do I receive my earnings?' },
  a: { ar: 'في رحلات الكاش تستلم المبلغ من العميل مباشرة. أي مستحقات إلكترونية تُحوَّل لحسابك كل يوم أحد.', en: 'For cash trips you collect directly from the client. Any electronic payouts are transferred every Sunday.' }
},
{
  id: 'commission',
  q: { ar: 'كيف أسدد العمولة؟', en: 'How do I settle the commission?' },
  a: { ar: 'من الأرباح افتح "كشف العمولة" واضغط "سداد العمولة"، اختر فودافون كاش أو تحويل بنكي أو فوري، ثم ارفع الإيصال.', en: 'In Earnings open Commission statement › Settle commission, choose Vodafone Cash, bank transfer or Fawry, then upload the receipt.' }
},
{
  id: 'counter',
  q: { ar: 'هل أقدر أقدم سعر أعلى من سعر العميل؟', en: 'Can I offer a higher price than the client?' },
  a: { ar: 'نعم، اضغط "عرض سعر آخر" واكتب سعراً أعلى من سعر العميل. سيصلك إشعار عند رده.', en: "Yes. Tap Counter offer and enter a price higher than the client's. You'll be notified when they respond." }
},
{
  id: 'documents',
  q: { ar: 'ماذا يحدث إذا انتهت رخصتي؟', en: 'What happens if my license expires?' },
  a: { ar: 'نرسل لك تنبيهاً قبل الانتهاء بـ 14 يوماً. إذا انتهت الرخصة يتوقف استقبال الطلبات حتى تحدّث المستند.', en: "We alert you 14 days before expiry. If it expires, you stop receiving requests until you update the document." }
}];