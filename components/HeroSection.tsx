'use client';

import React from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Compass,
  Layers,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AGENCY_INFO, TRUST_BAR_ITEMS, type Language } from '@/lib/agency-data';
import type { BrandProfile } from '@/lib/brand-personalizer';
import type { CuratedPackage, DemoHotelOption, NichePreset } from '@/lib/demo-presets';
import type { FlightSearchQuery, PricedFlightOption } from '@/lib/flight-search-logic';
import HeroSearchEngine from './HeroSearchEngine';

interface HeroSectionProps {
  brand: BrandProfile;
  preset: NichePreset;
  lang: Language;
  adminMarkupBDT: number;
  onBookClick: () => void;
  onExplorePackages: () => void;
  onOpenTracker: () => void;
  onSelectFlight: (flight: PricedFlightOption, query: FlightSearchQuery) => void;
  onSelectHotel: (
    hotel: DemoHotelOption,
    checkIn: string,
    nights: number,
    guests: number
  ) => void;
  onSelectPackageVoucher: (pkg: CuratedPackage, travelDate: string, pax: number) => void;
  onPrefillVisa: (label: string) => void;
  onOpenAdmin: () => void;
}

export default function HeroSection({
  brand,
  preset,
  lang,
  adminMarkupBDT,
  onBookClick,
  onExplorePackages,
  onOpenTracker,
  onSelectFlight,
  onSelectHotel,
  onSelectPackageVoucher,
  onPrefillVisa,
  onOpenAdmin,
}: HeroSectionProps) {
  const iconMap = {
    plane: Plane,
    shield: ShieldCheck,
    layers: Layers,
    search: Search,
  };

  const heroImage =
    brand.mode === 'holiday'
      ? AGENCY_INFO.holidayBannerSrc
      : AGENCY_INFO.heroImageSrc;

  const agencyDisplay =
    lang === 'bn' ? brand.agencyNameBn : brand.agencyNameEn;

  return (
    <div id="hero" className="relative bg-white">
      {/* Full-Bleed Atmospheric Aviation / Travel Hero */}
      <section className="relative min-h-[70vh] lg:min-h-[74vh] flex items-center overflow-hidden bg-[var(--charcoal)]">
        <Image
          src={heroImage}
          alt={
            brand.mode === 'holiday'
              ? 'Tropical coastal travel destination showcase'
              : 'Modern commercial airplane taking off at golden hour'
          }
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Editorial gradient overlay for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0d1c23]/92 via-[#0f262e]/74 to-[#0f2023]/32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/35 to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32 lg:pt-32 lg:pb-36 w-full">
          <div className="max-w-3xl space-y-5">
            {/* White-Label Eyebrow Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold text-white">
              <Sparkles className="w-3.5 h-3.5 text-[var(--orange-light)]" />
              <span>
                {brand.isPersonalized
                  ? lang === 'bn'
                    ? `${agencyDisplay} · কাস্টমাইজড ডেমো`
                    : `${agencyDisplay} · Personalized Demo`
                  : preset.heroEyebrow[lang]}
              </span>
            </div>

            {/* Dynamic Hero Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] [text-wrap:balance]">
              {preset.heroTitlePrefix[lang]}
              <span className="text-[var(--orange-light)]">
                {preset.heroTitleAccent[lang]}
              </span>
              {preset.heroTitleSuffix[lang]}
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              {preset.heroSubtitle[lang]}
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-gradient-sunset rounded-full shadow-gold hover:brightness-105 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
              >
                <span>
                  {lang === 'bn' ? 'অনলাইন বুকিং শুরু' : 'Start Booking Inquiry'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExplorePackages}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/30 rounded-full transition-all whitespace-nowrap cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[var(--orange-light)]" />
                <span>
                  {brand.mode === 'hajj'
                    ? lang === 'bn'
                      ? 'ওমরাহ প্যাকেজ দেখুন'
                      : 'Explore Umrah Packages'
                    : brand.mode === 'holiday'
                      ? lang === 'bn'
                        ? 'হলিডে ট্যুর দেখুন'
                        : 'Explore Holidays'
                      : lang === 'bn'
                        ? 'প্যাকেজ ও পজিশন দেখুন'
                        : 'Explore Packages'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Live Multi-Tab OTA Search Engine */}
      <HeroSearchEngine
        lang={lang}
        mode={brand.mode}
        adminMarkupBDT={adminMarkupBDT}
        onSelectFlight={onSelectFlight}
        onSelectHotel={onSelectHotel}
        onSelectPackageVoucher={onSelectPackageVoucher}
        onPrefillVisa={onPrefillVisa}
        onOpenAdmin={onOpenAdmin}
      />

      {/* Compact 4-Item Trust Highlights Strip */}
      <div
        role="region"
        aria-label={lang === 'bn' ? 'আমাদের মূল বৈশিষ্ট্য' : 'Platform highlights'}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8"
      >
        <div className="bg-[var(--secondary-cream)]/70 rounded-3xl border border-[var(--border-warm)]/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-warm)]/70">
          {TRUST_BAR_ITEMS.map((item) => {
            const Icon = iconMap[item.icon];
            const isTracker = item.id === 'tracker';
            const content = (
              <div className="flex items-center gap-3.5 p-4 lg:p-5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-teal text-white flex items-center justify-center shadow-teal shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-[var(--foreground)] leading-snug">
                    {item.title[lang]}
                  </div>
                  <div className="text-xs text-[var(--muted-foreground)] mt-0.5 leading-snug">
                    {item.subtitle[lang]}
                  </div>
                </div>
              </div>
            );

            if (isTracker) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={onOpenTracker}
                  className="text-left hover:bg-white/70 transition-colors rounded-b-3xl lg:rounded-bl-none lg:rounded-r-3xl cursor-pointer"
                >
                  {content}
                </button>
              );
            }

            return <div key={item.id}>{content}</div>;
          })}
        </div>
      </div>
    </div>
  );
}
