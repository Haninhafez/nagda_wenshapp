export interface ScheduledRequest {
  id: string;
  date: {ar: string;en: string;};
  time: {ar: string;en: string;};
  distanceKm: number;
  tripKm: number;
  fare: number;
  pickup: {ar: string;en: string;};
  destination: {ar: string;en: string;};
}

export const scheduledRequests: ScheduledRequest[] = [
{
  id: 'sch-1',
  date: { ar: 'الخميس 24 أكتوبر', en: 'Thu, Oct 24' },
  time: { ar: '10:00 ص', en: '10:00 AM' },
  distanceKm: 12,
  tripKm: 28,
  fare: 600,
  pickup: { ar: 'مدينة نصر، شارع عباس العقاد', en: 'Nasr City, Abbas El Akkad St.' },
  destination: { ar: 'التجمع الخامس، شارع التسعين', en: 'Fifth Settlement, 90th St.' }
},
{
  id: 'sch-2',
  date: { ar: 'الجمعة 25 أكتوبر', en: 'Fri, Oct 25' },
  time: { ar: '08:30 ص', en: '08:30 AM' },
  distanceKm: 7.5,
  tripKm: 18,
  fare: 420,
  pickup: { ar: 'مصر الجديدة، ميدان روكسي', en: 'Heliopolis, Roxy Square' },
  destination: { ar: 'المعادي، شارع 9', en: 'Maadi, Road 9' }
},
{
  id: 'sch-3',
  date: { ar: 'السبت 26 أكتوبر', en: 'Sat, Oct 26' },
  time: { ar: '06:00 م', en: '06:00 PM' },
  distanceKm: 20,
  tripKm: 35,
  fare: 850,
  pickup: { ar: 'الشيخ زايد، المحور المركزي', en: 'Sheikh Zayed, Central Axis' },
  destination: { ar: 'الدقي، شارع التحرير', en: 'Dokki, Tahrir St.' }
}];


export const acceptedScheduledRequest: ScheduledRequest = {
  id: 'sch-accepted',
  date: { ar: 'الأحد 27 أكتوبر', en: 'Sun, Oct 27' },
  time: { ar: '09:00 ص', en: '09:00 AM' },
  distanceKm: 9,
  tripKm: 22,
  fare: 520,
  pickup: { ar: 'الزمالك، شارع 26 يوليو', en: 'Zamalek, 26th of July St.' },
  destination: { ar: 'مدينة 6 أكتوبر، الحي الأول', en: '6th of October, District 1' }
};

export const scheduledCopy = {
  ar: {
    appBar: 'المجدولة',
    tabs: { available: 'طلبات متاحة', accepted: 'طلباتي المقبولة', aria: 'نوع الطلبات' },
    badge: 'طلب مجدول',
    service: 'سحب سيارة',
    away: (km: number) => `${km} كم منك`,
    fare: (n: number) => `${n} جنيه`,
    km: (n: number) => `${n} كم`,
    openDetails: 'عرض التفاصيل',
    reminder: 'تذكير قبل الموعد بساعة',
    emptyAccepted: 'لا توجد طلبات مقبولة بعد',
    cardLabels: {
      title: 'سحب سيارة',
      fromClient: 'منك',
      km: 'كم',
      accept: 'قبول',
      counter: 'عرض سعر آخر',
      expired: 'انتهى الوقت'
    },
    details: {
      appBar: 'تفاصيل الطلب المجدول',
      sheetDescription: 'طلب مجدول · ستصلك تذكرة قبل الموعد',
      dateTime: 'الموعد',
      serviceType: 'نوع الخدمة',
      pickup: 'منطقة الاستلام',
      destination: 'منطقة الوجهة',
      totalDistance: 'المسافة الإجمالية',
      fare: 'سعر العميل',
      legendTitle: 'المسار',
      leg1: 'من موقعك للعميل',
      leg2: 'من العميل للوجهة',
      accept: 'قبول',
      accepting: 'جارٍ القبول',
      counter: 'عرض سعر آخر',
      accepted: 'تم قبول الطلب المجدول',
      acceptedBody: 'هنفكرك قبل الموعد بساعة.',
      you: 'أنت',
      pickupPin: 'الاستلام',
      destinationPin: 'الوجهة',
      mapLabel: 'خريطة مسار الطلب المجدول'
    },
    counter: (fare: number) => ({
      title: 'عرض سعر آخر',
      description: 'اقترح سعراً أعلى من سعر العميل.',
      clientOffer: 'سعر العميل',
      yourOffer: 'عرضك',
      currencySymbol: 'جنيه',
      send: 'إرسال العرض',
      decrease: 'إنقاص',
      increase: 'زيادة',
      errorMin: `السعر لازم يكون أعلى من ${fare}`,
      errorMax: 'السعر أعلى من الحد المسموح',
      errorSame: `السعر لازم يكون أعلى من ${fare}`,
      close: 'إغلاق'
    }),
    sentToast: 'تم إرسال عرضك، هنبلغك لما العميل يرد'
  },
  en: {
    appBar: 'Scheduled',
    tabs: { available: 'Available', accepted: 'My accepted', aria: 'Request type' },
    badge: 'Scheduled',
    service: 'Car towing',
    away: (km: number) => `${km} km away`,
    fare: (n: number) => `${n} EGP`,
    km: (n: number) => `${n} km`,
    openDetails: 'View details',
    reminder: 'Reminder 1 hour before',
    emptyAccepted: 'No accepted requests yet',
    cardLabels: {
      title: 'Car towing',
      fromClient: 'away',
      km: 'km',
      accept: 'Accept',
      counter: 'Counter offer',
      expired: 'Time is up'
    },
    details: {
      appBar: 'Scheduled request',
      sheetDescription: "Scheduled request · We'll remind you before it starts",
      dateTime: 'Date & time',
      serviceType: 'Service type',
      pickup: 'Pickup area',
      destination: 'Destination area',
      totalDistance: 'Total distance',
      fare: "Client's fare",
      legendTitle: 'Route',
      leg1: 'You to client',
      leg2: 'Client to destination',
      accept: 'Accept',
      accepting: 'Accepting',
      counter: 'Counter offer',
      accepted: 'Scheduled request accepted',
      acceptedBody: "We'll remind you 1 hour before.",
      you: 'You',
      pickupPin: 'Pickup',
      destinationPin: 'Destination',
      mapLabel: 'Scheduled request route map'
    },
    counter: (fare: number) => ({
      title: 'Counter offer',
      description: "Suggest a price higher than the client's.",
      clientOffer: "Client's price",
      yourOffer: 'Your offer',
      currencySymbol: 'EGP',
      send: 'Send offer',
      decrease: 'Decrease',
      increase: 'Increase',
      errorMin: `Price must be higher than ${fare}`,
      errorMax: 'Price is above the allowed limit',
      errorSame: `Price must be higher than ${fare}`,
      close: 'Close'
    }),
    sentToast: "Your offer was sent. We'll let you know when the client replies"
  }
};