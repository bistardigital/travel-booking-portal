'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Check,
  Clock,
  Home,
  MapPin,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { OPEN_POSITIONS, type Language } from '@/lib/agency-data';
import type { NicheMode } from '@/lib/brand-personalizer';
import {
  HAJJ_UMRAH_PACKAGES,
  HOLIDAY_TOUR_PACKAGES,
  type CuratedPackage,
} from '@/lib/demo-presets';
import {
  estimateMonthlyEarnings,
  filterPositionsByCountry,
  getDefaultTravelDate,
} from '@/lib/travel-logic';

interface OpenPositionsSectionProps {
  mode: NicheMode;
  lang: Language;
  adminMarkupBDT: number;
  onApplyPosition: (packageLabel: string) => void;
  onBookPackageVoucher: (pkg: CuratedPackage, travelDate: string, pax: number) => void;
}

export default function OpenPositionsSection({
  mode,
  lang,
  adminMarkupBDT,
  onApplyPosition,
  onBookPackageVoucher,
}: OpenPositionsSectionProps) {
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [dailyOtHours, setDailyOtHours] = useState<number>(2);
  const [packageFilter, setPackageFilter] = useState<string>('all');

  useEffect(() => {
    setPackageFilter('all');
    setSelectedCountry('all');
  }, [mode]);

  const defaultTravelDate = getDefaultTravelDate(21);

  if (mode === 'hajj' || mode === 'holiday') {
    const isHajj = mode === 'hajj';
    const sourcePackages = isHajj ? HAJJ_UMRAH_PACKAGES : HOLIDAY_TOUR_PACKAGES;
    const visiblePackages =
      packageFilter === 'all'
        ? sourcePackages
        : sourcePackages.filter((p) => p.categoryKey === packageFilter);

    const filterTabs = isHajj
      ? [
          { key: 'all', bn: `সব (${sourcePackages.length})`, en: `All (${sourcePackages.length})` },
          { key: 'economy', bn: 'ইকোনমি', en: 'Economy' },
          { key: 'standard', bn: 'স্ট্যান্ডার্ড', en: 'Standard' },
          { key: 'vip', bn: 'ভিআইপি ও হজ', en: 'VIP & Hajj' },
        ]
      : [
          { key: 'all', bn: `সব (${sourcePackages.length})`, en: `All (${sourcePackages.length})` },
          { key: 'domestic', bn: 'অভ্যন্তরীণ (বাংলাদেশ)', en: 'Domestic' },
          { key: 'international', bn: 'আন্তর্জাতিক', en: 'International' },
        ];

    return (
      <section
        id="packages"
        className="py-20 lg:py-28 bg-secondary-cream border-y border-[var(--border-warm)]/60"
      >
        <div id="positions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 scroll-reveal">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange)]">
                — {isHajj ? (lang === 'bn' ? 'হজ ও ওমরাহ প্যাকেজ' : 'Hajj & Umrah') : lang === 'bn' ? 'হলিডে ট্যুর প্যাকেজ' : 'Holiday Packages'} —
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)] [text-wrap:balance]">
                {isHajj ? (
                  lang === 'bn' ? (
                    <>
                      পছন্দমতো{' '}
                      <span className="text-gradient-brand">ওমরাহ ও হজ প্যাকেজ</span> তুলনা করুন
                    </>
                  ) : (
                    <>
                      Compare Curated{' '}
                      <span className="text-gradient-brand">Umrah &amp; Hajj Tiers</span>
                    </>
                  )
                ) : lang === 'bn' ? (
                  <>
                    জনপ্রিয় দেশি ও{' '}
                    <span className="text-gradient-brand">আন্তর্জাতিক হলিডে ট্যুর</span>
                  </>
                ) : (
                  <>
                    Best-Selling{' '}
                    <span className="text-gradient-brand">Holiday Escape Packages</span>
                  </>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">
                {isHajj
                  ? lang === 'bn'
                    ? 'হারাম শরীফ থেকে হোটেলের দূরত্ব, ইনক্লুশন ও লাইভ B2B মার্কআপসহ মূল্য যাচাই করে তাৎক্ষণিক ডেমো ভাউচার নিন।'
                    : 'Filter Economy, Standard, and 5-Star packages with exact Haram walking distances and generate instant demo vouchers.'
                  : lang === 'bn'
                    ? 'কক্সবাজার ও সাজেক থেকে দুবাই, ব্যাংকক ও কুয়ালালামপুর—ব্রেকফাস্ট ও সাইটসিয়িংসহ প্যাকেজ মূল্য তুলনা করুন।'
                    : "Explore Cox's Bazar, Sajek, Dubai, Bangkok, and Kuala Lumpur itineraries with instant demo booking vouchers."}
              </p>
            </div>

            {adminMarkupBDT > 0 && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[var(--border-warm)] text-xs font-bold text-[var(--orange-dark)] shadow-soft self-start shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? `B2B মার্কআপ যুক্ত: +৳${adminMarkupBDT.toLocaleString()}`
                    : `Includes B2B Markup: +৳${adminMarkupBDT.toLocaleString()}`}
                </span>
              </div>
            )}
          </div>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter packages"
            className="flex flex-wrap items-center gap-2"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setPackageFilter(tab.key)}
                aria-pressed={packageFilter === tab.key}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  packageFilter === tab.key
                    ? 'bg-gradient-teal text-white shadow-teal'
                    : 'bg-white border border-[var(--border-warm)] text-[var(--foreground)] hover:border-[var(--teal)]'
                }`}
              >
                {tab[lang]}
              </button>
            ))}
          </div>

          {/* 3-Column Package Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visiblePackages.map((pkg) => {
              const displayPrice = pkg.basePriceBDT + adminMarkupBDT;
              return (
                <article
                  key={pkg.id}
                  className="group rounded-3xl bg-white border border-[var(--border-warm)] overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden bg-[var(--charcoal)]">
                      <Image
                        src={pkg.imageSrc}
                        alt={pkg.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                      />
                      <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[var(--orange)] text-white text-xs font-bold shadow-soft">
                        {pkg.badge[lang]}
                      </span>
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
                        <div>
                          <div className="inline-flex items-center gap-1 text-[11px] text-white/85 font-semibold">
                            <MapPin className="w-3 h-3 text-[var(--orange-light)]" />
                            <span>{pkg.location[lang]}</span>
                          </div>
                          <div className="text-xs font-bold mt-0.5">
                            {pkg.duration[lang]}
                          </div>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold">
                          {pkg.categoryLabel[lang]}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <div className="space-y-1">
                        <h3 className="font-display text-lg font-extrabold text-[var(--foreground)] leading-snug">
                          {pkg.title[lang]}
                        </h3>
                        <p className="text-xs font-bold text-[var(--teal)]">
                          {pkg.distanceOrRating[lang]} · {pkg.hotelInfo[lang]}
                        </p>
                      </div>

                      <ul className="space-y-1.5 text-xs text-[var(--foreground)]/85">
                        {pkg.inclusions.map((inc) => (
                          <li key={inc.en} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                            <span>{inc[lang]}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-[var(--border-warm)]/70 flex items-end justify-between gap-2">
                        <div>
                          <div className="text-[11px] text-[var(--muted-foreground)]">
                            {lang === 'bn' ? 'প্যাকেজ মূল্য (ডেমো)' : 'Starting Price (Demo)'}
                          </div>
                          <div className="font-mono text-2xl font-extrabold text-[var(--teal-dark)] tabular-nums">
                            ৳{displayPrice.toLocaleString()}
                          </div>
                        </div>
                        <span className="text-[10px] text-[var(--muted-foreground)] text-right max-w-[130px] leading-tight">
                          {lang === 'bn' ? `বাদ: ${pkg.exclusions.bn}` : `Excl: ${pkg.exclusions.en}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onBookPackageVoucher(pkg, defaultTravelDate, 1)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-sunset shadow-gold hover:brightness-105 cursor-pointer whitespace-nowrap"
                    >
                      <Ticket className="w-4 h-4" />
                      <span>{lang === 'bn' ? 'ভাউচার ডেমো' : 'Demo Voucher'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyPosition(pkg.title.en)}
                      className="px-4 py-3 rounded-full text-xs font-bold text-[var(--teal-dark)] bg-[var(--secondary-cream)] border border-[var(--border-warm)] hover:border-[var(--teal)] cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'bn' ? 'ইনকয়ারি' : 'Inquire'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Default `flights` mode: Overseas Work Permits + Live Overtime Calculator
  const visiblePositions = filterPositionsByCountry(
    OPEN_POSITIONS,
    selectedCountry
  );
  const totalVacancies = OPEN_POSITIONS.reduce(
    (sum, item) => sum + item.vacancies,
    0
  );
  const totalRoles = OPEN_POSITIONS.reduce(
    (sum, item) => sum + item.roles.length,
    0
  );

  const summaryStats = [
    {
      value: `${OPEN_POSITIONS.length}`,
      label: lang === 'bn' ? 'সক্রিয় দেশ' : 'Countries',
    },
    {
      value: `${totalRoles}`,
      label: lang === 'bn' ? 'পদের ধরন' : 'Role Types',
    },
    {
      value: `${totalVacancies}+`,
      label: lang === 'bn' ? 'ডেমো শূন্যপদ' : 'Demo Openings',
    },
    {
      value: 'BMET',
      label: lang === 'bn' ? 'গাইডেড প্রসেস' : 'Guided Process',
    },
  ];

  return (
    <section
      id="packages"
      className="py-20 lg:py-28 bg-secondary-cream border-y border-[var(--border-warm)]/60"
    >
      <div id="positions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 scroll-reveal">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange)]">
              — {lang === 'bn' ? 'ওপেন পজিশন ও প্যাকেজ' : 'Open Positions & Packages'} —
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)] [text-wrap:balance]">
              {lang === 'bn' ? (
                <>
                  চলমান ওয়ার্ক পারমিট{' '}
                  <span className="text-gradient-brand">নিয়োগ গন্তব্যসমূহ</span>
                </>
              ) : (
                <>
                  Active Overseas{' '}
                  <span className="text-gradient-brand">Work Permit Hubs</span>
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">
              {lang === 'bn'
                ? 'লাউস ও ভিয়েতনামের প্যাকেজিং ও কনস্ট্রাকশন পদের পাশাপাশি মালয়েশিয়া, মধ্যপ্রাচ্য ও ইউরোপের ডেমো প্যাকেজগুলো তুলনা করুন।'
                : 'Compare Laos and Vietnam packaging & construction roles alongside Malaysia, Gulf, and Europe sample work permit packages.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
            {summaryStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white border border-[var(--border-warm)] px-4 py-3 text-center shadow-soft min-w-[92px]"
              >
                <div className="font-display text-xl font-extrabold text-[var(--teal-dark)] tabular-nums">
                  {stat.value}
                </div>
                <div className="text-[11px] font-medium text-[var(--muted-foreground)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Pills + Live Overtime Pay Calculator Control */}
        <div className="flex flex-col gap-4">
          <div
            role="group"
            aria-label={lang === 'bn' ? 'দেশ অনুযায়ী ফিল্টার' : 'Filter by country'}
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedCountry('all')}
              aria-pressed={selectedCountry === 'all'}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                selectedCountry === 'all'
                  ? 'bg-gradient-teal text-white shadow-teal'
                  : 'bg-white border border-[var(--border-warm)] text-[var(--foreground)] hover:border-[var(--teal)]'
              }`}
            >
              {lang === 'bn'
                ? `সব (${OPEN_POSITIONS.length})`
                : `All (${OPEN_POSITIONS.length})`}
            </button>

            {OPEN_POSITIONS.map((pos) => (
              <button
                key={pos.countryKey}
                type="button"
                onClick={() => setSelectedCountry(pos.countryKey)}
                aria-pressed={selectedCountry === pos.countryKey}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  selectedCountry === pos.countryKey
                    ? 'bg-gradient-teal text-white shadow-teal'
                    : 'bg-white border border-[var(--border-warm)] text-[var(--foreground)] hover:border-[var(--teal)]'
                }`}
              >
                <span aria-hidden="true">{pos.flag}</span>
                <span>{pos.country[lang]}</span>
              </button>
            ))}
          </div>

          <div className="inline-flex flex-wrap items-center gap-2 bg-white border border-[var(--border-warm)] rounded-full px-4 py-2 shadow-soft self-start shrink-0">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted-foreground)]">
              <Sparkles className="w-3.5 h-3.5 text-[var(--orange)]" />
              {lang === 'bn' ? 'দৈনিক OT হিসাব:' : 'Daily OT:'}
            </span>
            {[0, 1, 2, 3, 4].map((hours) => (
              <button
                key={hours}
                type="button"
                onClick={() => setDailyOtHours(hours)}
                aria-pressed={dailyOtHours === hours}
                className={`px-2.5 py-1 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer tabular-nums ${
                  dailyOtHours === hours
                    ? 'bg-gradient-sunset text-white shadow-soft'
                    : 'bg-[var(--secondary-cream)] text-[var(--foreground)] hover:bg-[var(--border-warm)]/60'
                }`}
              >
                {hours === 0 ? '0h' : `+${hours}h`}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Country Recruitment Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visiblePositions.map((pos) => {
            const earnings = estimateMonthlyEarnings(pos, dailyOtHours);
            const labelForForm = `${pos.country.en} — ${pos.sectorSummary.en}`;

            return (
              <article
                key={pos.id}
                className="group rounded-3xl bg-white border border-[var(--border-warm)] overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-[var(--charcoal)]">
                    <Image
                      src={pos.imageSrc}
                      alt={pos.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                    />

                    <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--orange)] text-white text-xs font-bold shadow-soft">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      {lang === 'bn' ? 'চলমান' : 'Active'}
                    </span>

                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl leading-none" aria-hidden="true">
                          {pos.flag}
                        </span>
                        <h3 className="font-display text-xl font-extrabold text-white drop-shadow">
                          {pos.country[lang]}
                        </h3>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-semibold text-white">
                        {lang === 'bn'
                          ? `${pos.vacancies} পদ`
                          : `${pos.vacancies} slots`}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold uppercase tracking-wide text-[var(--teal)]">
                        {pos.sectorSummary[lang]}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {pos.roles.map((role) => (
                          <span
                            key={role.en}
                            className="px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--secondary-cream)] text-[var(--foreground)] border border-[var(--border-warm)]/60"
                          >
                            {role[lang]}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-[var(--border-warm)]/70 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[var(--muted-foreground)]">
                          {lang === 'bn' ? 'মূল বেতন:' : 'Base Pay:'}
                        </span>
                        <span className="font-semibold text-[var(--foreground)] tabular-nums">
                          {pos.baseSalaryDisplay[lang]}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[var(--muted-foreground)]">
                          {lang === 'bn'
                            ? `মোট (+${dailyOtHours} ঘণ্টা OT):`
                            : `Est. Total (+${dailyOtHours}h OT):`}
                        </span>
                        <span className="font-mono font-bold text-[var(--teal-dark)] tabular-nums">
                          ৳{earnings.totalMonthlyBDT.toLocaleString()}{' '}
                          <span className="text-[11px] font-normal text-[var(--muted-foreground)]">
                            (~${earnings.usdEquivalent})
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)] pt-1">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[var(--orange)]" />
                          {pos.processingTime[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1 truncate">
                          <Home className="w-3.5 h-3.5 text-[var(--teal)] shrink-0" />
                          <span className="truncate">{pos.accommodation[lang]}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onApplyPosition(labelForForm)}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full text-sm font-bold text-white bg-gradient-teal hover:brightness-110 shadow-teal transition-all cursor-pointer"
                  >
                    <span>
                      {lang === 'bn'
                        ? `${pos.roles.length}টি পদে আবেদন করুন`
                        : `Inquire (${pos.roles.length} Roles)`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-center text-xs text-[var(--muted-foreground)]">
          {lang === 'bn'
            ? 'নোট: এটি একটি পাবলিক ডেমো শোকেস। প্রদর্শিত বেতন, শূন্যপদ ও প্রসেসিং সময় দৃষ্টান্তমূলক।'
            : 'Note: This is a public demo showcase. Listed salaries, slots, and timelines are illustrative estimates.'}
        </p>
      </div>
    </section>
  );
}
