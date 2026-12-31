export type Language = 'bn' | 'en';

export interface LocalizedText {
  bn: string;
  en: string;
}

export type ServiceTarget =
  | 'air-ticket'
  | 'date-change'
  | 'work-visa'
  | 'holiday-package';

export interface ServicePillar {
  id: 'work-permit' | 'air-ticket' | 'visa-holiday';
  icon: 'briefcase' | 'plane' | 'globe';
  status: LocalizedText;
  statusTone: 'orange' | 'teal';
  title: LocalizedText;
  description: LocalizedText;
  metrics: {
    value: LocalizedText;
    label: LocalizedText;
  }[];
  ctaLabel: LocalizedText;
  targetSection?: string;
  serviceType?: ServiceTarget;
}

export interface OpenPosition {
  id: string;
  countryKey: string;
  country: LocalizedText;
  flag: string;
  sectorSummary: LocalizedText;
  roles: LocalizedText[];
  baseSalaryAmount: number;
  baseSalaryCurrency: 'USD' | 'BDT';
  baseSalaryDisplay: LocalizedText;
  overtimeHourlyRateBDT: number;
  vacancies: number;
  processingTime: LocalizedText;
  accommodation: LocalizedText;
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
}

export interface AgencyPromise {
  number: string;
  icon: 'shield' | 'home' | 'badge' | 'zap' | 'clock' | 'headphones';
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProcessStep {
  number: string;
  icon: 'file' | 'users' | 'check' | 'stamp' | 'plane';
  title: LocalizedText;
  description: LocalizedText;
}

export interface VisaStep {
  number: string;
  icon: 'message' | 'folder' | 'send' | 'award';
  title: LocalizedText;
  description: LocalizedText;
}

export interface CountryVisaFee {
  id: string;
  country: LocalizedText;
  flag: string;
  visaType: LocalizedText;
  processingDays: LocalizedText;
  startingFeeBDT: number;
}

export interface MalaysiaChecklistItem {
  id: string;
  stepNumber: string;
  title: LocalizedText;
  description: LocalizedText;
  criticalPreBmet: boolean;
}

export interface TestimonialItem {
  id: string;
  initial: string;
  name: LocalizedText;
  location: LocalizedText;
  service: LocalizedText;
  quote: LocalizedText;
  accentColor: 'teal' | 'orange';
}

export interface GalleryItem {
  id: string;
  category: 'ticketing' | 'work-visa' | 'malaysia-guide' | 'holiday';
  title: LocalizedText;
  subtitle: LocalizedText;
  src: string;
  width: number;
  height: number;
}

export interface TravelGuide {
  id: string;
  category: LocalizedText;
  date: LocalizedText;
  readTime: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText[];
  imageSrc: string;
}

export interface TrackingStage {
  label: LocalizedText;
  completed: boolean;
  current?: boolean;
  dateNote: LocalizedText;
}

export interface DemoTrackingRecord {
  referenceId: string;
  serviceLabel: LocalizedText;
  applicantName: LocalizedText;
  destination: LocalizedText;
  statusLabel: LocalizedText;
  statusTone: 'teal' | 'orange' | 'emerald';
  updatedAt: LocalizedText;
  stages: TrackingStage[];
}

export const AGENCY_INFO = {
  brandName: 'Skyline Tours & Travels',
  brandShort: 'Skyline Tours & Travels',
  brandBn: 'স্কাইলাইন ট্যুরস অ্যান্ড ট্রাভেলস',
  tagline: {
    bn: 'লাইভ ফ্লাইট বুকিং, তারিখ পরিবর্তন, ভিসা প্রসেসিং, হজ-ওমরাহ এবং হলিডে প্যাকেজের জন্য আধুনিক হোয়াইট-লেবেল ট্রাভেল পোর্টাল ডেমো।',
    en: 'Modern white-label travel portal demo for live flight booking, date changes, visa processing, Hajj & Umrah, and curated holiday packages.',
  },
  demoPhoneDisplay: '+880 1700-000000',
  demoEmail: 'demo@skyline-travels.example',
  demoDhakaAddress: {
    bn: 'হাউস ১২, রোড ০৪, ডেমো কমার্শিয়াল জোন, ঢাকা-১০০০ (ডেমো ঠিকানা)',
    en: 'House 12, Road 04, Demo Commercial Zone, Dhaka-1000 (Demo Address)',
  },
  demoBranchAddress: {
    bn: 'সেন্ট্রাল প্লাজা, মেইন রোড (ডেমো শাখা অফিস)',
    en: 'Central Plaza, Main Road (Demo Branch Office)',
  },
  demoLicense: 'ATAB / IATA-0000 (Demo)',
  officeHours: {
    bn: 'শনি – বৃহস্পতিবার, সকাল ৯:৩০ – রাত ৮:৩০',
    en: 'Sat – Thu, 9:30 AM – 8:30 PM',
  },
  showcaseName: 'bistar.digital (বিস্তার ডিজিটাল)',
  showcaseUrl: 'https://bistar.digital/',
  logoSrc: '/assets/showcase/hero-aviation.jpg',
  heroImageSrc: '/assets/showcase/hero-aviation.jpg',
  holidayBannerSrc: '/assets/showcase/travel-holiday.jpg',
  familyFlightBannerSrc: '/assets/showcase/hero-aviation.jpg',
  malaysiaPosterSrc: '/assets/showcase/dest-malaysia-kl.jpg',
};

export const TRUST_CREDENTIALS_DEMO = [
  { id: 'iata', label: 'IATA Accredited', note: { bn: 'ডেমো ব্যাজ', en: 'Demo Badge' } },
  { id: 'atab', label: 'ATAB Member', note: { bn: 'ডেমো ব্যাজ', en: 'Demo Badge' } },
  { id: 'caab', label: 'Civil Aviation', note: { bn: 'অনুমোদিত ডেমো', en: 'Approved Demo' } },
  { id: 'hajj', label: 'Hajj & Umrah License', note: { bn: 'ডেমো ব্যাজ', en: 'Demo Badge' } },
];

export const PAYMENT_METHODS_DEMO = [
  { id: 'bkash', label: 'bKash', accent: '#E2136E' },
  { id: 'nagad', label: 'Nagad', accent: '#F15A24' },
  { id: 'visa', label: 'VISA', accent: '#1A1F71' },
  { id: 'mastercard', label: 'Mastercard', accent: '#EB001B' },
  { id: 'amex', label: 'City Amex', accent: '#006FCF' },
  { id: 'bank', label: 'Bank / NPSB', accent: '#0F766E' },
];

export const TRUST_BAR_ITEMS = [
  {
    id: 'airlines',
    icon: 'plane' as const,
    title: { bn: '১৪+ এয়ারলাইন্স', en: '14+ Partner Airlines' },
    subtitle: { bn: 'অভ্যন্তরীণ ও আন্তর্জাতিক রুট', en: 'Domestic & Global Routes' },
  },
  {
    id: 'bmet',
    icon: 'shield' as const,
    title: { bn: 'BMET ২০২৬ গাইড', en: 'BMET 2026 Ready' },
    subtitle: { bn: 'প্রাক-মেডিকেল চেকলিস্ট ও সহায়তা', en: 'Pre-Medical Checklist Guide' },
  },
  {
    id: 'all-in-one',
    icon: 'layers' as const,
    title: { bn: 'টিকিট · ভিসা · ওয়ার্ক পারমিট', en: 'Tickets · Visas · Permits' },
    subtitle: { bn: 'এক প্ল্যাটফর্মে সব ভ্রমণ সেবা', en: 'All Travel Needs Together' },
  },
  {
    id: 'tracker',
    icon: 'search' as const,
    title: { bn: 'লাইভ বুকিং ট্র্যাকার', en: 'Live Booking Tracker' },
    subtitle: { bn: 'ডেমো রেফারেন্সে তাৎক্ষণিক যাচাই', en: 'Instant Demo Status Lookup' },
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'work-permit',
    icon: 'briefcase',
    status: { bn: 'চলমান', en: 'Active' },
    statusTone: 'orange',
    title: { bn: 'ওভারসিজ ওয়ার্ক পারমিট', en: 'Overseas Work Permits' },
    description: {
      bn: 'লাউস, ভিয়েতনাম, মালয়েশিয়া, মধ্যপ্রাচ্য ও ইউরোপে ফ্যাক্টরি, কনস্ট্রাকশন ও হসপিটালিটি খাতে যাচাইকৃত ওয়ার্ক পারমিট নির্দেশনা।',
      en: 'Guided work permit programs across Laos, Vietnam, Malaysia, Middle East, and Europe for factory, construction, and hospitality roles.',
    },
    metrics: [
      { value: { bn: '$৪০০–৬৮০', en: '$400–680' }, label: { bn: 'মাসিক বেতন*', en: 'Monthly Pay*' } },
      { value: { bn: '৩০–৯০ দিন', en: '30–90 Days' }, label: { bn: 'প্রসেসিং সময়', en: 'Processing' } },
      { value: { bn: '৮টি দেশ', en: '8 Countries' }, label: { bn: 'সক্রিয় রুট', en: 'Active Hubs' } },
    ],
    ctaLabel: { bn: 'ওপেন পজিশন দেখুন', en: 'View Open Positions' },
    targetSection: 'positions',
  },
  {
    id: 'air-ticket',
    icon: 'plane',
    status: { bn: 'উপলব্ধ', en: 'Available' },
    statusTone: 'teal',
    title: { bn: 'এয়ার টিকেট ও তারিখ পরিবর্তন', en: 'Air Tickets & Date Change' },
    description: {
      bn: 'এমিরেটস, কাতার, বিমান বাংলাদেশ, ইউএস-বাংলা, সৌদিয়াসহ ১৪টির বেশি এয়ারলাইন্সের নতুন টিকিট বুকিং এবং মেয়াদ কমানো বা বাড়ানোর সেবা।',
      en: 'New bookings and flexible flight date changes or validity extensions across Emirates, Qatar, Biman, US-Bangla, Saudia, and 14+ airlines.',
    },
    metrics: [
      { value: { bn: '১৪+', en: '14+' }, label: { bn: 'এয়ারলাইন্স', en: 'Airlines' } },
      { value: { bn: '৳৫,৫০০+', en: '৳5,500+' }, label: { bn: 'অভ্যন্তরীণ শুরু*', en: 'Domestic*' } },
      { value: { bn: '২৪ ঘণ্টা', en: 'Fast Desk' }, label: { bn: 'তারিখ পরিবর্তন', en: 'Date Reissue' } },
    ],
    ctaLabel: { bn: 'টিকিট বুকিং করুন', en: 'Book Air Ticket' },
    serviceType: 'air-ticket',
  },
  {
    id: 'visa-holiday',
    icon: 'globe',
    status: { bn: 'উপলব্ধ', en: 'Available' },
    statusTone: 'teal',
    title: { bn: 'ভিসা প্রসেসিং ও হলিডে প্যাকেজ', en: 'Visa & Holiday Packages' },
    description: {
      bn: 'মালয়েশিয়া ২০২৬ BMET ডকুমেন্ট প্রস্তুতি, ভিজিট/ট্যুরিস্ট ভিসা ফাইল প্রসেসিং, হোটেল রিজার্ভেশন এবং কাস্টম ফ্যামিলি ট্যুর প্যাকেজ।',
      en: 'Malaysia 2026 BMET pre-medical file verification, tourist visa processing, hotel reservations, and custom family holiday itineraries.',
    },
    metrics: [
      { value: { bn: '১২টি দেশ', en: '12 Nations' }, label: { bn: 'ভিসা সহায়তা', en: 'Visa Support' } },
      { value: { bn: '৳৪,৫০০+', en: '৳4,500+' }, label: { bn: 'শুরু ফি*', en: 'Starts At*' } },
      { value: { bn: '৮ ধাপ', en: '8 Steps' }, label: { bn: 'BMET চেকলিস্ট', en: 'BMET Guide' } },
    ],
    ctaLabel: { bn: 'ভিসা ফি দেখুন', en: 'Explore Visa Fees' },
    targetSection: 'visa',
  },
];

export const OPEN_POSITIONS: OpenPosition[] = [
  {
    id: 'laos',
    countryKey: 'laos',
    country: { bn: 'লাউস', en: 'Laos' },
    flag: '🇱🇦',
    sectorSummary: { bn: 'প্যাকেজিং ফ্যাক্টরি ও কনস্ট্রাকশন', en: 'Packaging Factory & Construction' },
    roles: [
      { bn: 'প্যাকেজিং ফ্যাক্টরি ওয়ার্কার', en: 'Packaging Factory Worker' },
      { bn: 'কনস্ট্রাকশন ওয়ার্কার', en: 'Construction Worker' },
    ],
    baseSalaryAmount: 400,
    baseSalaryCurrency: 'USD',
    baseSalaryDisplay: { bn: '৪০০ USD / মাস (~৳৪৮,০০০)', en: '400 USD / mo (~৳48,000)' },
    overtimeHourlyRateBDT: 260,
    vacancies: 32,
    processingTime: { bn: '৩০–৪৫ দিন', en: '30–45 Days' },
    accommodation: { bn: 'থাকা ও খাওয়া কোম্পানী বহন করবে', en: 'Free Food & Accommodation' },
    imageSrc: '/assets/showcase/dest-laos-vietnam.jpg',
    imageAlt: 'Southeast Asia industrial city skyline representing Laos work permits',
    featured: true,
  },
  {
    id: 'vietnam',
    countryKey: 'vietnam',
    country: { bn: 'ভিয়েতনাম', en: 'Vietnam' },
    flag: '🇻🇳',
    sectorSummary: { bn: 'ফ্যাক্টরি ও কনস্ট্রাকশন ওয়ার্কার', en: 'Factory & Construction Worker' },
    roles: [
      { bn: 'ফ্যাক্টরি ওয়ার্কার', en: 'Factory Worker' },
      { bn: 'কনস্ট্রাকশন ওয়ার্কার', en: 'Construction Worker' },
    ],
    baseSalaryAmount: 45000,
    baseSalaryCurrency: 'BDT',
    baseSalaryDisplay: { bn: '৳৪৫,০০০ / মাস', en: '৳45,000 / mo' },
    overtimeHourlyRateBDT: 240,
    vacancies: 28,
    processingTime: { bn: '৩৫–৫০ দিন', en: '35–50 Days' },
    accommodation: { bn: 'কোম্পানি আবাসন ও ওভারটাইম সুবিধা', en: 'Company Housing & OT Facility' },
    imageSrc: '/assets/showcase/dest-laos-vietnam.jpg',
    imageAlt: 'Modern Ho Chi Minh City skyline representing Vietnam work permits',
    featured: true,
  },
  {
    id: 'malaysia',
    countryKey: 'malaysia',
    country: { bn: 'মালয়েশিয়া', en: 'Malaysia' },
    flag: '🇲🇾',
    sectorSummary: { bn: 'ম্যানুফ্যাকচারিং ও প্ল্যান্টেশন', en: 'Manufacturing & Plantation' },
    roles: [
      { bn: 'ম্যানুফ্যাকচারিং অপারেটর', en: 'Manufacturing Operator' },
      { bn: 'প্ল্যান্টেশন ও প্যাকেজিং', en: 'Plantation & Packaging' },
    ],
    baseSalaryAmount: 52000,
    baseSalaryCurrency: 'BDT',
    baseSalaryDisplay: { bn: '৳৫২,০০০ / মাস (আনুমানিক)', en: '৳52,000 / mo (est.)' },
    overtimeHourlyRateBDT: 280,
    vacancies: 40,
    processingTime: { bn: '৪৫–৭৫ দিন', en: '45–75 Days' },
    accommodation: { bn: 'BMET ২০২৬ প্রাক-মেডিকেল বাধ্যতামূলক', en: 'BMET 2026 Pre-Medical Required' },
    imageSrc: '/assets/showcase/dest-malaysia-kl.jpg',
    imageAlt: 'Kuala Lumpur twilight skyline representing Malaysia opportunities',
    featured: true,
  },
  {
    id: 'saudi',
    countryKey: 'saudi',
    country: { bn: 'সৌদি আরব', en: 'Saudi Arabia' },
    flag: '🇸🇦',
    sectorSummary: { bn: 'লজিস্টিকস ও হসপিটালিটি', en: 'Logistics & Hospitality' },
    roles: [
      { bn: 'ওয়্যারহাউস অ্যাসিস্ট্যান্ট', en: 'Warehouse Assistant' },
      { bn: 'হোটেল ও ক্যাটারিং স্টাফ', en: 'Hotel & Catering Staff' },
    ],
    baseSalaryAmount: 480,
    baseSalaryCurrency: 'USD',
    baseSalaryDisplay: { bn: '৪৮০ USD / মাস (~৳৫৭,৬০০)', en: '480 USD / mo (~৳57,600)' },
    overtimeHourlyRateBDT: 270,
    vacancies: 24,
    processingTime: { bn: '৪০–৬০ দিন', en: '40–60 Days' },
    accommodation: { bn: 'আবাসন ও মেডিকেল ইন্স্যুরেন্স', en: 'Housing & Medical Insurance' },
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
    imageAlt: 'Modern Arabian Gulf skyline representing Saudi Arabia roles',
  },
  {
    id: 'dubai',
    countryKey: 'dubai',
    country: { bn: 'দুবাই (UAE)', en: 'Dubai (UAE)' },
    flag: '🇦🇪',
    sectorSummary: { bn: 'কনস্ট্রাকশন ও রিটেইল সাপোর্ট', en: 'Construction & Retail Support' },
    roles: [
      { bn: 'কনস্ট্রাকশন টেকনিশিয়ান', en: 'Construction Technician' },
      { bn: 'রিটেইল ডেলিভারি অ্যাসোসিয়েট', en: 'Retail Delivery Associate' },
    ],
    baseSalaryAmount: 500,
    baseSalaryCurrency: 'USD',
    baseSalaryDisplay: { bn: '৫০০ USD / মাস (~৳৬০,০০০)', en: '500 USD / mo (~৳60,000)' },
    overtimeHourlyRateBDT: 290,
    vacancies: 20,
    processingTime: { bn: '৩০–৪৫ দিন', en: '30–45 Days' },
    accommodation: { bn: 'ট্রান্সপোর্ট ও কোম্পানি বাসস্থান', en: 'Transport & Shared Housing' },
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
    imageAlt: 'Dubai Marina skyline at golden hour',
  },
  {
    id: 'singapore',
    countryKey: 'singapore',
    country: { bn: 'সিঙ্গাপুর', en: 'Singapore' },
    flag: '🇸🇬',
    sectorSummary: { bn: 'মেরিন ইঞ্জিনিয়ারিং ও টেক', en: 'Marine Engineering & Tech' },
    roles: [
      { bn: 'মেরিন ওয়েল্ডার / ফিটার', en: 'Marine Welder / Fitter' },
      { bn: 'ইলেকট্রিক্যাল টেকনিশিয়ান', en: 'Electrical Technician' },
    ],
    baseSalaryAmount: 650,
    baseSalaryCurrency: 'USD',
    baseSalaryDisplay: { bn: '৬৫০ USD / মাস (~৳৭৮,০০০)', en: '650 USD / mo (~৳78,000)' },
    overtimeHourlyRateBDT: 380,
    vacancies: 16,
    processingTime: { bn: '৬০–৯০ দিন', en: '60–90 Days' },
    accommodation: { bn: 'দক্ষতা সনদ ও ট্রেড টেস্ট প্রযোজ্য', en: 'Skill Certificate & Trade Test' },
    imageSrc: '/assets/showcase/dest-singapore-europe.jpg',
    imageAlt: 'Singapore Marina Bay waterfront financial skyline at twilight',
  },
  {
    id: 'qatar',
    countryKey: 'qatar',
    country: { bn: 'কাতার', en: 'Qatar' },
    flag: '🇶🇦',
    sectorSummary: { bn: 'ফ্যাসিলিটি ও ড্রাইভিং', en: 'Facility & Driving' },
    roles: [
      { bn: 'ফ্যাসিলিটি মেইনটেন্যান্স', en: 'Facility Maintenance' },
      { bn: 'ডেলিভারি ড্রাইভার', en: 'Delivery Driver' },
    ],
    baseSalaryAmount: 460,
    baseSalaryCurrency: 'USD',
    baseSalaryDisplay: { bn: '৪৬০ USD / মাস (~৳৫৫,২০০)', en: '460 USD / mo (~৳55,200)' },
    overtimeHourlyRateBDT: 265,
    vacancies: 14,
    processingTime: { bn: '৪০–৬০ দিন', en: '40–60 Days' },
    accommodation: { bn: 'কোম্পানি বাসস্থান ও পরিবহন', en: 'Company Housing & Transport' },
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
    imageAlt: 'Gulf urban skyline representing Qatar career opportunities',
  },
  {
    id: 'romania',
    countryKey: 'romania',
    country: { bn: 'রোমানিয়া', en: 'Romania' },
    flag: '🇷🇴',
    sectorSummary: { bn: 'ওয়্যারহাউস ও ফুড ফ্যাক্টরি', en: 'Warehouse & Food Factory' },
    roles: [
      { bn: 'ওয়্যারহাউস প্যাকার', en: 'Warehouse Packer' },
      { bn: 'ফুড প্রসেসিং ওয়ার্কার', en: 'Food Processing Worker' },
    ],
    baseSalaryAmount: 680,
    baseSalaryCurrency: 'USD',
    baseSalaryDisplay: { bn: '৬৮০ USD / মাস (~৳৮১,৬০০)', en: '680 USD / mo (~৳81,600)' },
    overtimeHourlyRateBDT: 390,
    vacancies: 18,
    processingTime: { bn: '৭৫–১২০ দিন', en: '75–120 Days' },
    accommodation: { bn: 'ইউরোপীয় ওয়ার্ক পারমিট ও বাসস্থান', en: 'EU Work Permit & Housing' },
    imageSrc: '/assets/showcase/dest-singapore-europe.jpg',
    imageAlt: 'International city skyline representing Romania work permits',
  },
];

export const AGENCY_PROMISES: AgencyPromise[] = [
  {
    number: '01',
    icon: 'shield',
    title: { bn: 'স্বচ্ছ ও BMET গাইডেড প্রসেস', en: 'Transparent & BMET-Guided' },
    description: {
      bn: 'প্রতিটি আবেদনের আগে পাসপোর্ট, ব্যাংক তথ্য ও BMET নিবন্ধনের নির্ভুল চেকলিস্ট অনুসরণ করা হয়।',
      en: 'Every overseas file follows strict passport, bank-account, and BMET registration checklists before medicals.',
    },
  },
  {
    number: '02',
    icon: 'home',
    title: { bn: 'আবাসন ও খাবারের স্পষ্ট শর্ত', en: 'Clear Food & Stay Terms' },
    description: {
      bn: 'লাউস ও ভিয়েতনামসহ প্রতিটি অফারে বাসস্থান ও খাবারের সুবিধা আগেই লিখিতভাবে জানানো হয়।',
      en: 'Accommodation and meal arrangements are documented transparently before confirming any work permit package.',
    },
  },
  {
    number: '03',
    icon: 'badge',
    title: { bn: 'নবায়নযোগ্য ওয়ার্ক পারমিট', en: 'Renewable Work Permits' },
    description: {
      bn: 'দীর্ঘমেয়াদী কর্মসংস্থানের লক্ষ্যে নবায়নযোগ্য চুক্তি ও নির্ভরযোগ্য নিয়োগদাতাদের সাথে কাজ করা হয়।',
      en: 'Placements focus on renewable employment contracts with clear role and duty-hour expectations.',
    },
  },
  {
    number: '04',
    icon: 'zap',
    title: { bn: 'দ্রুত টিকিট বুকিং ও তারিখ পরিবর্তন', en: 'Fast Ticketing & Reissue' },
    description: {
      bn: 'জরুরী প্রবাসী ফ্লাইট বুকিং, রিটার্ন টিকিটের মেয়াদ কমানো বা বাড়ানোয় অগ্রাধিকারমূলক সাপোর্ট।',
      en: 'Priority handling for urgent outbound fares, return date extensions, and itinerary updates across 14+ airlines.',
    },
  },
  {
    number: '05',
    icon: 'clock',
    title: { bn: '৯ ঘণ্টা ডিউটি + ওভারটাইম', en: 'Standard Shift + Overtime' },
    description: {
      bn: 'ওভারটাইম ক্যালকুলেটরের মাধ্যমে আগে থেকেই সম্ভাব্য মাসিক মোট আয়ের স্বচ্ছ ধারণা পাওয়া যায়।',
      en: 'Built-in overtime estimator helps applicants calculate expected monthly take-home pay upfront.',
    },
  },
  {
    number: '06',
    icon: 'headphones',
    title: { bn: 'প্রি-ডিপারচার সম্পূর্ণ সাপোর্ট', en: 'End-to-End Travel Support' },
    description: {
      bn: 'ডকুমেন্ট প্রস্তুত, এয়ারপোর্ট গাইডলাইন, হোটেল বুকিং ও ভ্রমণ পরবর্তী সহায়তায় এক ছাদের নিচে সেবা।',
      en: 'Single desk support from paperwork verification and flight issuance through hotel and holiday guidance.',
    },
  },
];

export const APPLICATION_STEPS: ProcessStep[] = [
  {
    number: '1',
    icon: 'file',
    title: { bn: 'ডকুমেন্ট জমা', en: 'Submit Documents' },
    description: {
      bn: 'পাসপোর্ট, NID ও প্রয়োজনীয় ছবি প্রস্তুত করে প্রাথমিক যাচাই সম্পন্ন করুন।',
      en: 'Prepare passport, NID, and studio photos for initial eligibility review.',
    },
  },
  {
    number: '2',
    icon: 'users',
    title: { bn: 'পরামর্শ ও ইন্টারভিউ', en: 'Consultation & Briefing' },
    description: {
      bn: 'বেতন, কাজের ধরন ও দেশভিত্তিক নিয়মকানুন সম্পর্কে বিস্তারিত ব্রিফিং।',
      en: 'Review role requirements, salary structure, and destination guidelines.',
    },
  },
  {
    number: '3',
    icon: 'check',
    title: { bn: 'ফাইল ও BMET যাচাই', en: 'File & BMET Verification' },
    description: {
      bn: 'ব্যাংক তথ্য, নমিনি ও মেডিকেল-পূর্ব নিবন্ধন ধাপে ধাপে নিশ্চিতকরণ।',
      en: 'Complete bank, nominee, and pre-medical BMET registration steps.',
    },
  },
  {
    number: '4',
    icon: 'stamp',
    title: { bn: 'ভিসা প্রসেসিং', en: 'Visa Processing' },
    description: {
      bn: 'অনলাইন ট্র্যাকিং আইডি দিয়ে আবেদনের প্রতিটি ধাপ সহজেই পর্যবেক্ষণ করুন।',
      en: 'Monitor every processing milestone using your STA tracking reference.',
    },
  },
  {
    number: '5',
    icon: 'plane',
    title: { bn: 'টিকিট ও বিদেশ যাত্রা', en: 'Ticket & Departure' },
    description: {
      bn: 'সাশ্রয়ী এয়ার টিকিট ও ফ্লাইট নির্দেশনা নিয়ে নিশ্চিন্তে যাত্রা শুরু করুন।',
      en: 'Fly out with confirmed airline ticketing and pre-departure briefing.',
    },
  },
];

export const VISA_PROCESS_STEPS: VisaStep[] = [
  {
    number: '01',
    icon: 'message',
    title: { bn: 'পরামর্শ', en: 'Consultation' },
    description: {
      bn: 'ভ্রমণ বা কাজের উদ্দেশ্য অনুযায়ী সঠিক ভিসা ক্যাটাগরি নির্বাচন।',
      en: 'Choose the right visa category tailored to your travel or career goal.',
    },
  },
  {
    number: '02',
    icon: 'folder',
    title: { bn: 'ডকুমেন্টেশন', en: 'Documentation' },
    description: {
      bn: 'ব্যাংক স্টেটমেন্ট, ছবি, এনওসি ও পাসপোর্ট ফাইল সাজানো।',
      en: 'Organize passport copies, matte photos, bank records, and supporting papers.',
    },
  },
  {
    number: '03',
    icon: 'send',
    title: { bn: 'জমাদান ও ট্র্যাকিং', en: 'Submission & Tracking' },
    description: {
      bn: 'ভিসা আবেদন জমা দিয়ে লাইভ ডেমো রেফারেন্সে অগ্রগতি দেখুন।',
      en: 'Submit your file and monitor live status milestones by tracking code.',
    },
  },
  {
    number: '04',
    icon: 'award',
    title: { bn: 'অনুমোদন ও টিকিট', en: 'Approval & Ticketing' },
    description: {
      bn: 'ভিসা প্রাপ্তির পর সাথে সাথেই পছন্দের এয়ারলাইন্সে ফ্লাইট নিশ্চিতকরণ।',
      en: 'Lock in preferred flights and date-change protection upon approval.',
    },
  },
];

export const COUNTRY_VISA_FEES: CountryVisaFee[] = [
  {
    id: 'my-visa',
    country: { bn: 'মালয়েশিয়া', en: 'Malaysia' },
    flag: '🇲🇾',
    visaType: { bn: 'ই-ভিসা / BMET ফাইল', en: 'e-Visa / BMET File' },
    processingDays: { bn: '৭–১০ কর্মদিবস', en: '7–10 Work Days' },
    startingFeeBDT: 6500,
  },
  {
    id: 'th-visa',
    country: { bn: 'থাইল্যান্ড', en: 'Thailand' },
    flag: '🇹🇭',
    visaType: { bn: 'ট্যুরিস্ট ভিসা', en: 'Tourist Visa' },
    processingDays: { bn: '৭–১২ কর্মদিবস', en: '7–12 Work Days' },
    startingFeeBDT: 5800,
  },
  {
    id: 'sg-visa',
    country: { bn: 'সিঙ্গাপুর', en: 'Singapore' },
    flag: '🇸🇬',
    visaType: { bn: 'ই-ভিসা প্রসেসিং', en: 'e-Visa Processing' },
    processingDays: { bn: '৫–৮ কর্মদিবস', en: '5–8 Work Days' },
    startingFeeBDT: 6000,
  },
  {
    id: 'ae-visa',
    country: { bn: 'দুবাই (UAE)', en: 'Dubai (UAE)' },
    flag: '🇦🇪',
    visaType: { bn: '৩০ দিন ভিজিট ভিসা', en: '30-Day Visit Visa' },
    processingDays: { bn: '৩–৭ কর্মদিবস', en: '3–7 Work Days' },
    startingFeeBDT: 14500,
  },
  {
    id: 'vn-visa',
    country: { bn: 'ভিয়েতনাম', en: 'Vietnam' },
    flag: '🇻🇳',
    visaType: { bn: 'ই-ভিসা / ওয়ার্ক সাপোর্ট', en: 'e-Visa / Work Support' },
    processingDays: { bn: '৭–১০ কর্মদিবস', en: '7–10 Work Days' },
    startingFeeBDT: 7500,
  },
  {
    id: 'la-visa',
    country: { bn: 'লাউস', en: 'Laos' },
    flag: '🇱🇦',
    visaType: { bn: 'ভিসা ও ওয়ার্ক ফাইল', en: 'Visa & Work File' },
    processingDays: { bn: '১০–১৫ কর্মদিবস', en: '10–15 Work Days' },
    startingFeeBDT: 8500,
  },
  {
    id: 'sa-visa',
    country: { bn: 'সৌদি আরব', en: 'Saudi Arabia' },
    flag: '🇸🇦',
    visaType: { bn: 'ভিজিট / ওমরাহ সাপোর্ট', en: 'Visit / Umrah Support' },
    processingDays: { bn: '৭–১৪ কর্মদিবস', en: '7–14 Work Days' },
    startingFeeBDT: 18500,
  },
  {
    id: 'qa-visa',
    country: { bn: 'কাতার', en: 'Qatar' },
    flag: '🇶🇦',
    visaType: { bn: 'হায়া / ভিজিট ভিসা', en: 'Hayya / Visit Visa' },
    processingDays: { bn: '৭–১০ কর্মদিবস', en: '7–10 Work Days' },
    startingFeeBDT: 9000,
  },
  {
    id: 'in-visa',
    country: { bn: 'ভারত', en: 'India' },
    flag: '🇮🇳',
    visaType: { bn: 'ফাইল প্রসেসিং ও স্লট', en: 'File Prep & Slot' },
    processingDays: { bn: '১০–২০ কর্মদিবস', en: '10–20 Work Days' },
    startingFeeBDT: 4500,
  },
  {
    id: 'cn-visa',
    country: { bn: 'চীন', en: 'China' },
    flag: '🇨🇳',
    visaType: { bn: 'বিজনেস ও ট্যুরিস্ট', en: 'Business & Tourist' },
    processingDays: { bn: '১০–১৫ কর্মদিবস', en: '10–15 Work Days' },
    startingFeeBDT: 12000,
  },
  {
    id: 'tr-visa',
    country: { bn: 'তুরস্ক', en: 'Turkey' },
    flag: '🇹🇷',
    visaType: { bn: 'স্টিকার ফাইল সহায়তা', en: 'Sticker File Support' },
    processingDays: { bn: '১৫–২১ কর্মদিবস', en: '15–21 Work Days' },
    startingFeeBDT: 16500,
  },
  {
    id: 'uk-visa',
    country: { bn: 'যুক্তরাজ্য (UK)', en: 'United Kingdom' },
    flag: '🇬🇧',
    visaType: { bn: 'ভিজিট ভিসা কনসালটেন্সি', en: 'Visit Visa File Prep' },
    processingDays: { bn: '১৫–৩০ কর্মদিবস', en: '15–30 Work Days' },
    startingFeeBDT: 25000,
  },
];

export const MALAYSIA_2026_CHECKLIST: MalaysiaChecklistItem[] = [
  {
    id: 'passport',
    stepNumber: '01',
    title: {
      bn: 'অরিজিনাল পাসপোর্ট (কমপক্ষে ২৪ মাস মেয়াদ)',
      en: 'Original Passport (24+ Months Validity)',
    },
    description: {
      bn: 'পাসপোর্টের মেয়াদ কমপক্ষে ২৪ মাস থাকতে হবে। ২ বছরের কম মেয়াদ থাকলে দ্রুত পাসপোর্ট রিনিউ করে নিন।',
      en: 'Passport must have at least 24 months validity remaining. Renew immediately if validity is below 2 years.',
    },
    criticalPreBmet: true,
  },
  {
    id: 'photos',
    stepNumber: '02',
    title: {
      bn: 'ছবি (৩৫×৪৫ সাইজ, সাদা ব্যাকগ্রাউন্ড, ম্যাট পেপার)',
      en: '6 Copies Studio Photos (35×45mm Matte)',
    },
    description: {
      bn: 'পাসপোর্ট সাইজ ৩৫×৪৫ সাইজের সাদা ব্যাকগ্রাউন্ডের ৬ কপি ছবি ভালো স্টুডিও থেকে ম্যাট পেপারে প্রিন্ট করতে হবে।',
      en: '6 copies of 35×45mm passport-size photos on a pure white background printed on matte paper.',
    },
    criticalPreBmet: true,
  },
  {
    id: 'age',
    stepNumber: '03',
    title: {
      bn: 'বয়সসীমা যাচাই (১৮ থেকে ৪৫ বছর)',
      en: 'Age Eligibility Verification (18–45 Years)',
    },
    description: {
      bn: 'মালয়েশিয়াগামী যাত্রীদের বয়সসীমা ১৮ থেকে ৪৫ বছর (কোম্পানি ও কাজের ধরন ভেদে কিছুটা ভিন্ন হতে পারে)।',
      en: 'Standard age bracket is 18 to 45 years (specific employer limits may vary by sector).',
    },
    criticalPreBmet: false,
  },
  {
    id: 'bank-account',
    stepNumber: '04',
    title: {
      bn: 'নিজস্ব ব্যাংক অ্যাকাউন্ট (পাসপোর্টের সাথে মিল)',
      en: 'Personal Bank Account (Matching Passport)',
    },
    description: {
      bn: 'যাত্রীর নিজস্ব ব্যাংক অ্যাকাউন্ট থাকা বাধ্যতামূলক এবং পাসপোর্টের তথ্যের সাথে ব্যাংক অ্যাকাউন্টের তথ্য হুবহু মিল থাকতে হবে।',
      en: 'Mandatory personal bank account where name spelling and details exactly match the passport.',
    },
    criticalPreBmet: true,
  },
  {
    id: 'bank-nominee',
    stepNumber: '05',
    title: {
      bn: 'ব্যাংকের নমিনি তথ্য (মা/ভাই/বোন/স্ত্রী)',
      en: 'Bank Nominee Information & ID',
    },
    description: {
      bn: 'ব্যাংকের নমিনি তথ্য দেওয়া বাধ্যতামূলক (নমিনির নাম, ঠিকানা, মোবাইল নম্বর এবং যাত্রীর সাথে সম্পর্ক)।',
      en: 'Complete nominee details (Name, Address, Mobile Number, Relationship) for Mother, Sibling, or Spouse.',
    },
    criticalPreBmet: true,
  },
  {
    id: 'nid-birth',
    stepNumber: '06',
    title: {
      bn: 'ভোটার আইডি/জন্মনিবন্ধন ও পিতা-মাতার আইডি কপি',
      en: "NID / Birth Certificate + Parents' NID Copies",
    },
    description: {
      bn: 'যাত্রীর নিজের ভোটার আইডি কার্ড/জন্মনিবন্ধনের ফটোকপি এবং বাবা-মায়ের ভোটার আইডি কার্ডের ফটোকপি লাগবে।',
      en: "Photocopy of passenger's Voter ID (NID) or Birth Registration, plus both parents' NID photocopies.",
    },
    criticalPreBmet: true,
  },
  {
    id: 'mobile-numbers',
    stepNumber: '07',
    title: {
      bn: 'সক্রিয় মোবাইল নম্বর ও পরিবারের ৩টি নম্বর',
      en: 'Active Personal SIM + 3 Family Numbers',
    },
    description: {
      bn: 'যাত্রীর নিজের সক্রিয় মোবাইল নম্বর (ফ্লাইটের পূর্ববর্তী সময় পর্যন্ত সক্রিয় রাখতে হবে) এবং পরিবারের ৩টি মোবাইল নম্বর।',
      en: "Passenger's own active SIM (keep active until departure) plus 3 active family contact numbers.",
    },
    criticalPreBmet: true,
  },
  {
    id: 'bmet',
    stepNumber: '08',
    title: {
      bn: 'BMET রেজিস্ট্রেশন (মেডিকেল করার পূর্বে বাধ্যতামূলক)',
      en: 'BMET Registration (Before Medical Exam)',
    },
    description: {
      bn: 'মেডিকেল করার পূর্বে নিজ জেলার কর্মসংস্থান অফিস বা নিকটস্থ কেন্দ্রে মালয়েশিয়া সিলেক্ট করে BMET রেজিস্ট্রেশন সম্পন্ন করা বাধ্যতামূলক।',
      en: 'Complete BMET registration with Malaysia selected as destination before scheduling medical exams.',
    },
    criticalPreBmet: true,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    initial: 'র',
    name: { bn: 'রাশেদ আহমেদ (ডেমো)', en: 'Rashed Ahmed (Demo)' },
    location: { bn: 'ঢাকা', en: 'Dhaka' },
    service: { bn: 'আন্তর্জাতিক ফ্লাইট বুকিং', en: 'International Flight Booking' },
    quote: {
      bn: 'একই স্ক্রিনে ভাড়া, ব্যাগেজ ও রিফান্ড পলিসি দেখে সাথে সাথেই বুকিং করতে পেরেছি। ডেমো ভাউচার ও ট্র্যাকিং সিস্টেম দারুণ পরিষ্কার।',
      en: 'Seeing transparent fares, baggage rules, and refund tags on one screen made booking effortless. The instant voucher and tracker inspire real confidence.',
    },
    accentColor: 'teal',
  },
  {
    id: 't2',
    initial: 'স',
    name: { bn: 'সানজিদা রহমান (ডেমো)', en: 'Sanjida Rahman (Demo)' },
    location: { bn: 'চট্টগ্রাম', en: 'Chattogram' },
    service: { bn: 'এয়ার টিকেট তারিখ পরিবর্তন', en: 'Ticket Date Change' },
    quote: {
      bn: 'জরুরি প্রয়োজনে রিটার্ন ফ্লাইটের তারিখ বদলাতে হয়েছিল। খুব দ্রুত নতুন তারিখ ও রি-ইস্যু কনফার্মেশন হাতে পেয়েছি।',
      en: 'I urgently needed to extend my return ticket validity. The desk confirmed the updated schedule swiftly with clear fare breakdown.',
    },
    accentColor: 'orange',
  },
  {
    id: 't3',
    initial: 'ম',
    name: { bn: 'মোহাম্মদ হাসান (ডেমো)', en: 'Mohammad Hasan (Demo)' },
    location: { bn: 'সিলেট', en: 'Sylhet' },
    service: { bn: 'ওমরাহ / ভিসা গাইডলাইন', en: 'Umrah / Visa Guidance' },
    quote: {
      bn: 'ইন্টারেক্টিভ চেকলিস্ট দেখে পাসপোর্ট, ভ্যাকসিন ও ব্যাংক কাগজপত্র আগে থেকেই সাজিয়ে রাখায় কোনো ঝামেলা ছাড়াই ফাইল সম্পন্ন হয়েছে।',
      en: 'Using the interactive checklist to align passport, vaccination, and supporting records made the whole visa process stress-free.',
    },
    accentColor: 'teal',
  },
];

export const PARTNER_AIRLINES: string[] = [
  'Biman Bangladesh Airlines',
  'Emirates',
  'Qatar Airways',
  'Singapore Airlines',
  'US-Bangla Airlines',
  'Saudia Airlines',
  'Turkish Airlines',
  'Malaysia Airlines',
  'Thai Airways',
  'Kuwait Airways',
  'flydubai',
  'IndiGo',
  'Air India',
  'Oman Air',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-hero-aviation',
    category: 'ticketing',
    title: {
      bn: 'আন্তর্জাতিক ও অভ্যন্তরীণ ফ্লাইট নেটওয়ার্ক',
      en: 'Global & Domestic Aviation Network',
    },
    subtitle: {
      bn: '১৪টির বেশি এয়ারলাইন্সে দ্রুত বুকিং ও তারিখ পরিবর্তন',
      en: 'Fast booking & date changes across 14+ airlines',
    },
    src: '/assets/showcase/hero-aviation.jpg',
    width: 1600,
    height: 900,
  },
  {
    id: 'g-gulf-dubai',
    category: 'ticketing',
    title: {
      bn: 'দুবাই ও মধ্যপ্রাচ্য ফ্লাইট ও ওমরাহ হাব',
      en: 'Dubai, Gulf & Umrah Aviation Hub',
    },
    subtitle: {
      bn: 'ঢাকা · দুবাই · জেদ্দা · রিয়াদ · দোহা',
      en: 'Dhaka · Dubai · Jeddah · Riyadh · Doha',
    },
    src: '/assets/showcase/dest-gulf-dubai.jpg',
    width: 1200,
    height: 900,
  },
  {
    id: 'g-singapore-europe',
    category: 'holiday',
    title: {
      bn: 'সিঙ্গাপুর ও ইউরোপ ভ্রমণ গেটওয়ে',
      en: 'Singapore & Europe Gateway Tours',
    },
    subtitle: {
      bn: 'কাস্টম হলিডে, হোটেল ও ট্যুরিস্ট ভিসা সহায়তা',
      en: 'Custom holidays, hotels & tourist visa prep',
    },
    src: '/assets/showcase/dest-singapore-europe.jpg',
    width: 1200,
    height: 900,
  },
  {
    id: 'g-laos-vietnam',
    category: 'work-visa',
    title: {
      bn: 'লাউস ও ভিয়েতনাম কর্মসংস্থান গন্তব্য',
      en: 'Laos & Vietnam Career Destinations',
    },
    subtitle: {
      bn: 'প্যাকেজিং, ফ্যাক্টরি ও কনস্ট্রাকশন ওয়ার্ক পারমিট',
      en: 'Packaging, factory & construction work permits',
    },
    src: '/assets/showcase/dest-laos-vietnam.jpg',
    width: 1200,
    height: 900,
  },
  {
    id: 'g-malaysia-kl',
    category: 'malaysia-guide',
    title: {
      bn: 'কুয়ালালামপুর — মালয়েশিয়া রুট ও BMET গাইড',
      en: 'Kuala Lumpur — Malaysia Route & BMET Guide',
    },
    subtitle: {
      bn: 'প্রাক-মেডিকেল চেকলিস্ট ও হলিডে ট্যুর',
      en: 'Pre-medical checklist & holiday packages',
    },
    src: '/assets/showcase/dest-malaysia-kl.jpg',
    width: 1200,
    height: 900,
  },
  {
    id: 'g-holiday-resort',
    category: 'holiday',
    title: {
      bn: 'হলিডে ট্যুর ও হোটেল রিজার্ভেশন প্যাকেজ',
      en: 'Holiday Tours & Coastal Resort Packages',
    },
    subtitle: {
      bn: 'পরিবার ও বন্ধুদের জন্য কাস্টম ভ্রমণ পরিকল্পনা',
      en: 'Custom itineraries for families and groups',
    },
    src: '/assets/showcase/travel-holiday.jpg',
    width: 1600,
    height: 900,
  },
];

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    id: 'guide-malaysia-bmet',
    category: { bn: 'ভিসা গাইড', en: 'Visa Guide' },
    date: { bn: 'ডিসেম্বর ২০২৬', en: 'Dec 2026' },
    readTime: { bn: '৪ মিনিট পাঠ', en: '4 min read' },
    title: {
      bn: 'মালয়েশিয়া ২০২৬: মেডিকেলের আগে BMET ও ব্যাংক তথ্য প্রস্তুতির পূর্ণ গাইড',
      en: 'Malaysia 2026: Complete Pre-Medical BMET & Bank Account Guide',
    },
    excerpt: {
      bn: 'পাসপোর্টের মেয়াদ ২৪ মাস, ম্যাট পেপার ছবি, নমিনি ও BMET নিবন্ধন—কোনটি কীভাবে সাজাবেন জানুন।',
      en: 'How to align your 24-month passport validity, matte studio photos, bank nominee records, and BMET registration before your medical.',
    },
    body: [
      {
        bn: 'মালয়েশিয়াগামী যাত্রীদের ক্ষেত্রে মেডিকেল পরীক্ষার পূর্বে BMET রেজিস্ট্রেশন সম্পন্ন করা বাধ্যতামূলক। রেজিস্ট্রেশনের সময় পাসপোর্টের নামের বানানের সাথে নিজস্ব ব্যাংক অ্যাকাউন্টের নামের হুবহু মিল থাকতে হবে।',
        en: 'Before scheduling a medical exam for Malaysia, completing BMET registration is mandatory. Your personal bank account holder name must match your passport spelling exactly.',
      },
      {
        bn: 'প্রয়োজনীয় নমিনির তথ্য হিসেবে মা, ভাই, বোন বা স্ত্রীর নাম, ঠিকানা, সচল মোবাইল নম্বর এবং NID কপি আগে থেকেই সংগ্রহ করে রাখুন।',
        en: 'Prepare nominee information in advance: full name, permanent address, active mobile number, relationship, and NID photocopy of your mother, sibling, or spouse.',
      },
      {
        bn: 'আমাদের ইন্টারেক্টিভ ৮-ধাপের চেকলিস্টটি ব্যবহার করে আপনি নিজেই যাচাই করতে পারবেন কোন কাগজটি প্রস্তুত আছে এবং কোনটি এখনো বাকি।',
        en: 'Use our interactive 8-step checklist above to verify which documents are ready and avoid delays on registration day.',
      },
    ],
    imageSrc: '/assets/showcase/dest-malaysia-kl.jpg',
  },
  {
    id: 'guide-date-change',
    category: { bn: 'ভ্রমণ টিপস', en: 'Travel Tips' },
    date: { bn: 'নভেম্বর ২০২৬', en: 'Nov 2026' },
    readTime: { bn: '৩ মিনিট পাঠ', en: '3 min read' },
    title: {
      bn: 'এয়ার টিকেটের তারিখ পরিবর্তন বা মেয়াদ বাড়ানোর আগে যে ৫টি বিষয় জানা জরুরী',
      en: '5 Things to Check Before Changing Your Flight Date or Validity',
    },
    excerpt: {
      bn: 'ফেয়ার রুলস, সিট অ্যাভেইলেবিলিটি, PNR নম্বর ও রি-ইস্যু চার্জ সম্পর্কে সহজ পরামর্শ।',
      en: 'Simple tips on fare rules, seat availability, PNR lookups, and minimizing reissue surcharges across airlines.',
    },
    body: [
      {
        bn: 'ফ্লাইট ছাড়ার অন্তত ৪৮–৭২ ঘণ্টা আগে তারিখ পরিবর্তনের আবেদন করলে নো-শো জরিমানা এড়ানো যায় এবং সাশ্রয়ী ভাড়ার আসন পাওয়ার সম্ভাবনা বাড়ে।',
        en: 'Requesting a date change at least 48–72 hours prior to departure helps avoid airline no-show penalties and gives better access to lower fare classes.',
      },
      {
        bn: 'যোগাযোগের সময় আপনার ৬-অক্ষরের PNR কোড, পাসপোর্টের নাম এবং কাঙ্ক্ষিত নতুন তারিখ উল্লেখ করলে দ্রুত সঠিক হিসাব পাওয়া যায়।',
        en: 'Keep your 6-character PNR booking code, passenger name, and preferred alternative travel dates ready for the fastest reissue quote.',
      },
    ],
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
  },
  {
    id: 'guide-overseas-compare',
    category: { bn: 'ক্যারিয়ার গাইড', en: 'Career Guide' },
    date: { bn: 'অক্টোবর ২০২৬', en: 'Oct 2026' },
    readTime: { bn: '৫ মিনিট পাঠ', en: '5 min read' },
    title: {
      bn: 'লাউস ও ভিয়েতনাম ওয়ার্ক পারমিট: বেতন, ওভারটাইম ও আবাসন সুবিধার তুলনা',
      en: 'Laos vs Vietnam Work Permits: Salary, Overtime & Housing Compared',
    },
    excerpt: {
      bn: 'প্যাকেজিং, ফ্যাক্টরি ও কনস্ট্রাকশন পদের মূল বেতন ও দৈনিক ওভারটাইমসহ মাসিক আয়ের হিসাব বুঝুন।',
      en: 'Compare base monthly salary, daily overtime projections, and company accommodation perks across Southeast Asia.',
    },
    body: [
      {
        bn: 'লাউসের প্যাকেজিং ও কনস্ট্রাকশন প্যাকেজে সাধারণত মাসিক মূল বেতন ৪০০ USD (~৳৪৮,০০০) এবং থাকা ও খাওয়া কোম্পানির মাধ্যমে সরবরাহ করা হয়।',
        en: 'Typical Laos packaging and construction packages feature a $400 USD (~৳48,000) monthly base with company-provided accommodation and meals.',
      },
      {
        bn: 'ভিয়েতনামের ফ্যাক্টরি ও কনস্ট্রাকশন পদে আনুমানিক মূল বেতন ৳৪৫,০০০ এবং ৯ ঘণ্টা ডিউটির পর ওভারটাইমের সুযোগ থাকে। ওভারটাইম ক্যালকুলেটরে দৈনিক ১–৪ ঘণ্টা ধরে মোট আয় দেখে নিন।',
        en: 'Vietnam factory and construction listings average ৳45,000 base pay with 9-hour standard shifts plus overtime. Use our estimator toggle to project total earnings.',
      },
    ],
    imageSrc: '/assets/showcase/dest-laos-vietnam.jpg',
  },
];

export const POPULAR_ROUTES = [
  { code: 'DAC-KUL', labelBn: 'ঢাকা → কুয়ালালামপুর (মালয়েশিয়া)', labelEn: 'Dhaka (DAC) → Kuala Lumpur (KUL)' },
  { code: 'DAC-DXB', labelBn: 'ঢাকা → দুবাই (সংযুক্ত আরব আমিরাত)', labelEn: 'Dhaka (DAC) → Dubai (DXB)' },
  { code: 'DAC-JED', labelBn: 'ঢাকা → জেদ্দা / রিয়াদ (সৌদি আরব)', labelEn: 'Dhaka (DAC) → Jeddah / Riyadh (SAU)' },
  { code: 'DAC-VTE', labelBn: 'ঢাকা → ভিয়েনতিয়েন (লাউস)', labelEn: 'Dhaka (DAC) → Vientiane (Laos)' },
  { code: 'DAC-HAN', labelBn: 'ঢাকা → হ্যানয় / হো চি মিন (ভিয়েতনাম)', labelEn: 'Dhaka (DAC) → Hanoi / HCMC (Vietnam)' },
  { code: 'DAC-SIN', labelBn: 'ঢাকা → সিঙ্গাপুর (SIN)', labelEn: 'Dhaka (DAC) → Singapore (SIN)' },
  { code: 'DAC-LHR', labelBn: 'ঢাকা → লন্ডন (যুক্তরাজ্য)', labelEn: 'Dhaka (DAC) → London (LHR)' },
  { code: 'DAC-CCU', labelBn: 'ঢাকা → কলকাতা / অভ্যন্তরীণ রুট', labelEn: 'Dhaka (DAC) → Kolkata / Domestic BD' },
];

export const BOOKING_VISA_OPTIONS = [
  {
    id: 'laos-work',
    value: 'Laos — Packaging / Construction ($400 USD)',
    labelBn: 'লাউস — প্যাকেজিং / কনস্ট্রাকশন (৪০০ USD)',
    labelEn: 'Laos — Packaging / Construction ($400 USD)',
  },
  {
    id: 'vietnam-work',
    value: 'Vietnam — Factory / Construction (৳45,000 BDT)',
    labelBn: 'ভিয়েতনাম — ফ্যাক্টরি / কনস্ট্রাকশন (৳৪৫,০০০)',
    labelEn: 'Vietnam — Factory / Construction (৳45,000 BDT)',
  },
  {
    id: 'malaysia-bmet',
    value: 'Malaysia 2026 — BMET & Document Processing',
    labelBn: 'মালয়েশিয়া ২০২৬ — BMET ও ফাইল প্রসেসিং',
    labelEn: 'Malaysia 2026 — BMET & Document Processing',
  },
  {
    id: 'saudi-work',
    value: 'Saudi Arabia — Logistics / Hospitality ($480 USD)',
    labelBn: 'সৌদি আরব — লজিস্টিকস / হসপিটালিটি (৪৮০ USD)',
    labelEn: 'Saudi Arabia — Logistics / Hospitality ($480 USD)',
  },
  {
    id: 'dubai-work',
    value: 'Dubai (UAE) — Construction / Retail ($500 USD)',
    labelBn: 'দুবাই (UAE) — কনস্ট্রাকশন / রিটেইল (৫০০ USD)',
    labelEn: 'Dubai (UAE) — Construction / Retail ($500 USD)',
  },
  {
    id: 'singapore-work',
    value: 'Singapore — Marine / Technical ($650 USD)',
    labelBn: 'সিঙ্গাপুর — মেরিন / টেকনিক্যাল (৬৫০ USD)',
    labelEn: 'Singapore — Marine / Technical ($650 USD)',
  },
];

export const DEMO_TRACKING_RECORDS: DemoTrackingRecord[] = [
  {
    referenceId: 'TRV-TKT-2026',
    serviceLabel: { bn: 'আন্তর্জাতিক এয়ার টিকেট', en: 'International Air Ticket' },
    applicantName: { bn: 'তানভীর হোসেন (ডেমো)', en: 'Tanvir Hossain (Demo)' },
    destination: { bn: 'ঢাকা (DAC) → কুয়ালালামপুর (KUL)', en: 'Dhaka (DAC) → Kuala Lumpur (KUL)' },
    statusLabel: { bn: 'টিকিট ইস্যু সম্পন্ন', en: 'Ticket Issued' },
    statusTone: 'emerald',
    updatedAt: { bn: 'ডেমো আপডেট: আজ', en: 'Demo Status: Updated Today' },
    stages: [
      { label: { bn: 'রিকোয়েস্ট গ্রহণ', en: 'Request Received' }, completed: true, dateNote: { bn: 'সম্পন্ন', en: 'Done' } },
      { label: { bn: 'ভাড়া ও আসন নিশ্চিত', en: 'Fare & Seat Held' }, completed: true, dateNote: { bn: 'সম্পন্ন', en: 'Done' } },
      { label: { bn: 'পেমেন্ট ভেরিফিকেশন', en: 'Payment Verified' }, completed: true, dateNote: { bn: 'সম্পন্ন', en: 'Done' } },
      { label: { bn: 'ই-টিকিট ডেলিভারি', en: 'e-Ticket Issued' }, completed: true, dateNote: { bn: 'প্রস্তুত', en: 'Ready' } },
    ],
  },
  {
    referenceId: 'TRV-VSA-2026',
    serviceLabel: { bn: 'ওয়ার্ক পারমিট ভিসা', en: 'Work Permit Visa' },
    applicantName: { bn: 'মাহমুদুল হাসান (ডেমো)', en: 'Mahmudul Hasan (Demo)' },
    destination: { bn: 'লাউস — প্যাকেজিং ফ্যাক্টরি', en: 'Laos — Packaging Factory' },
    statusLabel: { bn: 'ভিসা প্রসেসিং চলমান', en: 'Visa Processing' },
    statusTone: 'orange',
    updatedAt: { bn: 'ডেমো আপডেট: ধাপ ৩ / ৪', en: 'Demo Status: Step 3 of 4' },
    stages: [
      { label: { bn: 'ডকুমেন্ট জমা', en: 'Documents Submitted' }, completed: true, dateNote: { bn: 'সম্পন্ন', en: 'Done' } },
      { label: { bn: 'পাসপোর্ট ও BMET যাচাই', en: 'Passport & BMET Check' }, completed: true, dateNote: { bn: 'সম্পন্ন', en: 'Done' } },
      { label: { bn: 'দূতাবাস / পারমিট প্রসেসিং', en: 'Embassy / Permit Review' }, completed: false, current: true, dateNote: { bn: 'চলমান', en: 'In Progress' } },
      { label: { bn: 'ফ্লাইট কনফার্মেশন', en: 'Flight Confirmation' }, completed: false, dateNote: { bn: 'অপেক্ষমাণ', en: 'Pending' } },
    ],
  },
  {
    referenceId: 'TRV-CHG-2026',
    serviceLabel: { bn: 'টিকিটের তারিখ পরিবর্তন', en: 'Ticket Date Change' },
    applicantName: { bn: 'আরিফুল ইসলাম (ডেমো)', en: 'Ariful Islam (Demo)' },
    destination: { bn: 'ঢাকা (DAC) → দুবাই (DXB)', en: 'Dhaka (DAC) → Dubai (DXB)' },
    statusLabel: { bn: 'নতুন তারিখ যাচাই চলছে', en: 'Checking New Date' },
    statusTone: 'teal',
    updatedAt: { bn: 'ডেমো আপডেট: ধাপ ২ / ৪', en: 'Demo Status: Step 2 of 4' },
    stages: [
      { label: { bn: 'PNR রিকোয়েস্ট গ্রহণ', en: 'PNR Request Logged' }, completed: true, dateNote: { bn: 'সম্পন্ন', en: 'Done' } },
      { label: { bn: 'এয়ারলাইন্স ফেয়ার চেক', en: 'Airline Fare Re-check' }, completed: false, current: true, dateNote: { bn: 'চলমান', en: 'In Progress' } },
      { label: { bn: 'কনফার্মেশন ও রি-ইস্যু', en: 'Approval & Reissue' }, completed: false, dateNote: { bn: 'অপেক্ষমাণ', en: 'Pending' } },
      { label: { bn: 'আপডেটেড টিকিট প্রদান', en: 'Updated e-Ticket Sent' }, completed: false, dateNote: { bn: 'অপেক্ষমাণ', en: 'Pending' } },
    ],
  },
];
