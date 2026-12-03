export type EarningsPeriod = 'today' | 'week' | 'month';

export const COMMISSION_RATE = 0.1;

export interface EarningsBar {
  label: {ar: string;en: string;};
  value: number;
}

export interface EarningsPeriodData {
  total: number;
  trips: number;
  bars: EarningsBar[];
}

export const earningsByPeriod: Record<EarningsPeriod, EarningsPeriodData> = {
  today: {
    total: 1250,
    trips: 3,
    bars: [
    { label: { ar: '6ص', en: '6a' }, value: 0 },
    { label: { ar: '9ص', en: '9a' }, value: 510 },
    { label: { ar: '12م', en: '12p' }, value: 0 },
    { label: { ar: '3م', en: '3p' }, value: 420 },
    { label: { ar: '6م', en: '6p' }, value: 320 },
    { label: { ar: '9م', en: '9p' }, value: 0 }]

  },
  week: {
    total: 6480,
    trips: 14,
    bars: [
    { label: { ar: 'سبت', en: 'Sat' }, value: 820 },
    { label: { ar: 'أحد', en: 'Sun' }, value: 1040 },
    { label: { ar: 'اثن', en: 'Mon' }, value: 640 },
    { label: { ar: 'ثلا', en: 'Tue' }, value: 1250 },
    { label: { ar: 'أرب', en: 'Wed' }, value: 980 },
    { label: { ar: 'خمي', en: 'Thu' }, value: 1380 },
    { label: { ar: 'جمع', en: 'Fri' }, value: 370 }]

  },
  month: {
    total: 24900,
    trips: 52,
    bars: [
    { label: { ar: 'أ1', en: 'W1' }, value: 5200 },
    { label: { ar: 'أ2', en: 'W2' }, value: 6900 },
    { label: { ar: 'أ3', en: 'W3' }, value: 6320 },
    { label: { ar: 'أ4', en: 'W4' }, value: 6480 }]

  }
};

export interface EarningsTrip {
  id: string;
  date: {ar: string;en: string;};
  time: string;
  from: {ar: string;en: string;};
  to: {ar: string;en: string;};
  distanceKm: number;
  fare: number;
  supplies: number;
  payment: 'cash';
}

export const recentEarningsTrips: EarningsTrip[] = [
{
  id: 'OT-48213',
  date: { ar: 'الثلاثاء 22 أكتوبر', en: 'Tue, Oct 22' },
  time: '10:40',
  from: { ar: 'مدينة نصر', en: 'Nasr City' },
  to: { ar: 'التجمع الخامس', en: 'Fifth Settlement' },
  distanceKm: 18,
  fare: 450,
  supplies: 60,
  payment: 'cash'
},
{
  id: 'OT-48190',
  date: { ar: 'الثلاثاء 22 أكتوبر', en: 'Tue, Oct 22' },
  time: '15:20',
  from: { ar: 'المعادي', en: 'Maadi' },
  to: { ar: 'الدقي', en: 'Dokki' },
  distanceKm: 14,
  fare: 420,
  supplies: 0,
  payment: 'cash'
},
{
  id: 'OT-48185',
  date: { ar: 'الثلاثاء 22 أكتوبر', en: 'Tue, Oct 22' },
  time: '18:05',
  from: { ar: 'مصر الجديدة', en: 'Heliopolis' },
  to: { ar: 'مدينة نصر', en: 'Nasr City' },
  distanceKm: 8,
  fare: 290,
  supplies: 30,
  payment: 'cash'
}];


/** Cash trips whose platform commission is still owed (10% of trip total). */
export const commissionTrips: EarningsTrip[] = [
recentEarningsTrips[0],
{
  id: 'OT-48056',
  date: { ar: 'الأحد 20 أكتوبر', en: 'Sun, Oct 20' },
  time: '13:30',
  from: { ar: 'الشيخ زايد', en: 'Sheikh Zayed' },
  to: { ar: 'المهندسين', en: 'Mohandessin' },
  distanceKm: 26,
  fare: 620,
  supplies: 0,
  payment: 'cash'
},
recentEarningsTrips[1],
{
  id: 'OT-47950',
  date: { ar: 'السبت 19 أكتوبر', en: 'Sat, Oct 19' },
  time: '11:10',
  from: { ar: 'العباسية', en: 'Abbasia' },
  to: { ar: 'وسط البلد', en: 'Downtown' },
  distanceKm: 5,
  fare: 250,
  supplies: 0,
  payment: 'cash'
}];


export const settlementMethods = [
{
  id: 'vodafone',
  name: { ar: 'فودافون كاش', en: 'Vodafone Cash' },
  detail: { ar: 'حوّل على الرقم 01000000000', en: 'Transfer to 01000000000' }
},
{
  id: 'bank',
  name: { ar: 'تحويل بنكي', en: 'Bank transfer' },
  detail: { ar: 'البنك الأهلي · حساب Otlan للخدمات', en: 'National Bank of Egypt · Otlan Services account' }
},
{
  id: 'fawry',
  name: { ar: 'فوري', en: 'Fawry' },
  detail: { ar: 'كود الدفع 7845 1290', en: 'Payment code 7845 1290' }
}] as
const;

export type SettlementMethodId = (typeof settlementMethods)[number]['id'];

export const tripTotal = (t: EarningsTrip) => t.fare + t.supplies;
export const tripCommission = (t: EarningsTrip) => Math.round(tripTotal(t) * COMMISSION_RATE);