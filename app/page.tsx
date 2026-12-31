'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import OpenPositionsSection from '@/components/OpenPositionsSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import ProcessSection from '@/components/ProcessSection';
import VisaAndChecklistSection from '@/components/VisaAndChecklistSection';
import TrustAndGallerySection from '@/components/TrustAndGallerySection';
import AboutAndTrackerSection from '@/components/AboutAndTrackerSection';
import TravelBlogSection from '@/components/TravelBlogSection';
import BookingContactSection from '@/components/BookingContactSection';
import FooterSection from '@/components/FooterSection';
import BookingVoucherModal from '@/components/BookingVoucherModal';
import AdminMarkupModal from '@/components/AdminMarkupModal';
import DemoControlBar from '@/components/DemoControlBar';
import { POPULAR_ROUTES, type Language } from '@/lib/agency-data';
import {
  DEFAULT_BRAND,
  applyCustomBrandIdentity,
  parseBrandFromSearchParams,
  type BrandProfile,
  type NicheMode,
  type ThemeKey,
} from '@/lib/brand-personalizer';
import {
  NICHE_PRESETS,
  getDemoTrackingRecords,
  type CuratedPackage,
  type DemoHotelOption,
} from '@/lib/demo-presets';
import {
  buildVoucherSummaryText,
  formatDuration,
  generateDemoPnr,
  type BookingVoucher,
  type FlightSearchQuery,
  type PricedFlightOption,
} from '@/lib/flight-search-logic';
import type {
  InquiryServiceType,
  SubmittedInquiry,
} from '@/lib/travel-logic';

const SUBMISSIONS_STORAGE_KEY = 'tbp_demo_submissions_v1';

export default function HomePage() {
  const [brand, setBrand] = useState<BrandProfile>(DEFAULT_BRAND);
  const [adminMarkupBDT, setAdminMarkupBDT] = useState<number>(0);
  const [activeVoucher, setActiveVoucher] = useState<BookingVoucher | null>(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const [activeService, setActiveService] =
    useState<InquiryServiceType>('air-ticket');
  const [prefilledDestination, setPrefilledDestination] = useState<string>(
    POPULAR_ROUTES[0].labelEn
  );
  const [sessionSubmissions, setSessionSubmissions] = useState<
    SubmittedInquiry[]
  >([]);
  const [externalTrackId, setExternalTrackId] = useState<string>('');
  const [hydrated, setHydrated] = useState(false);

  const lang: Language = brand.lang;
  const preset = NICHE_PRESETS[brand.mode];
  const seededRecords = useMemo(
    () => getDemoTrackingRecords(brand.trackingPrefix, brand.mode),
    [brand.trackingPrefix, brand.mode]
  );

  // Hydrate brand profile from URL query params & saved demo submissions
  useEffect(() => {
    try {
      const parsedBrand = parseBrandFromSearchParams(window.location.search);
      setBrand(parsedBrand);
    } catch {
      // Fallback to default brand
    }

    try {
      const raw = window.localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSessionSubmissions(parsed as SubmittedInquiry[]);
        }
      }
    } catch {
      // Ignore storage restrictions
    }
    setHydrated(true);
  }, []);

  // Sync <html lang>, data-theme, and document title
  useEffect(() => {
    document.documentElement.lang = brand.lang;
    document.documentElement.dataset.theme = brand.theme;
    document.title = `${brand.agencyNameEn} — Live Travel Booking Portal Demo`;
  }, [brand.lang, brand.theme, brand.agencyNameEn]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        SUBMISSIONS_STORAGE_KEY,
        JSON.stringify(sessionSubmissions)
      );
    } catch {
      // Ignore storage errors
    }
  }, [sessionSubmissions, hydrated]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenBooking = (
    service: InquiryServiceType,
    destination?: string
  ) => {
    setActiveService(service);
    if (destination) {
      setPrefilledDestination(destination);
    }
    scrollToSection('contact');
  };

  const handleSubmitSuccess = (record: SubmittedInquiry) => {
    setSessionSubmissions((prev) => [record, ...prev]);
  };

  const handleTrackReference = (refId: string) => {
    setExternalTrackId(refId);
    scrollToSection('track');
  };

  const handleLanguageChange = (nextLang: Language) => {
    setBrand((prev) => ({ ...prev, lang: nextLang }));
  };

  const handleModeChange = (nextMode: NicheMode) => {
    setBrand((prev) => ({ ...prev, mode: nextMode }));
  };

  const handleThemeChange = (nextTheme: ThemeKey) => {
    setBrand((prev) => ({ ...prev, theme: nextTheme }));
  };

  const handleUpdateIdentity = (agencyName: string, city: string) => {
    setBrand((prev) => applyCustomBrandIdentity(prev, agencyName, city));
  };

  const handleSelectFlight = (
    flight: PricedFlightOption,
    query: FlightSearchQuery
  ) => {
    const pnr = generateDemoPnr(
      brand.trackingPrefix,
      sessionSubmissions.length + 1
    );
    const voucher: BookingVoucher = {
      pnr,
      kind: 'flight',
      title: `${flight.from} → ${flight.to} (${flight.airline})`,
      subtitle: `${flight.flightNo} · ${query.tripType === 'round-trip' ? 'Round-Trip' : 'One-Way'} · ${query.cabin === 'business' ? 'Business' : 'Economy'}`,
      travelDate: query.departDate,
      passengers: query.passengers,
      passengerName: lang === 'bn' ? 'ডেমো যাত্রী' : 'Demo Traveler',
      details: [
        { labelBn: 'সময়', labelEn: 'Schedule', value: `${flight.departTime} → ${flight.arriveTime}` },
        { labelBn: 'স্থায়িত্ব', labelEn: 'Duration', value: formatDuration(flight.durationMinutes, lang) },
        { labelBn: 'তারিখ', labelEn: 'Date', value: query.departDate },
        { labelBn: 'ব্যাগেজ', labelEn: 'Baggage', value: flight.baggage },
        { labelBn: 'যাত্রী', labelEn: 'Passengers', value: `${query.passengers}` },
        { labelBn: 'পলিসি', labelEn: 'Fare Rule', value: flight.refundable ? 'Refundable' : 'Non-Refundable' },
      ],
      baseBDT: flight.totalBaseBDT,
      taxBDT: flight.totalTaxBDT,
      markupBDT: flight.totalMarkupBDT,
      totalBDT: flight.grandTotalBDT,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setActiveVoucher(voucher);
  };

  const handleSelectHotel = (
    hotel: DemoHotelOption,
    checkIn: string,
    nights: number,
    guests: number
  ) => {
    const pnr = generateDemoPnr(
      brand.trackingPrefix,
      sessionSubmissions.length + 1
    );
    const base = hotel.nightlyRateBDT * nights;
    const tax = Math.round(base * 0.1);
    const voucher: BookingVoucher = {
      pnr,
      kind: 'hotel',
      title: hotel.name[lang],
      subtitle: `${hotel.city[lang]} · ${hotel.stars}-Star · ${hotel.distanceLabel[lang]}`,
      travelDate: checkIn,
      passengers: guests,
      passengerName: lang === 'bn' ? 'ডেমো অতিথি' : 'Demo Guest',
      details: [
        { labelBn: 'শহর', labelEn: 'City', value: hotel.city[lang] },
        { labelBn: 'চেক-ইন', labelEn: 'Check-In', value: checkIn },
        { labelBn: 'রাত', labelEn: 'Nights', value: `${nights}` },
        { labelBn: 'অতিথি', labelEn: 'Guests', value: `${guests}` },
        { labelBn: 'অবস্থান', labelEn: 'Distance', value: hotel.distanceLabel[lang] },
        { labelBn: 'স্ট্যাটাস', labelEn: 'Hold Status', value: 'Instant Demo' },
      ],
      baseBDT: base,
      taxBDT: tax,
      markupBDT: adminMarkupBDT,
      totalBDT: base + tax + adminMarkupBDT,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setActiveVoucher(voucher);
  };

  const handleSelectPackageVoucher = (
    pkg: CuratedPackage,
    travelDate: string,
    pax: number
  ) => {
    const pnr = generateDemoPnr(
      brand.trackingPrefix,
      sessionSubmissions.length + 1
    );
    const base = pkg.basePriceBDT * pax;
    const markup = adminMarkupBDT * pax;
    const voucher: BookingVoucher = {
      pnr,
      kind: 'package',
      title: pkg.title[lang],
      subtitle: `${pkg.location[lang]} · ${pkg.duration[lang]}`,
      travelDate,
      passengers: pax,
      passengerName: lang === 'bn' ? 'ডেমো যাত্রী' : 'Demo Traveler',
      details: [
        { labelBn: 'গন্তব্য', labelEn: 'Destination', value: pkg.location[lang] },
        { labelBn: 'সময়কাল', labelEn: 'Duration', value: pkg.duration[lang] },
        { labelBn: 'হোটেল', labelEn: 'Hotel', value: pkg.hotelInfo[lang] },
        { labelBn: 'তারিখ', labelEn: 'Target Date', value: travelDate },
        { labelBn: 'যাত্রী', labelEn: 'Travelers', value: `${pax}` },
        { labelBn: 'ক্যাটাগরি', labelEn: 'Tier', value: pkg.categoryLabel[lang] },
      ],
      baseBDT: base,
      taxBDT: 0,
      markupBDT: markup,
      totalBDT: base + markup,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setActiveVoucher(voucher);
  };

  const handleTrackVoucher = (
    voucher: BookingVoucher,
    passengerName: string
  ) => {
    const agencyDisplay =
      lang === 'bn' ? brand.agencyNameBn : brand.agencyNameEn;
    const updatedVoucher = { ...voucher, passengerName };
    const record: SubmittedInquiry = {
      serviceType:
        voucher.kind === 'flight'
          ? 'air-ticket'
          : voucher.kind === 'hotel'
            ? 'holiday-package'
            : 'holiday-package',
      fullName: passengerName,
      phone: brand.demoPhone,
      routeOrCountry: voucher.title,
      preferredDate: voucher.travelDate,
      passengers: voucher.passengers,
      notes: `Generated from instant demo voucher (${voucher.pnr})`,
      referenceId: voucher.pnr,
      submittedAt: voucher.createdAt,
      summaryText: buildVoucherSummaryText(updatedVoucher, agencyDisplay, lang),
    };

    setSessionSubmissions((prev) =>
      prev.some((item) => item.referenceId === record.referenceId)
        ? prev
        : [record, ...prev]
    );
    setActiveVoucher(null);
    setExternalTrackId(record.referenceId);
    scrollToSection('track');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar
        brand={brand}
        lang={lang}
        onLanguageChange={handleLanguageChange}
        onBookClick={() =>
          handleOpenBooking('air-ticket', POPULAR_ROUTES[0].labelEn)
        }
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          brand={brand}
          preset={preset}
          lang={lang}
          adminMarkupBDT={adminMarkupBDT}
          onBookClick={() =>
            handleOpenBooking('air-ticket', POPULAR_ROUTES[0].labelEn)
          }
          onExplorePackages={() => scrollToSection('packages')}
          onOpenTracker={() => scrollToSection('track')}
          onSelectFlight={handleSelectFlight}
          onSelectHotel={handleSelectHotel}
          onSelectPackageVoucher={handleSelectPackageVoucher}
          onPrefillVisa={(label) => handleOpenBooking('work-visa', label)}
          onOpenAdmin={() => setAdminModalOpen(true)}
        />

        <ServicesSection
          pillars={preset.servicePillars}
          lang={lang}
          onSelectService={(service) => handleOpenBooking(service)}
        />

        <OpenPositionsSection
          mode={brand.mode}
          lang={lang}
          adminMarkupBDT={adminMarkupBDT}
          onApplyPosition={(pkgLabel) =>
            handleOpenBooking(
              brand.mode === 'flights' ? 'work-visa' : 'holiday-package',
              pkgLabel
            )
          }
          onBookPackageVoucher={handleSelectPackageVoucher}
        />

        <FacilitiesSection brand={brand} lang={lang} />

        <ProcessSection lang={lang} />

        <VisaAndChecklistSection
          mode={brand.mode}
          preset={preset}
          lang={lang}
          adminMarkupBDT={adminMarkupBDT}
          onSelectVisaCountry={(label) =>
            handleOpenBooking('work-visa', label)
          }
        />

        <TrustAndGallerySection lang={lang} />

        <AboutAndTrackerSection
          brand={brand}
          lang={lang}
          seededRecords={seededRecords}
          sessionSubmissions={sessionSubmissions}
          externalTrackId={externalTrackId}
        />

        <TravelBlogSection lang={lang} />

        <BookingContactSection
          brand={brand}
          lang={lang}
          activeService={activeService}
          prefilledDestination={prefilledDestination}
          sessionSubmissions={sessionSubmissions}
          onServiceChange={setActiveService}
          onDestinationChange={setPrefilledDestination}
          onSubmitSuccess={handleSubmitSuccess}
          onTrackReference={handleTrackReference}
        />
      </main>

      <FooterSection
        brand={brand}
        lang={lang}
        onBookClick={() =>
          handleOpenBooking('air-ticket', POPULAR_ROUTES[0].labelEn)
        }
        onTrackClick={() => scrollToSection('track')}
      />

      <BookingVoucherModal
        voucher={activeVoucher}
        brand={brand}
        lang={lang}
        onClose={() => setActiveVoucher(null)}
        onTrackVoucher={handleTrackVoucher}
      />

      <AdminMarkupModal
        open={adminModalOpen}
        brand={brand}
        lang={lang}
        adminMarkupBDT={adminMarkupBDT}
        sessionSubmissions={sessionSubmissions}
        seededRecords={seededRecords}
        onMarkupChange={setAdminMarkupBDT}
        onTrackId={handleTrackReference}
        onClose={() => setAdminModalOpen(false)}
      />

      <DemoControlBar
        brand={brand}
        lang={lang}
        onUpdateIdentity={handleUpdateIdentity}
        onModeChange={handleModeChange}
        onThemeChange={handleThemeChange}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />
    </div>
  );
}
