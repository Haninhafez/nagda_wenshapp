export const driverProfile = {
  name: { ar: 'أحمد محمد علي', en: 'Ahmed Mohamed Ali' },
  phone: '+20 101 234 5678',
  email: 'ahmed.ali@example.com',
  rating: 4.8,
  reviews: 96,
  trips: 128,
  plate: { ar: 'أ ب ج 1234', en: 'ABC 1234' },
  winchPhoto: { fileName: 'winch-photo.jpg', fileSize: 1_240_000 },
  coverageKm: 150,
  coverageMin: 10,
  coverageMax: 500
};

export type DocumentStatus = 'approved' | 'pending' | 'rejected';

export const driverDocuments = [
{
  id: 'license',
  status: 'approved' as DocumentStatus,
  expiringSoon: true,
  expiry: { ar: '6 ديسمبر 2026', en: 'Dec 6, 2026' }
},
{
  id: 'winch',
  status: 'approved' as DocumentStatus,
  expiringSoon: false,
  expiry: { ar: '14 مارس 2027', en: 'Mar 14, 2027' }
}] as
const;