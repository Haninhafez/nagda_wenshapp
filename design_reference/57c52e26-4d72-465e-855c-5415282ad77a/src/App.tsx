import React from 'react';
import { DeviceFrame } from './components/frames/DeviceFrame';
import { FlowProvider } from './components/frames/FlowContext';
import { FlowMapFrame } from './components/flowmap/FlowMapFrame';
import { SplashScreen } from './components/screens/SplashScreen';
import { PhoneScreen } from './components/screens/PhoneScreen';
import { OtpScreen } from './components/screens/OtpScreen';
import { DriverRegistrationScreen } from './components/screens/DriverRegistrationScreen';
import { PendingScreen } from './components/screens/PendingScreen';
import { AccountApprovedScreen } from './components/screens/AccountApprovedScreen';
import { RejectedScreen } from './components/screens/RejectedScreen';
import { HomeOfflineScreen } from './components/screens/HomeOfflineScreen';
import { HomeOnlineScreen } from './components/screens/HomeOnlineScreen';
import { RequestDetailsScreen } from './components/screens/RequestDetailsScreen';
import { CounterOfferScreen } from './components/screens/CounterOfferScreen';
import { ScheduledTabScreen } from './components/screens/ScheduledTabScreen';
import { ScheduledDetailsScreen } from './components/screens/ScheduledDetailsScreen';
import { ScheduledCounterOfferScreen } from './components/screens/ScheduledCounterOfferScreen';
import { WaitingForClientScreen } from './components/screens/WaitingForClientScreen';
import { OnTheWayScreen } from './components/screens/OnTheWayScreen';
import { ArrivedCodeScreen } from './components/screens/ArrivedCodeScreen';
import { InspectionPhotosScreen } from './components/screens/InspectionPhotosScreen';
import { SuppliesRequestScreen } from './components/screens/SuppliesRequestScreen';
import { InTransitScreen } from './components/screens/InTransitScreen';
import { InvoiceScreen } from './components/screens/InvoiceScreen';
import { RateClientScreen } from './components/screens/RateClientScreen';
import { CancelTripScreen } from './components/screens/CancelTripScreen';
import { ChatScreen } from './components/screens/ChatScreen';
import { NotificationsScreen } from './components/screens/NotificationsScreen';
import { TripHistoryScreen } from './components/screens/TripHistoryScreen';
import { EarningsScreen } from './components/screens/EarningsScreen';
import { EarningsTripDetailScreen } from './components/screens/EarningsTripDetailScreen';
import { CommissionStatementScreen } from './components/screens/CommissionStatementScreen';
import { SettleCommissionScreen } from './components/screens/SettleCommissionScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { MyAccountScreen } from './components/screens/MyAccountScreen';
import { DocumentsScreen } from './components/screens/DocumentsScreen';
import { CoverageRangeScreen } from './components/screens/CoverageRangeScreen';
import { AboutUsScreen } from './components/screens/AboutUsScreen';
import { TermsScreen } from './components/screens/TermsScreen';
import { PrivacyPolicyScreen } from './components/screens/PrivacyPolicyScreen';
import { FaqScreen } from './components/screens/FaqScreen';
import { PermissionsScreen } from './components/screens/PermissionsScreen';
import { ReportProblemScreen } from './components/screens/ReportProblemScreen';
import { ErrorStatesScreen } from './components/screens/ErrorStatesScreen';
import { EmptyStatesScreen } from './components/screens/EmptyStatesScreen';

export function App() {
  return (
    <div lang="ar" dir="ltr" className="min-h-screen w-full bg-divider font-body text-text">
      <FlowProvider>
      <main className="flex flex-wrap items-start justify-center gap-10 px-6 py-10">
        <div className="flex w-full justify-center">
          <FlowMapFrame />
        </div>
        <DeviceFrame name="Splash — 390x844">
          {(locale, setLocale) => <SplashScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Phone — 390x844">
          {(locale, setLocale) => <PhoneScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="OTP — 390x844">
          {(locale, setLocale) => <OtpScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Driver Registration — 390x844">
          {(locale, setLocale) => <DriverRegistrationScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Pending — 390x844">
          {(locale, setLocale) => <PendingScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Success — 390x844">
          {(locale, setLocale) => <AccountApprovedScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Rejected — 390x844">
          {(locale, setLocale) => <RejectedScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Home Offline — 390x844">
          {(locale, setLocale) => <HomeOfflineScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Home Online — 390x844">
          {(locale, setLocale) => <HomeOnlineScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Request Details — 390x844">
          {(locale, setLocale) => <RequestDetailsScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Counter Offer — 390x844">
          {(locale, setLocale) => <CounterOfferScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Scheduled Tab — 390x844">
          {(locale, setLocale) => <ScheduledTabScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Scheduled Details — 390x844">
          {(locale, setLocale) => <ScheduledDetailsScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Scheduled Counter Offer — 390x844">
          {(locale, setLocale) => <ScheduledCounterOfferScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Waiting For Client — 390x844">
          {(locale, setLocale) => <WaitingForClientScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="On The Way — 390x844">
          {(locale, setLocale) => <OnTheWayScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Arrived Code — 390x844">
          {(locale, setLocale) => <ArrivedCodeScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Inspection Photos — 390x844">
          {(locale, setLocale) => <InspectionPhotosScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Supplies Request — 390x844">
          {(locale, setLocale) => <SuppliesRequestScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="In Transit — 390x844">
          {(locale, setLocale) => <InTransitScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Invoice — 390x844">
          {(locale, setLocale) => <InvoiceScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Rate Client — 390x844">
          {(locale, setLocale) => <RateClientScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Cancel Trip — 390x844">
          {(locale, setLocale) => <CancelTripScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Chat — 390x844">
          {(locale, setLocale) => <ChatScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Notifications — 390x844">
          {(locale, setLocale) => <NotificationsScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Trip History — 390x844">
          {(locale, setLocale) => <TripHistoryScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Earnings — 390x844">
          {(locale, setLocale) => <EarningsScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Earnings Trip Detail — 390x844">
          {(locale, setLocale) => <EarningsTripDetailScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Commission Statement — 390x844">
          {(locale, setLocale) => <CommissionStatementScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Settle Commission — 390x844">
          {(locale, setLocale) => <SettleCommissionScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Settings — 390x844">
          {(locale, setLocale) => <SettingsScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="My Account — 390x844">
          {(locale, setLocale) => <MyAccountScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Documents — 390x844">
          {(locale, setLocale) => <DocumentsScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Coverage Range — 390x844">
          {(locale, setLocale) => <CoverageRangeScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="About Us — 390x844">
          {(locale, setLocale) => <AboutUsScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Terms and Conditions — 390x844">
          {(locale, setLocale) => <TermsScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Privacy Policy — 390x844">
          {(locale, setLocale) => <PrivacyPolicyScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="FAQs — 390x844">
          {(locale, setLocale) => <FaqScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Permissions — 390x844">
          {(locale, setLocale) => <PermissionsScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Report Problem — 390x844">
          {(locale, setLocale) => <ReportProblemScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Error States — 390x844">
          {(locale, setLocale) => <ErrorStatesScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
        <DeviceFrame name="Empty States — 390x844">
          {(locale, setLocale) => <EmptyStatesScreen locale={locale} onLocaleChange={setLocale} />}
        </DeviceFrame>
      </main>
      </FlowProvider>
    </div>);

}