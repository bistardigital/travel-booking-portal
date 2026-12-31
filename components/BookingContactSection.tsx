'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Mail,
  MapPin,
  Phone,
  Plane,
  Search,
} from 'lucide-react';
import {
  AGENCY_INFO,
  BOOKING_VISA_OPTIONS,
  POPULAR_ROUTES,
  type Language,
} from '@/lib/agency-data';
import type { BrandProfile } from '@/lib/brand-personalizer';
import {
  buildDemoInquirySummary,
  generateBookingReference,
  getDefaultTravelDate,
  validateInquiryInput,
  type InquiryServiceType,
  type SubmittedInquiry,
  type ValidationErrors,
} from '@/lib/travel-logic';

interface BookingContactSectionProps {
  brand: BrandProfile;
  lang: Language;
  activeService: InquiryServiceType;
  prefilledDestination: string;
  sessionSubmissions: SubmittedInquiry[];
  onServiceChange: (service: InquiryServiceType) => void;
  onDestinationChange: (dest: string) => void;
  onSubmitSuccess: (record: SubmittedInquiry) => void;
  onTrackReference: (refId: string) => void;
}

export default function BookingContactSection({
  brand,
  lang,
  activeService,
  prefilledDestination,
  sessionSubmissions,
  onServiceChange,
  onDestinationChange,
  onSubmitSuccess,
  onTrackReference,
}: BookingContactSectionProps) {
  const brandName = lang === 'bn' ? brand.agencyNameBn : brand.agencyNameEn;
  const cityName = lang === 'bn' ? brand.cityBn : brand.cityEn;
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(() =>
    getDefaultTravelDate(14)
  );
  const [passengers, setPassengers] = useState(1);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [justSubmittedId, setJustSubmittedId] = useState<string | null>(null);

  const tabs: {
    id: InquiryServiceType;
    bn: string;
    en: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'air-ticket', bn: 'এয়ার টিকেট', en: 'Air Ticket', icon: Plane },
    {
      id: 'date-change',
      bn: 'তারিখ পরিবর্তন',
      en: 'Date Change',
      icon: CalendarClock,
    },
    { id: 'work-visa', bn: 'ওয়ার্ক ভিসা', en: 'Work Permit', icon: Briefcase },
    { id: 'holiday-package', bn: 'হলিডে ট্যুর', en: 'Holiday', icon: Compass },
  ];

  const handleTabSwitch = (nextService: InquiryServiceType) => {
    onServiceChange(nextService);
    setErrors({});
    if (
      nextService === 'work-visa' &&
      !BOOKING_VISA_OPTIONS.some((opt) => opt.value === prefilledDestination)
    ) {
      onDestinationChange(BOOKING_VISA_OPTIONS[0].value);
    } else if (
      nextService !== 'work-visa' &&
      !POPULAR_ROUTES.some((r) => r.labelEn === prefilledDestination)
    ) {
      onDestinationChange(POPULAR_ROUTES[0].labelEn);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = {
      serviceType: activeService,
      fullName,
      phone,
      routeOrCountry: prefilledDestination,
      preferredDate,
      passengers,
      notes,
    };

    const validation = validateInquiryInput(payload, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const referenceId = generateBookingReference(
      activeService,
      sessionSubmissions.length + 1,
      brand.trackingPrefix
    );
    const summaryText = buildDemoInquirySummary(
      payload,
      referenceId,
      lang,
      brandName
    );

    const record: SubmittedInquiry = {
      ...payload,
      referenceId,
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      summaryText,
    };

    onSubmitSuccess(record);
    setJustSubmittedId(referenceId);
    setFullName('');
    setPhone('');
    setNotes('');
  };

  const handleCopy = async (record: SubmittedInquiry) => {
    try {
      await navigator.clipboard.writeText(record.summaryText);
      setCopiedId(record.referenceId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback: silent no-op if clipboard API unavailable
    }
  };

  const isVisaService = activeService === 'work-visa';

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3 scroll-reveal">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange)]">
            — {lang === 'bn' ? 'যোগাযোগ ও বুকিং ডেস্ক' : 'Contact & Booking Desk'} —
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--foreground)] [text-wrap:balance]">
            {lang === 'bn' ? (
              <>
                আজই আপনার{' '}
                <span className="text-gradient-brand">ডেমো বুকিং</span> জমা দিন
              </>
            ) : (
              <>
                Submit a{' '}
                <span className="text-gradient-brand">Demo Booking Inquiry</span>
              </>
            )}
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted-foreground)]">
            {lang === 'bn'
              ? `এটি একটি ইন্টারেক্টিভ ডেমো ফর্ম। জমা দেওয়ার সাথে সাথেই ${brand.trackingPrefix}- কোড তৈরি হবে যা ট্র্যাকারে পরীক্ষা করতে পারবেন।`
              : `Interactive showcase form — submitting generates a live ${brand.trackingPrefix} tracking code saved in your browser so you can test the tracker immediately.`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Teal Gradient Demo Contact Card + Session Requests */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-gradient-teal text-white p-7 sm:p-8 shadow-elevated space-y-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 pattern-dots opacity-40"
              />
              <div className="relative z-10 space-y-5">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 text-xs font-semibold text-white">
                  {lang === 'bn'
                    ? 'ডেমো যোগাযোগ তথ্য (নমুনা)'
                    : 'Demo Contact Details (Placeholder)'}
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[var(--orange-light)]" />
                    </div>
                    <div>
                      <div className="text-xs text-white/70">
                        {lang === 'bn' ? 'ডেমো হটলাইন' : 'Demo Hotline'}
                      </div>
                      <div className="font-mono font-semibold text-white tabular-nums">
                        {brand.demoPhone}{' '}
                        <span className="text-[11px] font-normal text-white/70">
                          ({lang === 'bn' ? 'ডেমো নম্বর' : 'Demo'})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[var(--orange-light)]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-white/70">
                        {lang === 'bn' ? 'ডেমো ইমেইল' : 'Demo Email'}
                      </div>
                      <div className="font-medium text-white break-all">
                        {brand.demoEmail}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[var(--orange-light)]" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-white/70">
                        {lang === 'bn' ? 'ডেমো অফিস ঠিকানা' : 'Demo Office Locations'}
                      </div>
                      <div className="text-white/95 leading-snug">
                        {lang === 'bn'
                          ? `হাউস ১২, রোড ০৪, ডেমো কমার্শিয়াল জোন, ${cityName} (ডেমো ঠিকানা)`
                          : `House 12, Road 04, Demo Commercial Zone, ${cityName} (Demo Address)`}
                      </div>
                      <div className="text-xs text-white/75 leading-snug">
                        {brand.demoLicense}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[var(--orange-light)]" />
                    </div>
                    <div>
                      <div className="text-xs text-white/70">
                        {lang === 'bn' ? 'অফিস সময়সূচি' : 'Office Hours'}
                      </div>
                      <div className="text-white">
                        {AGENCY_INFO.officeHours[lang]}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Session Submitted Requests */}
            <div className="rounded-3xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/60 p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm sm:text-base font-bold text-[var(--foreground)]">
                  {lang === 'bn'
                    ? 'আপনার জমাকৃত ডেমো রিকোয়েস্ট'
                    : 'Your Session Demo Requests'}
                </h3>
                <span className="font-mono text-xs text-[var(--muted-foreground)] tabular-nums">
                  {sessionSubmissions.length}
                </span>
              </div>

              {sessionSubmissions.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                  {lang === 'bn'
                    ? 'এখনো কোনো রিকোয়েস্ট জমা দেওয়া হয়নি। ফর্মটি পূরণ করলে এখানে তাৎক্ষণিক রেফারেন্স আইডি ও কপি বাটন দেখাবে।'
                    : 'No requests submitted yet. Submit the form to generate a reference ID, copyable summary, and instant tracker link.'}
                </p>
              ) : (
                <ul className="space-y-3">
                  {sessionSubmissions.slice(0, 4).map((item) => (
                    <li
                      key={item.referenceId}
                      className="rounded-2xl bg-white border border-[var(--border-warm)] p-4 space-y-2.5 shadow-soft"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          {item.referenceId}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
                          {item.submittedAt}
                        </span>
                      </div>

                      <div className="text-xs text-[var(--foreground)]/85 space-y-0.5">
                        <p className="font-semibold">{item.fullName}</p>
                        <p className="text-[var(--muted-foreground)] truncate">
                          {item.routeOrCountry} · {item.preferredDate}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => onTrackReference(item.referenceId)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold bg-gradient-teal text-white cursor-pointer"
                        >
                          <Search className="w-3 h-3" />
                          <span>
                            {lang === 'bn' ? 'ট্র্যাক করুন' : 'Track ID'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[var(--secondary-cream)] text-[var(--foreground)] border border-[var(--border-warm)] hover:border-[var(--teal)] cursor-pointer"
                        >
                          {copiedId === item.referenceId ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span>{lang === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>
                                {lang === 'bn' ? 'সারাংশ কপি' : 'Copy Summary'}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Right: Multi-Service Elevated Booking Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[var(--border-warm)] shadow-elevated p-6 sm:p-8 space-y-6">
            {justSubmittedId && (
              <div
                role="status"
                className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 text-sm text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? `ডেমো রিকোয়েস্ট সফল! কোড: `
                      : `Demo inquiry created! Reference: `}
                    <strong className="font-mono">{justSubmittedId}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onTrackReference(justSubmittedId)}
                  className="text-xs font-bold text-emerald-800 underline underline-offset-4 cursor-pointer"
                >
                  {lang === 'bn' ? 'এখনই ট্র্যাক করুন →' : 'Track now →'}
                </button>
              </div>
            )}

            {/* 4 Service Tabs */}
            <div
              role="tablist"
              aria-label={lang === 'bn' ? 'সেবার ধরন' : 'Select service'}
              className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-[var(--secondary-cream)] border border-[var(--border-warm)]/70"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeService === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTabSwitch(tab.id)}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-gradient-teal text-white shadow-teal'
                        : 'text-[var(--foreground)]/75 hover:text-[var(--foreground)]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{tab[lang]}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-semibold text-[var(--foreground)] mb-1.5"
                  >
                    {lang === 'bn'
                      ? 'যাত্রী / আবেদনকারীর নাম *'
                      : 'Full Name *'}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={
                      lang === 'bn' ? 'যেমন: ডেমো যাত্রী' : 'e.g. Demo Traveler'
                    }
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-semibold text-[var(--foreground)] mb-1.5"
                  >
                    {lang === 'bn'
                      ? 'যোগাযোগ / ডেমো নম্বর *'
                      : 'Contact / Demo Number *'}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01700-000000"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full px-4 py-3 text-sm font-mono rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)] tabular-nums"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                <div className="sm:col-span-6">
                  <label
                    htmlFor="booking-destination"
                    className="block text-sm font-semibold text-[var(--foreground)] mb-1.5"
                  >
                    {isVisaService
                      ? lang === 'bn'
                        ? 'ভিসা / ওয়ার্ক পারমিট প্যাকেজ *'
                        : 'Target Visa Package *'
                      : lang === 'bn'
                        ? 'রুট বা গন্তব্য *'
                        : 'Route or Destination *'}
                  </label>
                  <select
                    id="booking-destination"
                    value={prefilledDestination}
                    onChange={(e) => onDestinationChange(e.target.value)}
                    className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
                  >
                    {isVisaService
                      ? BOOKING_VISA_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.value}>
                            {lang === 'bn' ? opt.labelBn : opt.labelEn}
                          </option>
                        ))
                      : POPULAR_ROUTES.map((route) => (
                          <option key={route.code} value={route.labelEn}>
                            {lang === 'bn' ? route.labelBn : route.labelEn}
                          </option>
                        ))}
                    {/* Allow visa country card selections that aren't in the static list */}
                    {!POPULAR_ROUTES.some(
                      (r) => r.labelEn === prefilledDestination
                    ) &&
                      !BOOKING_VISA_OPTIONS.some(
                        (o) => o.value === prefilledDestination
                      ) && (
                        <option value={prefilledDestination}>
                          {prefilledDestination}
                        </option>
                      )}
                  </select>
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-semibold text-[var(--foreground)] mb-1.5"
                  >
                    {activeService === 'date-change'
                      ? lang === 'bn'
                        ? 'নতুন তারিখ *'
                        : 'New Flight Date *'
                      : lang === 'bn'
                        ? 'সম্ভাব্য তারিখ *'
                        : 'Preferred Date *'}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    aria-invalid={Boolean(errors.preferredDate)}
                    className="w-full px-3.5 py-3 text-sm font-mono rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)] tabular-nums"
                  />
                  {errors.preferredDate && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-passengers"
                    className="block text-sm font-semibold text-[var(--foreground)] mb-1.5"
                  >
                    {lang === 'bn' ? 'যাত্রী' : 'Pax'}
                  </label>
                  <input
                    id="booking-passengers"
                    type="number"
                    min={1}
                    max={25}
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    aria-invalid={Boolean(errors.passengers)}
                    className="w-full px-3 py-3 text-sm font-mono rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)] tabular-nums"
                  />
                  {errors.passengers && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.passengers}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-semibold text-[var(--foreground)] mb-1.5"
                >
                  {activeService === 'date-change'
                    ? lang === 'bn'
                      ? 'এয়ারলাইন্স ও PNR তথ্য (ঐচ্ছিক)'
                      : 'Airline & PNR Details (Optional)'
                    : lang === 'bn'
                      ? 'অতিরিক্ত তথ্য (ঐচ্ছিক)'
                      : 'Additional Notes (Optional)'}
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'যেমন: পছন্দের এয়ারলাইন্স, ব্যাগেজ বা ভিসা সংক্রান্ত প্রশ্ন...'
                      : 'e.g. Preferred airline, baggage needs, or visa questions...'
                  }
                  className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-sunset shadow-gold hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
              >
                {lang === 'bn'
                  ? 'ডেমো বুকিং রিকোয়েস্ট পাঠান'
                  : 'Submit Demo Booking Request'}
              </button>

              <p className="text-center text-xs text-[var(--muted-foreground)]">
                {lang === 'bn'
                  ? 'নিরাপত্তার জন্য এই ডেমো সাইটে কোনো আসল ফোন নম্বর বা সার্ভারে ডেটা পাঠানো হয় না।'
                  : 'Privacy-safe showcase: no real phone numbers are contacted and submissions stay locally in your browser.'}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
