export type NotificationKind = 'newRequest' | 'offerAccepted' | 'scheduledReminder' | 'licenseAlert';

export interface DriverNotification {
  id: string;
  kind: NotificationKind;
  group: 'today' | 'earlier';
  unread: boolean;
  title: {ar: string;en: string;};
  body: {ar: string;en: string;};
  time: {ar: string;en: string;};
}

export const driverNotifications: DriverNotification[] = [
{
  id: 'n1',
  kind: 'newRequest',
  group: 'today',
  unread: true,
  title: { ar: 'طلب جديد', en: 'New request' },
  body: { ar: 'سحب سيارة على بعد 3.2 كم منك · 450 جنيه', en: 'Car towing 3.2 km away · 450 EGP' },
  time: { ar: 'منذ دقيقتين', en: '2 min ago' }
},
{
  id: 'n2',
  kind: 'offerAccepted',
  group: 'today',
  unread: true,
  title: { ar: 'عرض مقبول', en: 'Offer accepted' },
  body: { ar: 'العميل قبل عرضك بـ 470 جنيه. توجّه لموقع الاستلام.', en: 'The client accepted your 470 EGP offer. Head to pickup.' },
  time: { ar: 'منذ 25 دقيقة', en: '25 min ago' }
},
{
  id: 'n3',
  kind: 'scheduledReminder',
  group: 'today',
  unread: false,
  title: { ar: 'تذكير بموعد مجدول', en: 'Scheduled reminder' },
  body: { ar: 'عندك طلب مجدول بكرة الساعة 10:00 ص في مدينة نصر.', en: 'You have a scheduled request tomorrow at 10:00 AM in Nasr City.' },
  time: { ar: '09:00 ص', en: '09:00 AM' }
},
{
  id: 'n4',
  kind: 'licenseAlert',
  group: 'earlier',
  unread: true,
  title: { ar: 'تنبيه الرخصة', en: 'License alert' },
  body: { ar: 'رخصة القيادة هتنتهي خلال 14 يوم. جدّدها لتجنب إيقاف حسابك.', en: 'Your driver license expires in 14 days. Renew it to avoid account suspension.' },
  time: { ar: 'أمس', en: 'Yesterday' }
},
{
  id: 'n5',
  kind: 'offerAccepted',
  group: 'earlier',
  unread: false,
  title: { ar: 'عرض مقبول', en: 'Offer accepted' },
  body: { ar: 'العميل قبل عرضك بـ 620 جنيه للطلب المجدول.', en: 'The client accepted your 620 EGP offer for the scheduled request.' },
  time: { ar: '20 أكتوبر', en: 'Oct 20' }
}];