export type TripType = 'one-way' | 'round-trip';
export type CabinClass = 'economy' | 'business';
export type FlightSortMode = 'cheapest' | 'fastest' | 'nonstop';

export interface AirportOption {
  code: string;
  cityBn: string;
  cityEn: string;
  countryEn: string;
  airportNameEn: string;
}

export interface DemoFlightOption {
  id: string;
  airline: string;
  airlineCode: string;
  flightNo: string;
  from: string;
  to: string;
  departTime: string;
  arriveTime: string;
  durationMinutes: number;
  stops: number;
  stopCity?: string;
  baggage: string;
  refundable: boolean;
  baseFareBDT: number;
  taxesBDT: number;
  promoBadge?: { bn: string; en: string };
}

export interface FlightSearchQuery {
  from: string;
  to: string;
  departDate: string;
  returnDate?: string;
  tripType: TripType;
  passengers: number;
  cabin: CabinClass;
}

export interface PricedFlightOption extends DemoFlightOption {
  perPaxBaseBDT: number;
  perPaxTaxBDT: number;
  perPaxMarkupBDT: number;
  perPaxTotalBDT: number;
  totalBaseBDT: number;
  totalTaxBDT: number;
  totalMarkupBDT: number;
  grandTotalBDT: number;
}

export interface BookingVoucher {
  pnr: string;
  kind: 'flight' | 'hotel' | 'package';
  title: string;
  subtitle: string;
  travelDate: string;
  passengers: number;
  passengerName: string;
  details: { labelBn: string; labelEn: string; value: string }[];
  baseBDT: number;
  taxBDT: number;
  markupBDT: number;
  totalBDT: number;
  createdAt: string;
}

export const AIRPORT_OPTIONS: AirportOption[] = [
  {
    code: 'DAC',
    cityBn: 'ঢাকা',
    cityEn: 'Dhaka',
    countryEn: 'Bangladesh',
    airportNameEn: 'Hazrat Shahjalal Int’l',
  },
  {
    code: 'CGP',
    cityBn: 'চট্টগ্রাম',
    cityEn: 'Chattogram',
    countryEn: 'Bangladesh',
    airportNameEn: 'Shah Amanat Int’l',
  },
  {
    code: 'CXB',
    cityBn: 'কক্সবাজার',
    cityEn: "Cox's Bazar",
    countryEn: 'Bangladesh',
    airportNameEn: "Cox's Bazar Airport",
  },
  {
    code: 'DXB',
    cityBn: 'দুবাই',
    cityEn: 'Dubai',
    countryEn: 'UAE',
    airportNameEn: 'Dubai Int’l Airport',
  },
  {
    code: 'KUL',
    cityBn: 'কুয়ালালামপুর',
    cityEn: 'Kuala Lumpur',
    countryEn: 'Malaysia',
    airportNameEn: 'KLIA',
  },
  {
    code: 'JED',
    cityBn: 'জেদ্দা',
    cityEn: 'Jeddah',
    countryEn: 'Saudi Arabia',
    airportNameEn: 'King Abdulaziz Int’l',
  },
  {
    code: 'RUH',
    cityBn: 'রিয়াদ',
    cityEn: 'Riyadh',
    countryEn: 'Saudi Arabia',
    airportNameEn: 'King Khalid Int’l',
  },
  {
    code: 'SIN',
    cityBn: 'সিঙ্গাপুর',
    cityEn: 'Singapore',
    countryEn: 'Singapore',
    airportNameEn: 'Changi Airport',
  },
  {
    code: 'BKK',
    cityBn: 'ব্যাংকক',
    cityEn: 'Bangkok',
    countryEn: 'Thailand',
    airportNameEn: 'Suvarnabhumi Airport',
  },
  {
    code: 'LHR',
    cityBn: 'লন্ডন',
    cityEn: 'London',
    countryEn: 'United Kingdom',
    airportNameEn: 'Heathrow Airport',
  },
];

export const DEMO_FLIGHT_INVENTORY: DemoFlightOption[] = [
  {
    id: 'fl-dac-dxb-1',
    airline: 'Biman Bangladesh Airlines',
    airlineCode: 'BG',
    flightNo: 'BG-347',
    from: 'DAC',
    to: 'DXB',
    departTime: '19:15',
    arriveTime: '22:45',
    durationMinutes: 330,
    stops: 0,
    baggage: '30kg + 7kg',
    refundable: true,
    baseFareBDT: 36500,
    taxesBDT: 9800,
    promoBadge: { bn: 'bKash ডেমো ছাড় ৳১,৫০০', en: 'bKash Demo ৳1,500 Off' },
  },
  {
    id: 'fl-dac-dxb-2',
    airline: 'flydubai',
    airlineCode: 'FZ',
    flightNo: 'FZ-524',
    from: 'DAC',
    to: 'DXB',
    departTime: '04:10',
    arriveTime: '07:50',
    durationMinutes: 340,
    stops: 0,
    baggage: '20kg + 7kg',
    refundable: false,
    baseFareBDT: 32800,
    taxesBDT: 8900,
    promoBadge: { bn: 'সেরা সাশ্রয়ী', en: 'Lowest Demo Fare' },
  },
  {
    id: 'fl-dac-dxb-3',
    airline: 'Emirates',
    airlineCode: 'EK',
    flightNo: 'EK-585',
    from: 'DAC',
    to: 'DXB',
    departTime: '01:40',
    arriveTime: '05:10',
    durationMinutes: 330,
    stops: 0,
    baggage: '35kg + 7kg',
    refundable: true,
    baseFareBDT: 48500,
    taxesBDT: 12200,
    promoBadge: { bn: 'ফ্রি সিট সিলেকশন', en: 'Flexible Reissue' },
  },
  {
    id: 'fl-dac-kul-1',
    airline: 'US-Bangla Airlines',
    airlineCode: 'BS',
    flightNo: 'BS-315',
    from: 'DAC',
    to: 'KUL',
    departTime: '08:50',
    arriveTime: '14:40',
    durationMinutes: 230,
    stops: 0,
    baggage: '30kg + 7kg',
    refundable: true,
    baseFareBDT: 21500,
    taxesBDT: 7200,
    promoBadge: { bn: 'সরাসরি ফ্লাইট', en: 'Best Direct' },
  },
  {
    id: 'fl-dac-kul-2',
    airline: 'Malaysia Airlines',
    airlineCode: 'MH',
    flightNo: 'MH-197',
    from: 'DAC',
    to: 'KUL',
    departTime: '00:55',
    arriveTime: '06:45',
    durationMinutes: 230,
    stops: 0,
    baggage: '30kg + 7kg',
    refundable: true,
    baseFareBDT: 24900,
    taxesBDT: 7800,
  },
  {
    id: 'fl-dac-kul-3',
    airline: 'Singapore Airlines',
    airlineCode: 'SQ',
    flightNo: 'SQ-447',
    from: 'DAC',
    to: 'KUL',
    departTime: '23:55',
    arriveTime: '09:10',
    durationMinutes: 435,
    stops: 1,
    stopCity: 'SIN',
    baggage: '30kg + 7kg',
    refundable: false,
    baseFareBDT: 19800,
    taxesBDT: 7100,
    promoBadge: { bn: 'কার্ড ডেমো অফার', en: 'Card Demo Deal' },
  },
  {
    id: 'fl-dac-jed-1',
    airline: 'Saudia Airlines',
    airlineCode: 'SV',
    flightNo: 'SV-809',
    from: 'DAC',
    to: 'JED',
    departTime: '15:20',
    arriveTime: '19:45',
    durationMinutes: 445,
    stops: 0,
    baggage: '46kg + 7kg',
    refundable: true,
    baseFareBDT: 49500,
    taxesBDT: 13800,
    promoBadge: { bn: 'ওমরাহ জনপ্রিয়', en: 'Umrah Popular' },
  },
  {
    id: 'fl-dac-jed-2',
    airline: 'Biman Bangladesh Airlines',
    airlineCode: 'BG',
    flightNo: 'BG-335',
    from: 'DAC',
    to: 'JED',
    departTime: '18:00',
    arriveTime: '22:15',
    durationMinutes: 435,
    stops: 0,
    baggage: '40kg + 7kg',
    refundable: true,
    baseFareBDT: 46800,
    taxesBDT: 12900,
  },
  {
    id: 'fl-dac-ruh-1',
    airline: 'Qatar Airways',
    airlineCode: 'QR',
    flightNo: 'QR-639',
    from: 'DAC',
    to: 'RUH',
    departTime: '04:00',
    arriveTime: '10:35',
    durationMinutes: 575,
    stops: 1,
    stopCity: 'DOH',
    baggage: '35kg + 7kg',
    refundable: true,
    baseFareBDT: 43200,
    taxesBDT: 11800,
  },
  {
    id: 'fl-dac-sin-1',
    airline: 'Singapore Airlines',
    airlineCode: 'SQ',
    flightNo: 'SQ-449',
    from: 'DAC',
    to: 'SIN',
    departTime: '23:50',
    arriveTime: '06:00',
    durationMinutes: 250,
    stops: 0,
    baggage: '30kg + 7kg',
    refundable: true,
    baseFareBDT: 26800,
    taxesBDT: 8200,
  },
  {
    id: 'fl-dac-cxb-1',
    airline: 'US-Bangla Airlines',
    airlineCode: 'BS',
    flightNo: 'BS-143',
    from: 'DAC',
    to: 'CXB',
    departTime: '09:30',
    arriveTime: '10:35',
    durationMinutes: 65,
    stops: 0,
    baggage: '20kg + 7kg',
    refundable: true,
    baseFareBDT: 4600,
    taxesBDT: 1350,
    promoBadge: { bn: 'হলিডে এক্সপ্রেস', en: 'Quick Escape' },
  },
  {
    id: 'fl-dac-bkk-1',
    airline: 'Thai Airways',
    airlineCode: 'TG',
    flightNo: 'TG-322',
    from: 'DAC',
    to: 'BKK',
    departTime: '13:35',
    arriveTime: '17:05',
    durationMinutes: 150,
    stops: 0,
    baggage: '30kg + 7kg',
    refundable: true,
    baseFareBDT: 22400,
    taxesBDT: 6900,
  },
  {
    id: 'fl-dac-lhr-1',
    airline: 'Qatar Airways',
    airlineCode: 'QR',
    flightNo: 'QR-641',
    from: 'DAC',
    to: 'LHR',
    departTime: '10:15',
    arriveTime: '19:40',
    durationMinutes: 925,
    stops: 1,
    stopCity: 'DOH',
    baggage: '35kg + 7kg',
    refundable: true,
    baseFareBDT: 68500,
    taxesBDT: 18900,
  },
];

function synthesizeFallbackFlights(from: string, to: string): DemoFlightOption[] {
  const seed = (from + to)
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const domestic =
    ['DAC', 'CGP', 'CXB'].includes(from) && ['DAC', 'CGP', 'CXB'].includes(to);
  const baseUnit = domestic ? 4200 + (seed % 1600) : 24000 + (seed % 18000);
  const taxUnit = domestic ? 1200 : 7500 + (seed % 4500);
  const durationBase = domestic ? 60 + (seed % 20) : 240 + (seed % 220);

  return [
    {
      id: `syn-${from}-${to}-1`,
      airline: 'US-Bangla Airlines',
      airlineCode: 'BS',
      flightNo: `BS-${210 + (seed % 700)}`,
      from,
      to,
      departTime: '08:45',
      arriveTime: domestic ? '09:50' : '14:15',
      durationMinutes: durationBase,
      stops: 0,
      baggage: domestic ? '20kg + 7kg' : '30kg + 7kg',
      refundable: true,
      baseFareBDT: Math.round(baseUnit),
      taxesBDT: Math.round(taxUnit),
      promoBadge: { bn: 'জনপ্রিয় ডেমো রুট', en: 'Popular Demo Option' },
    },
    {
      id: `syn-${from}-${to}-2`,
      airline: 'Biman Bangladesh Airlines',
      airlineCode: 'BG',
      flightNo: `BG-${110 + (seed % 500)}`,
      from,
      to,
      departTime: '14:20',
      arriveTime: domestic ? '15:30' : '20:40',
      durationMinutes: durationBase + (domestic ? 10 : 55),
      stops: domestic ? 0 : 1,
      stopCity: domestic ? undefined : 'DAC',
      baggage: '30kg + 7kg',
      refundable: true,
      baseFareBDT: Math.round(baseUnit * 0.94),
      taxesBDT: Math.round(taxUnit * 0.96),
      promoBadge: { bn: 'সেরা সাশ্রয়ী', en: 'Cheapest Demo' },
    },
    {
      id: `syn-${from}-${to}-3`,
      airline: 'Qatar Airways',
      airlineCode: 'QR',
      flightNo: `QR-${610 + (seed % 250)}`,
      from,
      to,
      departTime: '22:10',
      arriveTime: domestic ? '23:15' : '06:25',
      durationMinutes: durationBase + (domestic ? 5 : 130),
      stops: domestic ? 0 : 1,
      stopCity: domestic ? undefined : 'DOH',
      baggage: '35kg + 7kg',
      refundable: true,
      baseFareBDT: Math.round(baseUnit * 1.18),
      taxesBDT: Math.round(taxUnit * 1.12),
    },
  ];
}

export function searchAndPriceFlights(
  inventory: DemoFlightOption[],
  query: FlightSearchQuery,
  adminMarkupBDT = 0,
  sortMode: FlightSortMode = 'cheapest',
  airlineFilter = 'all'
): PricedFlightOption[] {
  const from = query.from.trim().toUpperCase();
  const to = query.to.trim().toUpperCase();
  const safePassengers = Math.max(1, Math.min(9, Math.floor(query.passengers || 1)));
  const safeMarkup = Math.max(0, Math.min(15000, Math.round(adminMarkupBDT || 0)));

  const cabinMultiplier = query.cabin === 'business' ? 1.85 : 1;
  const tripMultiplier = query.tripType === 'round-trip' ? 1.85 : 1;

  let matched = inventory.filter((f) => f.from === from && f.to === to);
  if (matched.length < 3) {
    const existingIds = new Set(matched.map((m) => m.id));
    const existingAirlines = new Set(matched.map((m) => m.airline));
    const extras = synthesizeFallbackFlights(from, to).filter(
      (f) => !existingIds.has(f.id) && !existingAirlines.has(f.airline)
    );
    matched = [...matched, ...extras].slice(0, 4);
  }

  let priced: PricedFlightOption[] = matched.map((flight) => {
    const perPaxBaseBDT = Math.round(
      flight.baseFareBDT * cabinMultiplier * tripMultiplier
    );
    const perPaxTaxBDT = Math.round(flight.taxesBDT * tripMultiplier);
    const perPaxMarkupBDT = safeMarkup;
    const perPaxTotalBDT = perPaxBaseBDT + perPaxTaxBDT + perPaxMarkupBDT;

    return {
      ...flight,
      perPaxBaseBDT,
      perPaxTaxBDT,
      perPaxMarkupBDT,
      perPaxTotalBDT,
      totalBaseBDT: perPaxBaseBDT * safePassengers,
      totalTaxBDT: perPaxTaxBDT * safePassengers,
      totalMarkupBDT: perPaxMarkupBDT * safePassengers,
      grandTotalBDT: perPaxTotalBDT * safePassengers,
    };
  });

  if (airlineFilter && airlineFilter !== 'all') {
    priced = priced.filter((f) => f.airline === airlineFilter);
  }

  const sorted = [...priced];
  if (sortMode === 'fastest') {
    sorted.sort((a, b) => a.durationMinutes - b.durationMinutes || a.grandTotalBDT - b.grandTotalBDT);
  } else if (sortMode === 'nonstop') {
    sorted.sort((a, b) => a.stops - b.stops || a.grandTotalBDT - b.grandTotalBDT);
  } else {
    sorted.sort((a, b) => a.grandTotalBDT - b.grandTotalBDT || a.durationMinutes - b.durationMinutes);
  }

  return sorted;
}

export function formatDuration(minutes: number, lang: 'bn' | 'en'): string {
  const safe = Math.max(0, Math.round(minutes));
  const hrs = Math.floor(safe / 60);
  const mins = safe % 60;
  if (lang === 'bn') {
    return `${hrs} ঘণ্টা ${mins} মি.`;
  }
  return `${hrs}h ${mins}m`;
}

export function generateDemoPnr(prefix: string, seq: number): string {
  const safePrefix = (prefix.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3) || 'TRV');
  const safeSeq = Math.max(1, Math.floor(seq));
  const code = String(safeSeq).padStart(2, '0');
  const alpha = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const c1 = alpha[(safeSeq * 7 + 3) % alpha.length];
  const c2 = alpha[(safeSeq * 11 + 5) % alpha.length];
  return `${safePrefix}-${c1}${c2}${code}`;
}

export function buildVoucherSummaryText(
  voucher: BookingVoucher,
  agencyName: string,
  lang: 'bn' | 'en'
): string {
  const lines = [
    `${agencyName} — ${lang === 'bn' ? 'ডেমো ই-টিকিট / ভাউচার' : 'Demo E-Ticket / Voucher'}`,
    `PNR: ${voucher.pnr}`,
    `${lang === 'bn' ? 'বুকিং' : 'Booking'}: ${voucher.title}`,
    `${lang === 'bn' ? 'যাত্রী' : 'Passenger'}: ${voucher.passengerName}`,
    `${lang === 'bn' ? 'তারিখ' : 'Date'}: ${voucher.travelDate} | ${lang === 'bn' ? 'যাত্রী সংখ্যা' : 'Pax'}: ${voucher.passengers}`,
    `${lang === 'bn' ? 'মোট ভাড়া (ডেমো)' : 'Total (Demo)'}: BDT ${voucher.totalBDT.toLocaleString()}`,
    `Base: ${voucher.baseBDT.toLocaleString()} | Tax: ${voucher.taxBDT.toLocaleString()}${
      voucher.markupBDT > 0 ? ` | Agency Fee: ${voucher.markupBDT.toLocaleString()}` : ''
    }`,
    lang === 'bn'
      ? '(নোট: এটি একটি ইন্টারেক্টিভ ডেমো ভাউচার — আসল টিকিট নয়)'
      : '(Note: Illustrative demo voucher — not a live ticket)',
  ];
  return lines.join('\n');
}
