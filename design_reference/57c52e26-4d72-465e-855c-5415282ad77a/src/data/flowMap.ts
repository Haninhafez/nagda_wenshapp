import {
  AlertTriangleIcon,
  BanIcon,
  BanknoteIcon,
  BellIcon,
  CalendarClockIcon,
  CalendarDaysIcon,
  CameraIcon,
  CheckCircle2Icon,
  ClockIcon,
  FileCheckIcon,
  FileTextIcon,
  FlagIcon,
  HandCoinsIcon,
  HelpCircleIcon,
  HistoryIcon,
  HourglassIcon,
  InboxIcon,
  InfoIcon,
  KeyRoundIcon,
  MessageCircleIcon,
  MessageSquareIcon,
  NavigationIcon,
  PackageIcon,
  PhoneIcon,
  PowerOffIcon,
  RadioIcon,
  ReceiptTextIcon,
  RouteIcon,
  RulerIcon,
  ScrollTextIcon,
  SettingsIcon,
  ShieldCheckIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
  UserIcon,
  UserPlusIcon,
  WalletIcon,
  XCircleIcon,
  type LucideIcon } from
'lucide-react';
import type { FrameId } from '../components/frames/FlowContext';

type L = {ar: string;en: string;};

export type ThumbKind = 'hero' | 'form' | 'map' | 'list' | 'status';

export interface FlowNode {
  id: FrameId;
  label: L;
  icon: LucideIcon;
  kind: ThumbKind;
}

export interface FlowGroup {
  id: string;
  title: L;
  main: FlowNode[];
  branches: FlowNode[];
  branchLabel: L;
  /** Group this one hands off to at the end of its main path */
  next?: string;
}

const BRANCHES: L = { ar: 'فروع', en: 'Branches' };

export const flowGroups: FlowGroup[] = [
{
  id: 'onboarding',
  title: { ar: 'التسجيل والدخول', en: 'Onboarding' },
  main: [
  { id: 'splash', label: { ar: 'البداية', en: 'Splash' }, icon: TruckIcon, kind: 'hero' },
  { id: 'phone', label: { ar: 'رقم الهاتف', en: 'Phone' }, icon: PhoneIcon, kind: 'form' },
  { id: 'otp', label: { ar: 'كود التحقق', en: 'OTP' }, icon: MessageSquareIcon, kind: 'form' },
  { id: 'registration', label: { ar: 'تسجيل السائق', en: 'Registration' }, icon: UserPlusIcon, kind: 'form' },
  { id: 'pending', label: { ar: 'قيد المراجعة', en: 'Pending' }, icon: ClockIcon, kind: 'status' },
  { id: 'success', label: { ar: 'تم القبول', en: 'Approved' }, icon: CheckCircle2Icon, kind: 'status' }],

  branches: [
  { id: 'rejected', label: { ar: 'مرفوض', en: 'Rejected' }, icon: XCircleIcon, kind: 'status' },
  { id: 'permissions', label: { ar: 'الأذونات', en: 'Permissions' }, icon: ShieldCheckIcon, kind: 'list' }],

  branchLabel: BRANCHES,
  next: 'home'
},
{
  id: 'home',
  title: { ar: 'الرئيسية والطلبات', en: 'Home and Requests' },
  main: [
  { id: 'homeOffline', label: { ar: 'غير متصل', en: 'Offline' }, icon: PowerOffIcon, kind: 'map' },
  { id: 'homeOnline', label: { ar: 'متصل', en: 'Online' }, icon: RadioIcon, kind: 'map' },
  { id: 'requestDetails', label: { ar: 'تفاصيل الطلب', en: 'Request details' }, icon: FileTextIcon, kind: 'map' },
  { id: 'counterOffer', label: { ar: 'عرض سعر', en: 'Counter offer' }, icon: HandCoinsIcon, kind: 'map' },
  { id: 'waiting', label: { ar: 'انتظار العميل', en: 'Waiting' }, icon: HourglassIcon, kind: 'status' }],

  branches: [
  { id: 'notifications', label: { ar: 'الإشعارات', en: 'Notifications' }, icon: BellIcon, kind: 'list' },
  { id: 'errorStates', label: { ar: 'حالات الخطأ', en: 'Error states' }, icon: AlertTriangleIcon, kind: 'list' },
  { id: 'emptyStates', label: { ar: 'الحالات الفارغة', en: 'Empty states' }, icon: InboxIcon, kind: 'list' }],

  branchLabel: BRANCHES,
  next: 'trip'
},
{
  id: 'trip',
  title: { ar: 'الرحلة الحالية', en: 'Active Trip' },
  main: [
  { id: 'onTheWay', label: { ar: 'في الطريق', en: 'On the way' }, icon: NavigationIcon, kind: 'map' },
  { id: 'arrivedCode', label: { ar: 'كود الوصول', en: 'Arrival code' }, icon: KeyRoundIcon, kind: 'form' },
  { id: 'inspection', label: { ar: 'صور الفحص', en: 'Inspection' }, icon: CameraIcon, kind: 'form' },
  { id: 'inTransit', label: { ar: 'إلى الوجهة', en: 'In transit' }, icon: RouteIcon, kind: 'map' },
  { id: 'invoice', label: { ar: 'الفاتورة', en: 'Invoice' }, icon: ReceiptTextIcon, kind: 'list' },
  { id: 'rateClient', label: { ar: 'تقييم العميل', en: 'Rate client' }, icon: StarIcon, kind: 'status' }],

  branches: [
  { id: 'chat', label: { ar: 'المحادثة', en: 'Chat' }, icon: MessageCircleIcon, kind: 'list' },
  { id: 'cancelTrip', label: { ar: 'إلغاء الرحلة', en: 'Cancel trip' }, icon: BanIcon, kind: 'map' },
  { id: 'supplies', label: { ar: 'طلب مستلزمات', en: 'Supplies' }, icon: PackageIcon, kind: 'form' }],

  branchLabel: BRANCHES,
  next: 'home'
},
{
  id: 'scheduled',
  title: { ar: 'المجدولة', en: 'Scheduled' },
  main: [
  { id: 'scheduledTab', label: { ar: 'المجدولة', en: 'Scheduled' }, icon: CalendarClockIcon, kind: 'list' },
  { id: 'scheduledDetails', label: { ar: 'تفاصيل مجدول', en: 'Details' }, icon: CalendarDaysIcon, kind: 'map' },
  { id: 'scheduledCounter', label: { ar: 'عرض سعر', en: 'Counter offer' }, icon: HandCoinsIcon, kind: 'map' }],

  branches: [],
  branchLabel: BRANCHES
},
{
  id: 'earnings',
  title: { ar: 'الأرباح', en: 'Earnings' },
  main: [
  { id: 'earnings', label: { ar: 'الأرباح', en: 'Earnings' }, icon: WalletIcon, kind: 'list' },
  { id: 'commissionStatement', label: { ar: 'كشف العمولة', en: 'Statement' }, icon: ReceiptTextIcon, kind: 'list' },
  { id: 'settleCommission', label: { ar: 'سداد العمولة', en: 'Settle' }, icon: BanknoteIcon, kind: 'form' }],

  branches: [
  { id: 'earningsTripDetail', label: { ar: 'تفاصيل رحلة', en: 'Trip detail' }, icon: FileTextIcon, kind: 'list' },
  { id: 'tripHistory', label: { ar: 'سجل الرحلات', en: 'Trip history' }, icon: HistoryIcon, kind: 'list' }],

  branchLabel: BRANCHES
},
{
  id: 'settings',
  title: { ar: 'الإعدادات', en: 'Settings' },
  main: [{ id: 'settings', label: { ar: 'الإعدادات', en: 'Settings' }, icon: SettingsIcon, kind: 'list' }],
  branches: [
  { id: 'myAccount', label: { ar: 'حسابي', en: 'My account' }, icon: UserIcon, kind: 'form' },
  { id: 'documents', label: { ar: 'المستندات', en: 'Documents' }, icon: FileCheckIcon, kind: 'list' },
  { id: 'coverage', label: { ar: 'النطاق', en: 'Coverage' }, icon: RulerIcon, kind: 'form' },
  { id: 'about', label: { ar: 'من نحن', en: 'About us' }, icon: InfoIcon, kind: 'list' },
  { id: 'terms', label: { ar: 'الشروط', en: 'Terms' }, icon: ScrollTextIcon, kind: 'list' },
  { id: 'privacy', label: { ar: 'الخصوصية', en: 'Privacy' }, icon: ShieldIcon, kind: 'list' },
  { id: 'faq', label: { ar: 'الأسئلة الشائعة', en: 'FAQs' }, icon: HelpCircleIcon, kind: 'list' },
  { id: 'reportProblem', label: { ar: 'الإبلاغ عن مشكلة', en: 'Report problem' }, icon: FlagIcon, kind: 'form' }],

  branchLabel: { ar: 'روابط الإعدادات', en: 'Settings links' }
}];


export const flowMapCopy = {
  ar: {
    title: 'خريطة تدفق التطبيق',
    subtitle: (n: number) => `وينش احتياطي · تطبيق السائق · ${n} شاشة`,
    legendMain: 'المسار الرئيسي',
    legendBranch: 'شاشات فرعية',
    legendClick: 'اضغط على أي شاشة لفتحها',
    screens: (n: number) => `${n} شاشات`,
    continues: 'يتابع إلى',
    open: (label: string) => `فتح شاشة ${label}`
  },
  en: {
    title: 'App flow map',
    subtitle: (n: number) => `Backup Winch · Driver app · ${n} screens`,
    legendMain: 'Main path',
    legendBranch: 'Branch screens',
    legendClick: 'Click any screen to open it',
    screens: (n: number) => `${n} screens`,
    continues: 'Continues to',
    open: (label: string) => `Open ${label} screen`
  }
};