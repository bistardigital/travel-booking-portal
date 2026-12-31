'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import {
  ArrowLeftRight,
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  Compass,
  Luggage,
  Plane,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
  Users,
} from 'lucide-react';
import {
  COUNTRY_VISA_FEES,
  OPEN_POSITIONS,
  type Language,
} from '@/lib/agency-data';
import type { NicheMode } from '@/lib/brand-personalizer';
import {
  DEMO_HOTELS,
  HAJJ_UMRAH_PACKAGES,
  HOLIDAY_TOUR_PACKAGES,
  type CuratedPackage,
  type DemoHotelOption,
} from '@/lib/demo-presets';
import {
  AIRPORT_OPTIONS,
  DEMO_FLIGHT_INVENTORY,
  formatDuration,
  searchAndPriceFlights,
  type CabinClass,
  type FlightSearchQuery,
  type FlightSortMode,
  type PricedFlightOption,
  type TripType,
} from '@/lib/flight-search-logic';
import { getDefaultTravelDate } from '@/lib/travel-logic';

export type SearchTab = 'flights' | 'hotels' | 'visa' | 'packages';

interface HeroSearchEngineProps {
  lang: Language;
  mode: NicheMode;
  adminMarkupBDT: number;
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

export default function HeroSearchEngine({
  lang,
  mode,
  adminMarkupBDT,
  onSelectFlight,
  onSelectHotel,
  onSelectPackageVoucher,
  onPrefillVisa,
  onOpenAdmin,
}: HeroSearchEngineProps) {
  const defaultTabForMode: SearchTab =
    mode === 'hajj' ? 'packages' : mode === 'holiday' ? 'hotels' : 'flights';

  const [activeTab, setActiveTab] = useState<SearchTab>(defaultTabForMode);

  // Flight state
  const [tripType, setTripType] = useState<TripType>('one-way');
  const [fromCode, setFromCode] = useState('DAC');
  const [toCode, setToCode] = useState(mode === 'hajj' ? 'JED' : 'DXB');
  const [departDate, setDepartDate] = useState(() => getDefaultTravelDate(14));
  const [returnDate, setReturnDate] = useState(() => getDefaultTravelDate(21));
  const [passengers, setPassengers] = useState(1);
  const [cabin, setCabin] = useState<CabinClass>('economy');
  const [sortMode, setSortMode] = useState<FlightSortMode>('cheapest');
  const [airlineFilter, setAirlineFilter] = useState('all');

  // Hotel state
  const [hotelCity, setHotelCity] = useState('all');
  const [hotelNights, setHotelNights] = useState(3);
  const [hotelGuests, setHotelGuests] = useState(2);

  // Visa state
  const [selectedVisaId, setSelectedVisaId] = useState(COUNTRY_VISA_FEES[0].id);

  // Sync tab & default route when switching niche mode
  useEffect(() => {
    setActiveTab(
      mode === 'hajj' ? 'packages' : mode === 'holiday' ? 'hotels' : 'flights'
    );
    if (mode === 'hajj') {
      setToCode('JED');
      setHotelCity('MKH');
    } else if (mode === 'holiday') {
      setToCode('DXB');
      setHotelCity('all');
    } else {
      setToCode('DXB');
      setHotelCity('all');
    }
    setAirlineFilter('all');
  }, [mode]);

  const flightQuery: FlightSearchQuery = useMemo(
    () => ({
      from: fromCode,
      to: toCode,
      departDate,
      returnDate: tripType === 'round-trip' ? returnDate : undefined,
      tripType,
      passengers,
      cabin,
    }),
    [fromCode, toCode, departDate, returnDate, tripType, passengers, cabin]
  );

  const allFlightsForRoute = useMemo(
    () =>
      searchAndPriceFlights(
        DEMO_FLIGHT_INVENTORY,
        flightQuery,
        adminMarkupBDT,
        sortMode,
        'all'
      ),
    [flightQuery, adminMarkupBDT, sortMode]
  );

  const airlineOptions = useMemo(
    () => Array.from(new Set(allFlightsForRoute.map((f) => f.airline))),
    [allFlightsForRoute]
  );

  const visibleFlights = useMemo(
    () =>
      airlineFilter === 'all'
        ? allFlightsForRoute
        : allFlightsForRoute.filter((f) => f.airline === airlineFilter),
    [allFlightsForRoute, airlineFilter]
  );

  const visibleHotels = useMemo(
    () =>
      hotelCity === 'all'
        ? DEMO_HOTELS
        : DEMO_HOTELS.filter((h) => h.cityCode === hotelCity),
    [hotelCity]
  );

  const selectedVisa =
    COUNTRY_VISA_FEES.find((v) => v.id === selectedVisaId) ??
    COUNTRY_VISA_FEES[0];

  const featuredPackages: CuratedPackage[] = useMemo(() => {
    if (mode === 'hajj') return HAJJ_UMRAH_PACKAGES.slice(0, 3);
    if (mode === 'holiday') return HOLIDAY_TOUR_PACKAGES.slice(0, 3);
    return HOLIDAY_TOUR_PACKAGES.slice(0, 3);
  }, [mode]);

  const handleSwapAirports = () => {
    setFromCode(toCode);
    setToCode(fromCode);
    setAirlineFilter('all');
  };

  const tabs: {
    id: SearchTab;
    bn: string;
    en: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'flights', bn: 'ফ্লাইট', en: 'Flights', icon: Plane },
    { id: 'hotels', bn: 'হোটেল', en: 'Hotels', icon: Building2 },
    { id: 'visa', bn: 'ভিসা', en: 'Visa', icon: ShieldCheck },
    {
      id: 'packages',
      bn: mode === 'hajj' ? 'ওমরাহ ও হজ' : 'প্যাকেজ',
      en: mode === 'hajj' ? 'Hajj & Umrah' : 'Packages',
      icon: Compass,
    },
  ];

  return (
    <div
      id="search"
      className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 md:-mt-24"
    >
      <div className="rounded-3xl bg-white border border-[var(--border-warm)] shadow-elevated overflow-hidden">
        {/* Top Tab Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 pt-4 pb-3 border-b border-[var(--border-warm)]/70 bg-[var(--secondary-cream)]/55">
          <div
            role="tablist"
            aria-label={lang === 'bn' ? 'সার্চ ক্যাটাগরি' : 'Booking search tabs'}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-gradient-teal text-white shadow-teal'
                      : 'text-[var(--foreground)]/75 hover:text-[var(--foreground)] hover:bg-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab[lang]}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white border border-[var(--border-warm)] text-[var(--teal-dark)] hover:border-[var(--teal)] transition-colors cursor-pointer shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--orange)]" />
            <span>
              {adminMarkupBDT > 0
                ? lang === 'bn'
                  ? `B2B মার্কআপ: +৳${adminMarkupBDT.toLocaleString()}`
                  : `B2B Markup: +৳${adminMarkupBDT.toLocaleString()}`
                : lang === 'bn'
                  ? 'B2B মার্কআপ প্রিভিউ'
                  : 'B2B Markup Preview'}
            </span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-4 sm:p-6 space-y-5">
          {/* FLIGHTS TAB */}
          {activeTab === 'flights' && (
            <div className="space-y-5">
              {/* Trip Type + Cabin + Passengers */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[var(--secondary-cream)] border border-[var(--border-warm)]/60">
                  {(['one-way', 'round-trip'] as TripType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setTripType(type)}
                      aria-pressed={tripType === type}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        tripType === type
                          ? 'bg-white text-[var(--teal-dark)] shadow-soft'
                          : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                      }`}
                    >
                      {type === 'one-way'
                        ? lang === 'bn'
                          ? 'ওয়ান-ওয়ে'
                          : 'One Way'
                        : lang === 'bn'
                          ? 'রাউন্ড-ট্রিপ'
                          : 'Round Trip'}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--secondary-cream)] border border-[var(--border-warm)]/70">
                    <Users className="w-3.5 h-3.5 text-[var(--teal)]" />
                    <span className="sr-only">Passengers</span>
                    <select
                      aria-label={lang === 'bn' ? 'যাত্রী সংখ্যা' : 'Passengers'}
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value))}
                      className="bg-transparent font-bold text-[var(--foreground)] focus:outline-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {lang === 'bn' ? `${n} যাত্রী` : `${n} Pax`}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--secondary-cream)] border border-[var(--border-warm)]/70">
                    <Briefcase className="w-3.5 h-3.5 text-[var(--orange)]" />
                    <span className="sr-only">Cabin Class</span>
                    <select
                      aria-label={lang === 'bn' ? 'কেবিন ক্লাস' : 'Cabin Class'}
                      value={cabin}
                      onChange={(e) => setCabin(e.target.value as CabinClass)}
                      className="bg-transparent font-bold text-[var(--foreground)] focus:outline-none cursor-pointer"
                    >
                      <option value="economy">
                        {lang === 'bn' ? 'ইকোনমি' : 'Economy'}
                      </option>
                      <option value="business">
                        {lang === 'bn' ? 'বিজনেস' : 'Business'}
                      </option>
                    </select>
                  </label>
                </div>
              </div>

              {/* Route & Date Row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                <div className="md:col-span-3">
                  <label
                    htmlFor="search-from"
                    className="block text-[11px] font-bold uppercase tracking-wide text-[var(--muted-foreground)] mb-1"
                  >
                    {lang === 'bn' ? 'কোথা থেকে' : 'From'}
                  </label>
                  <select
                    id="search-from"
                    value={fromCode}
                    onChange={(e) => {
                      setFromCode(e.target.value);
                      setAirlineFilter('all');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-sm font-semibold text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
                  >
                    {AIRPORT_OPTIONS.map((ap) => (
                      <option key={ap.code} value={ap.code}>
                        {ap.code} — {lang === 'bn' ? ap.cityBn : ap.cityEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="hidden md:flex md:col-span-1 justify-center pb-1">
                  <button
                    type="button"
                    onClick={handleSwapAirports}
                    aria-label={lang === 'bn' ? 'রুট অদলবদল করুন' : 'Swap airports'}
                    className="w-10 h-10 rounded-full border border-[var(--border-warm)] bg-[var(--secondary-cream)] hover:bg-gradient-teal hover:text-white hover:border-transparent text-[var(--teal-dark)] flex items-center justify-center transition-all cursor-pointer"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="md:col-span-3">
                  <label
                    htmlFor="search-to"
                    className="block text-[11px] font-bold uppercase tracking-wide text-[var(--muted-foreground)] mb-1"
                  >
                    {lang === 'bn' ? 'কোথায় যাবেন' : 'To'}
                  </label>
                  <select
                    id="search-to"
                    value={toCode}
                    onChange={(e) => {
                      setToCode(e.target.value);
                      setAirlineFilter('all');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-sm font-semibold text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
                  >
                    {AIRPORT_OPTIONS.map((ap) => (
                      <option key={ap.code} value={ap.code}>
                        {ap.code} — {lang === 'bn' ? ap.cityBn : ap.cityEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={tripType === 'round-trip' ? 'md:col-span-2' : 'md:col-span-3'}>
                  <label
                    htmlFor="search-depart"
                    className="block text-[11px] font-bold uppercase tracking-wide text-[var(--muted-foreground)] mb-1"
                  >
                    {lang === 'bn' ? 'যাত্রার তারিখ' : 'Depart'}
                  </label>
                  <input
                    id="search-depart"
                    type="date"
                    value={departDate}
                    onChange={(e) => setDepartDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-xs sm:text-sm font-mono font-semibold text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)] tabular-nums"
                  />
                </div>

                {tripType === 'round-trip' && (
                  <div className="md:col-span-2">
                    <label
                      htmlFor="search-return"
                      className="block text-[11px] font-bold uppercase tracking-wide text-[var(--muted-foreground)] mb-1"
                    >
                      {lang === 'bn' ? 'ফেরার তারিখ' : 'Return'}
                    </label>
                    <input
                      id="search-return"
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-xs sm:text-sm font-mono font-semibold text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)] tabular-nums"
                    />
                  </div>
                )}

                <div className={tripType === 'round-trip' ? 'md:col-span-1' : 'md:col-span-2'}>
                  <a
                    href="#demo-flight-results"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-sunset shadow-gold hover:brightness-105 transition-all whitespace-nowrap"
                  >
                    <Search className="w-4 h-4 shrink-0" />
                    <span className={tripType === 'round-trip' ? 'md:hidden' : ''}>
                      {lang === 'bn' ? 'খুঁজুন' : 'Search'}
                    </span>
                  </a>
                </div>
              </div>

              {/* Quick Filter Strip */}
              <div
                id="demo-flight-results"
                className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border-warm)]/70"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[var(--muted-foreground)]">
                    {lang === 'bn'
                      ? `${visibleFlights.length}টি ডেমো ফ্লাইট:`
                      : `${visibleFlights.length} Demo Fares:`}
                  </span>
                  {(
                    [
                      { id: 'cheapest', bn: 'সাশ্রয়ী', en: 'Cheapest' },
                      { id: 'fastest', bn: 'দ্রুততম', en: 'Fastest' },
                      { id: 'nonstop', bn: 'নন-স্টপ', en: 'Non-Stop' },
                    ] as { id: FlightSortMode; bn: string; en: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSortMode(opt.id)}
                      aria-pressed={sortMode === opt.id}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        sortMode === opt.id
                          ? 'bg-gradient-teal text-white shadow-soft'
                          : 'bg-[var(--secondary-cream)] text-[var(--foreground)] border border-[var(--border-warm)]/70 hover:border-[var(--teal)]'
                      }`}
                    >
                      {opt[lang]}
                    </button>
                  ))}
                </div>

                <select
                  aria-label={lang === 'bn' ? 'এয়ারলাইন্স ফিল্টার' : 'Filter airline'}
                  value={airlineFilter}
                  onChange={(e) => setAirlineFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[var(--secondary-cream)] border border-[var(--border-warm)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
                >
                  <option value="all">
                    {lang === 'bn' ? 'সব এয়ারলাইন্স' : 'All Airlines'}
                  </option>
                  {airlineOptions.map((al) => (
                    <option key={al} value={al}>
                      {al}
                    </option>
                  ))}
                </select>
              </div>

              {/* Instant Demo Flight Results List */}
              <div className="space-y-3">
                {visibleFlights.map((flight) => (
                  <div
                    key={flight.id}
                    className="rounded-2xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/35 hover:bg-white hover:border-[var(--teal)] hover:shadow-soft transition-all p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                  >
                    {/* Airline */}
                    <div className="lg:col-span-3 flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-gradient-teal text-white font-mono font-bold text-sm flex items-center justify-center shrink-0">
                        {flight.airlineCode}
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-[var(--foreground)] truncate">
                          {flight.airline}
                        </div>
                        <div className="text-xs font-mono text-[var(--muted-foreground)]">
                          {flight.flightNo} · {cabin === 'business' ? 'Biz' : 'Eco'}
                        </div>
                      </div>
                    </div>

                    {/* Schedule */}
                    <div className="lg:col-span-4 flex items-center justify-between gap-2 text-center">
                      <div>
                        <div className="font-mono font-extrabold text-base text-[var(--foreground)] tabular-nums">
                          {flight.departTime}
                        </div>
                        <div className="text-xs font-bold text-[var(--muted-foreground)]">
                          {flight.from}
                        </div>
                      </div>

                      <div className="flex-1 px-2">
                        <div className="text-[11px] font-medium text-[var(--muted-foreground)]">
                          {formatDuration(flight.durationMinutes, lang)}
                        </div>
                        <div className="relative h-px bg-[var(--border-warm)] my-1.5">
                          <span className="absolute inset-x-0 -top-[3px] flex justify-center">
                            <span
                              className={`px-1.5 text-[10px] font-bold rounded-full leading-none py-0.5 ${
                                flight.stops === 0
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {flight.stops === 0
                                ? lang === 'bn'
                                  ? 'নন-স্টপ'
                                  : 'Direct'
                                : lang === 'bn'
                                  ? `${flight.stops} স্টপ (${flight.stopCity})`
                                  : `${flight.stops} Stop (${flight.stopCity})`}
                            </span>
                          </span>
                        </div>
                      </div>

                      <div>
                        <div className="font-mono font-extrabold text-base text-[var(--foreground)] tabular-nums">
                          {flight.arriveTime}
                        </div>
                        <div className="text-xs font-bold text-[var(--muted-foreground)]">
                          {flight.to}
                        </div>
                      </div>
                    </div>

                    {/* Transparency Badges */}
                    <div className="lg:col-span-2 flex flex-wrap lg:flex-col items-start gap-1.5 text-[11px]">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[var(--border-warm)] text-[var(--foreground)] font-medium">
                        <Luggage className="w-3 h-3 text-[var(--teal)]" />
                        {flight.baggage}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold ${
                          flight.refundable
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        <RefreshCw className="w-3 h-3" />
                        {flight.refundable
                          ? lang === 'bn'
                            ? 'রিফান্ডেবল'
                            : 'Refundable'
                          : lang === 'bn'
                            ? 'নন-রিফান্ডেবল'
                            : 'Non-Refundable'}
                      </span>
                      {flight.promoBadge && (
                        <span className="px-2 py-0.5 rounded-full bg-[var(--orange)]/12 text-[var(--orange-dark)] font-bold">
                          {flight.promoBadge[lang]}
                        </span>
                      )}
                    </div>

                    {/* Price & Book CTA */}
                    <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-[var(--border-warm)]/60">
                      <div className="text-left lg:text-right">
                        <div className="font-mono font-extrabold text-lg text-[var(--teal-dark)] tabular-nums">
                          ৳{flight.grandTotalBDT.toLocaleString()}
                        </div>
                        <div className="text-[11px] text-[var(--muted-foreground)] tabular-nums">
                          Base ৳{flight.totalBaseBDT.toLocaleString()} + Tax ৳
                          {flight.totalTaxBDT.toLocaleString()}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectFlight(flight, flightQuery)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-sunset shadow-gold hover:brightness-105 transition-all cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Ticket className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'ভাউচার নিন' : 'Book Demo'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HOTELS TAB */}
          {activeTab === 'hotels' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="hotel-city"
                    className="block text-[11px] font-bold uppercase tracking-wide text-[var(--muted-foreground)] mb-1"
                  >
                    {lang === 'bn' ? 'শহর / গন্তব্য' : 'Destination City'}
                  </label>
                  <select
                    id="hotel-city"
                    value={hotelCity}
                    onChange={(e) => setHotelCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-sm font-semibold text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
                  >
                    <option value="all">
                      {lang === 'bn' ? 'সব শহর (৬টি ডেমো হোটেল)' : 'All Cities (6 Demo Hotels)'}
                    </option>
                    <option value="CXB">{lang === 'bn' ? 'কক্সবাজার' : "Cox's Bazar"}</option>
                    <option value="MKH">{lang === 'bn' ? 'মক্কা (হারাম সংলগ্ন)' : 'Makkah (Haram Zone)'}</option>
                    <option value="MDN">{lang === 'bn' ? 'মদিনা (নববী সংলগ্ন)' : 'Madinah (Nabawi Zone)'}</option>
                    <option value="DXB">{lang === 'bn' ? 'দুবাই' : 'Dubai'}</option>
                    <option value="KUL">{lang === 'bn' ? 'কুয়ালালামপুর' : 'Kuala Lumpur'}</option>
                    <option value="BKK">{lang === 'bn' ? 'ব্যাংকক' : 'Bangkok'}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hotel-nights"
                    className="block text-[11px] font-bold uppercase tracking-wide text-[var(--muted-foreground)] mb-1"
                  >
                    {lang === 'bn' ? 'রাত সংখ্যা' : 'Nights'}
                  </label>
                  <select
                    id="hotel-nights"
                    value={hotelNights}
                    onChange={(e) => setHotelNights(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-sm font-semibold text-[var(--foreground)]"
                  >
                    {[1, 2, 3, 4, 5, 7, 10, 14].map((n) => (
                      <option key={n} value={n}>
                        {lang === 'bn' ? `${n} রাত` : `${n} Nights`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hotel-guests"
                    className="block text-[11px] font-bold uppercase tracking-wide text-[var(--muted-foreground)] mb-1"
                  >
                    {lang === 'bn' ? 'অতিথি' : 'Guests'}
                  </label>
                  <select
                    id="hotel-guests"
                    value={hotelGuests}
                    onChange={(e) => setHotelGuests(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-sm font-semibold text-[var(--foreground)]"
                  >
                    {[1, 2, 3, 4, 6].map((g) => (
                      <option key={g} value={g}>
                        {lang === 'bn' ? `${g} জন` : `${g} Guests`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleHotels.map((hotel) => {
                  const totalStay =
                    hotel.nightlyRateBDT * hotelNights + adminMarkupBDT;
                  return (
                    <div
                      key={hotel.id}
                      className="rounded-2xl border border-[var(--border-warm)] bg-white overflow-hidden shadow-soft flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-32 w-full bg-[var(--charcoal)]">
                          <Image
                            src={hotel.imageSrc}
                            alt={hotel.name.en}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover"
                          />
                          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full bg-black/65 text-amber-300 text-xs font-bold">
                            <Star className="w-3 h-3 fill-amber-300" />
                            {hotel.stars}-Star
                          </span>
                        </div>
                        <div className="p-4 space-y-2">
                          <div className="text-[11px] font-bold uppercase text-[var(--teal)]">
                            {hotel.city[lang]} · {hotel.distanceLabel[lang]}
                          </div>
                          <h3 className="font-display font-bold text-sm text-[var(--foreground)]">
                            {hotel.name[lang]}
                          </h3>
                          <div className="flex flex-wrap gap-1.5">
                            {hotel.tags.map((tag) => (
                              <span
                                key={tag.en}
                                className="px-2 py-0.5 rounded-full bg-[var(--secondary-cream)] text-[11px] font-medium text-[var(--foreground)]"
                              >
                                {tag[lang]}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="px-4 pb-4 pt-2 border-t border-[var(--border-warm)]/60 flex items-center justify-between gap-2">
                        <div>
                          <div className="font-mono font-extrabold text-base text-[var(--teal-dark)] tabular-nums">
                            ৳{totalStay.toLocaleString()}
                          </div>
                          <div className="text-[11px] text-[var(--muted-foreground)]">
                            {lang === 'bn'
                              ? `${hotelNights} রাত (ডেমো)`
                              : `${hotelNights} nights (Demo)`}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onSelectHotel(hotel, departDate, hotelNights, hotelGuests)
                          }
                          className="px-3.5 py-2 rounded-full text-xs font-bold text-white bg-gradient-teal hover:brightness-110 cursor-pointer whitespace-nowrap"
                        >
                          {lang === 'bn' ? 'রিজার্ভ ডেমো' : 'Reserve'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* VISA TAB */}
          {activeTab === 'visa' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-5 space-y-3">
                <label
                  htmlFor="quick-visa-country"
                  className="block text-xs font-bold uppercase tracking-wide text-[var(--muted-foreground)]"
                >
                  {lang === 'bn' ? 'গন্তব্য দেশ নির্বাচন করুন' : 'Select Visa Country'}
                </label>
                <select
                  id="quick-visa-country"
                  value={selectedVisaId}
                  onChange={(e) => setSelectedVisaId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-sm font-bold text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
                >
                  {COUNTRY_VISA_FEES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.flag} {v.country[lang]} — {v.visaType[lang]}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {lang === 'bn'
                    ? 'মোট ১২টি দেশের প্রসেসিং সময় ও আনুমানিক সার্ভিস ফি যাচাই করুন।'
                    : 'Compare processing timelines and illustrative demo fees across 12 countries.'}
                </p>
              </div>

              <div className="md:col-span-7 rounded-2xl bg-[var(--secondary-cream)] border border-[var(--border-warm)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl" aria-hidden="true">
                      {selectedVisa.flag}
                    </span>
                    <h3 className="font-display font-extrabold text-lg text-[var(--foreground)]">
                      {selectedVisa.country[lang]}
                    </h3>
                  </div>
                  <p className="text-sm font-semibold text-[var(--teal-dark)]">
                    {selectedVisa.visaType[lang]}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted-foreground)] pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[var(--orange)]" />
                      {selectedVisa.processingDays[lang]}
                    </span>
                    <span className="font-mono font-bold text-[var(--foreground)] tabular-nums">
                      ৳{(selectedVisa.startingFeeBDT + adminMarkupBDT).toLocaleString()}+
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onPrefillVisa(
                        `${selectedVisa.country.en} — ${selectedVisa.visaType.en}`
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-sunset shadow-gold cursor-pointer whitespace-nowrap"
                  >
                    <span>{lang === 'bn' ? 'আবেদন শুরু করুন' : 'Apply Visa Inquiry'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href="#visa"
                    className="text-center text-xs font-bold text-[var(--teal-dark)] hover:underline underline-offset-4"
                  >
                    {lang === 'bn' ? 'সব ১২টি দেশ দেখুন →' : 'View all 12 countries →'}
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* PACKAGES TAB */}
          {activeTab === 'packages' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {featuredPackages.map((pkg) => {
                  const displayPrice = pkg.basePriceBDT + adminMarkupBDT;
                  return (
                    <div
                      key={pkg.id}
                      className="rounded-2xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[var(--orange)]/15 text-[var(--orange-dark)]">
                            {pkg.badge[lang]}
                          </span>
                          <span className="text-[11px] font-semibold text-[var(--muted-foreground)]">
                            {pkg.duration[lang]}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-sm text-[var(--foreground)]">
                          {pkg.title[lang]}
                        </h3>
                        <p className="text-xs text-[var(--teal-dark)] font-medium">
                          {pkg.distanceOrRating[lang]}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-warm)]/60">
                        <div className="font-mono font-extrabold text-base text-[var(--teal-dark)] tabular-nums">
                          ৳{displayPrice.toLocaleString()}
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectPackageVoucher(pkg, departDate, 1)}
                          className="px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-teal hover:brightness-110 cursor-pointer whitespace-nowrap"
                        >
                          {lang === 'bn' ? 'ভাউচার ডেমো' : 'Demo Voucher'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                <span>
                  {mode === 'flights'
                    ? lang === 'bn'
                      ? `এছাড়াও ${OPEN_POSITIONS.length}টি দেশের ওয়ার্ক পারমিট প্যাকেজ উপলব্ধ।`
                      : `Plus ${OPEN_POSITIONS.length} overseas work permit hubs available below.`
                    : lang === 'bn'
                      ? 'সব প্যাকেজের মূল্য B2B মার্কআপসহ রিয়েল-টাইমে আপডেট হয়।'
                      : 'All package rates reflect your live B2B markup simulation.'}
                </span>
                <a
                  href="#packages"
                  className="font-bold text-[var(--teal-dark)] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  {lang === 'bn' ? 'সব প্যাকেজ দেখুন →' : 'View all packages →'}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
