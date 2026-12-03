export const sampleRequest = {
  distanceKm: 3.2,
  fare: 450,
  durationSec: 20
};

export const driverHomeCopy = {
  ar: {
    toggle: {
      online: 'أنت متصل',
      offline: 'أنت غير متصل',
      hintOnline: 'ستصلك الطلبات القريبة منك',
      hintOffline: 'فعّل الاتصال لاستقبال الطلبات',
      switchLabel: 'حالة الاتصال'
    },
    nav: { home: 'الرئيسية', scheduled: 'المجدولة', earnings: 'الأرباح', settings: 'الإعدادات', aria: 'التنقل الرئيسي' },
    map: { you: 'أنت هنا', client: 'العميل', mapLabel: 'خريطة موقعك الحالي' },
    request: {
      service: 'سحب سيارة',
      instant: 'طلب فوري',
      details: 'التفاصيل',
      restart: 'إعادة العدّاد',
      waiting: 'في انتظار طلبات جديدة',
      cardLabels: {
        title: 'سحب سيارة',
        fromClient: 'منك',
        km: 'كم',
        accept: 'قبول',
        counter: 'عرض سعر آخر',
        reject: 'رفض',
        expired: 'انتهى الوقت'
      }
    },
    details: {
      appBar: 'تفاصيل الطلب',
      sheetTitle: 'سحب سيارة',
      sheetDescription: 'طلب فوري · العميل بانتظارك',
      pickup: 'منطقة الاستلام',
      pickupValue: 'مدينة نصر، شارع عباس العقاد',
      distance: 'المسافة',
      distanceValue: '3.2 كم',
      fare: 'سعر العميل',
      fareValue: '450 جنيه',
      service: 'نوع الخدمة',
      serviceValue: 'سحب سيارة',
      accept: 'قبول',
      counter: 'عرض سعر آخر',
      accepting: 'جارٍ القبول',
      accepted: 'تم قبول الطلب',
      acceptedBody: 'توجّه إلى موقع العميل الآن.',
      legendDriver: 'أنت إلى العميل',
      routeLabel: '3.2 كم'
    },
    counter: {
      title: 'عرض سعر آخر',
      description: 'اقترح سعراً أعلى من سعر العميل.',
      clientOffer: 'سعر العميل',
      yourOffer: 'عرضك',
      currencySymbol: 'جنيه',
      send: 'إرسال العرض',
      decrease: 'إنقاص',
      increase: 'زيادة',
      errorMin: 'السعر لازم يكون أعلى من 450',
      errorMax: 'السعر أعلى من الحد المسموح',
      errorSame: 'السعر لازم يكون أعلى من 450',
      close: 'إغلاق',
      sentTitle: 'تم إرسال عرضك، في انتظار العميل',
      reopen: 'عرض سعر آخر'
    }
  },
  en: {
    toggle: {
      online: "You're online",
      offline: "You're offline",
      hintOnline: "You'll receive nearby requests",
      hintOffline: 'Go online to receive requests',
      switchLabel: 'Online status'
    },
    nav: { home: 'Home', scheduled: 'Scheduled', earnings: 'Earnings', settings: 'Settings', aria: 'Main navigation' },
    map: { you: "You're here", client: 'Client', mapLabel: 'Map of your current location' },
    request: {
      service: 'Car towing',
      instant: 'Instant request',
      details: 'Details',
      restart: 'Restart timer',
      waiting: 'Waiting for new requests',
      cardLabels: {
        title: 'Car towing',
        fromClient: 'away',
        km: 'km',
        accept: 'Accept',
        counter: 'Counter offer',
        reject: 'Decline',
        expired: 'Time is up'
      }
    },
    details: {
      appBar: 'Request details',
      sheetTitle: 'Car towing',
      sheetDescription: 'Instant request · Client is waiting',
      pickup: 'Pickup area',
      pickupValue: 'Nasr City, Abbas El Akkad St.',
      distance: 'Distance',
      distanceValue: '3.2 km',
      fare: "Client's fare",
      fareValue: '450 EGP',
      service: 'Service type',
      serviceValue: 'Car towing',
      accept: 'Accept',
      counter: 'Counter offer',
      accepting: 'Accepting',
      accepted: 'Request accepted',
      acceptedBody: "Head to the client's location now.",
      legendDriver: 'You to client',
      routeLabel: '3.2 km'
    },
    counter: {
      title: 'Counter offer',
      description: "Suggest a price higher than the client's.",
      clientOffer: "Client's price",
      yourOffer: 'Your offer',
      currencySymbol: 'EGP',
      send: 'Send offer',
      decrease: 'Decrease',
      increase: 'Increase',
      errorMin: 'Price must be higher than 450',
      errorMax: 'Price is above the allowed limit',
      errorSame: 'Price must be higher than 450',
      close: 'Close',
      sentTitle: 'Your offer was sent, waiting for the client',
      reopen: 'Counter offer'
    }
  }
};