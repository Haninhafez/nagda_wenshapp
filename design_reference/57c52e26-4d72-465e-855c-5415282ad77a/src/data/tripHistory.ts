export interface HistoryTrip {
  id: string;
  status: 'completed' | 'cancelled';
  date: {ar: string;en: string;};
  time: string;
  from: {ar: string;en: string;};
  to: {ar: string;en: string;};
  distanceKm: number;
  fare: number;
}

export const tripHistory: HistoryTrip[] = [
{
  id: 'OT-48213',
  status: 'completed',
  date: { ar: 'الثلاثاء 22 أكتوبر', en: 'Tue, Oct 22' },
  time: '10:40',
  from: { ar: 'مدينة نصر', en: 'Nasr City' },
  to: { ar: 'التجمع الخامس', en: 'Fifth Settlement' },
  distanceKm: 18,
  fare: 510
},
{
  id: 'OT-48177',
  status: 'cancelled',
  date: { ar: 'الثلاثاء 22 أكتوبر', en: 'Tue, Oct 22' },
  time: '08:15',
  from: { ar: 'مصر الجديدة', en: 'Heliopolis' },
  to: { ar: 'العباسية', en: 'Abbasia' },
  distanceKm: 6,
  fare: 0
},
{
  id: 'OT-48102',
  status: 'completed',
  date: { ar: 'الاثنين 21 أكتوبر', en: 'Mon, Oct 21' },
  time: '19:05',
  from: { ar: 'المعادي', en: 'Maadi' },
  to: { ar: 'الدقي', en: 'Dokki' },
  distanceKm: 14,
  fare: 420
},
{
  id: 'OT-48056',
  status: 'completed',
  date: { ar: 'الأحد 20 أكتوبر', en: 'Sun, Oct 20' },
  time: '13:30',
  from: { ar: 'الشيخ زايد', en: 'Sheikh Zayed' },
  to: { ar: 'المهندسين', en: 'Mohandessin' },
  distanceKm: 26,
  fare: 620
},
{
  id: 'OT-47990',
  status: 'cancelled',
  date: { ar: 'السبت 19 أكتوبر', en: 'Sat, Oct 19' },
  time: '22:10',
  from: { ar: 'الزمالك', en: 'Zamalek' },
  to: { ar: 'مدينة 6 أكتوبر', en: '6th of October' },
  distanceKm: 32,
  fare: 0
}];