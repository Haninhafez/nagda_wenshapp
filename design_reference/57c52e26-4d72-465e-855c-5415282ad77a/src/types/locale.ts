export type Locale = 'ar' | 'en';

export interface ScreenProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}