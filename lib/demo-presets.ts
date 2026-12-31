import type {
  DemoTrackingRecord,
  LocalizedText,
  MalaysiaChecklistItem,
  ServicePillar,
} from './agency-data.ts';
import { MALAYSIA_2026_CHECKLIST } from './agency-data.ts';
import type { NicheMode, ThemeKey } from './brand-personalizer.ts';

export interface ThemeOption {
  key: ThemeKey;
  label: LocalizedText;
  primaryHex: string;
  accentHex: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    key: 'teal',
    label: { bn: 'ওশান টিল', en: 'Ocean Teal' },
    primaryHex: '#197673',
    accentHex: '#F97316',
  },
  {
    key: 'navy',
    label: { bn: 'রয়েল নেভি', en: 'Royal Navy' },
    primaryHex: '#1F3A8A',
    accentHex: '#F59E0B',
  },
  {
    key: 'emerald',
    label: { bn: 'এমেরাল্ড গোল্ড', en: 'Emerald Gold' },
    primaryHex: '#186A4D',
    accentHex: '#E5A10E',
  },
  {
    key: 'indigo',
    label: { bn: 'ইন্ডিগো কোরাল', en: 'Indigo Coral' },
    primaryHex: '#3B2FA8',
    accentHex: '#F25A38',
  },
];

export interface CuratedPackage {
  id: string;
  mode: 'hajj' | 'holiday';
  categoryKey: string;
  categoryLabel: LocalizedText;
  badge: LocalizedText;
  title: LocalizedText;
  location: LocalizedText;
  duration: LocalizedText;
  hotelInfo: LocalizedText;
  distanceOrRating: LocalizedText;
  inclusions: LocalizedText[];
  exclusions: LocalizedText;
  basePriceBDT: number;
  imageSrc: string;
  imageAlt: string;
}

export interface DemoHotelOption {
  id: string;
  cityCode: string;
  city: LocalizedText;
  name: LocalizedText;
  stars: number;
  distanceLabel: LocalizedText;
  tags: LocalizedText[];
  nightlyRateBDT: number;
  imageSrc: string;
}

export const DEMO_HOTELS: DemoHotelOption[] = [
  {
    id: 'htl-cxb-1',
    cityCode: 'CXB',
    city: { bn: 'কক্সবাজার', en: "Cox's Bazar" },
    name: { bn: 'সি পার্ল বিচ রিসোর্ট (ডেমো)', en: 'Sea Pearl Beach Resort (Demo)' },
    stars: 5,
    distanceLabel: { bn: 'সমুদ্র সৈকত সংলগ্ন', en: 'Beachfront Access' },
    tags: [
      { bn: 'ব্রেকফাস্ট অন্তর্ভুক্ত', en: 'Breakfast Included' },
      { bn: 'ফ্রি ক্যান্সেলেশন', en: 'Free Cancellation' },
    ],
    nightlyRateBDT: 9800,
    imageSrc: '/assets/showcase/travel-holiday.jpg',
  },
  {
    id: 'htl-mkh-1',
    cityCode: 'MKH',
    city: { bn: 'মক্কা', en: 'Makkah' },
    name: { bn: 'আল-নূর ক্লক ভিউ হোটেল (ডেমো)', en: 'Al-Noor Clock View Hotel (Demo)' },
    stars: 5,
    distanceLabel: { bn: 'হারাম শরীফ থেকে ১৮০ মিটার', en: '180m from Masjid al-Haram' },
    tags: [
      { bn: 'হাঁটার দূরত্ব', en: 'Walking Distance' },
      { bn: 'দৈনিক বুফে নাস্তা', en: 'Daily Buffet' },
    ],
    nightlyRateBDT: 24500,
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
  },
  {
    id: 'htl-mdn-1',
    cityCode: 'MDN',
    city: { bn: 'মদিনা', en: 'Madinah' },
    name: { bn: 'মারকাজিয়া স্যুটস (ডেমো)', en: 'Markazia Haram Suites (Demo)' },
    stars: 4,
    distanceLabel: { bn: 'মসজিদে নববী থেকে ১২০ মিটার', en: '120m from Masjid Nabawi' },
    tags: [
      { bn: 'ফ্যামিলি রুম', en: 'Family Rooms' },
      { bn: 'এয়ারপোর্ট ট্রান্সফার', en: 'Airport Transfer' },
    ],
    nightlyRateBDT: 16800,
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
  },
  {
    id: 'htl-dxb-1',
    cityCode: 'DXB',
    city: { bn: 'দুবাই', en: 'Dubai' },
    name: { bn: 'মেরিনা স্কাইলাইন রেসিডেন্স (ডেমো)', en: 'Marina Skyline Residence (Demo)' },
    stars: 4,
    distanceLabel: { bn: 'মেট্রো স্টেশন থেকে ৩০০ মি.', en: '300m from Metro' },
    tags: [
      { bn: 'সিটি ভিউ', en: 'City View' },
      { bn: 'রুফটপ পুল', en: 'Rooftop Pool' },
    ],
    nightlyRateBDT: 14200,
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
  },
  {
    id: 'htl-kul-1',
    cityCode: 'KUL',
    city: { bn: 'কুয়ালালামপুর', en: 'Kuala Lumpur' },
    name: { bn: 'বুকিত বিনতাং গ্র্যান্ড (ডেমো)', en: 'Bukit Bintang Grand (Demo)' },
    stars: 4,
    distanceLabel: { bn: 'KLCC থেকে ১.২ কি.মি.', en: '1.2km from KLCC' },
    tags: [
      { bn: 'ব্রেকফাস্ট ফ্রি', en: 'Free Breakfast' },
      { bn: 'হাই-স্পিড Wi-Fi', en: 'High-Speed Wi-Fi' },
    ],
    nightlyRateBDT: 8400,
    imageSrc: '/assets/showcase/dest-malaysia-kl.jpg',
  },
  {
    id: 'htl-bkk-1',
    cityCode: 'BKK',
    city: { bn: 'ব্যাংকক', en: 'Bangkok' },
    name: { bn: 'সুখুমভিট কমফোর্ট হোটেল (ডেমো)', en: 'Sukhumvit Comfort Hotel (Demo)' },
    stars: 4,
    distanceLabel: { bn: 'BTS স্টেশন সংলগ্ন', en: 'Near BTS Station' },
    tags: [
      { bn: 'শপিং জোন', en: 'Shopping Zone' },
      { bn: 'ফ্রি ক্যান্সেলেশন', en: 'Free Cancellation' },
    ],
    nightlyRateBDT: 7600,
    imageSrc: '/assets/showcase/dest-laos-vietnam.jpg',
  },
];

export const HAJJ_UMRAH_PACKAGES: CuratedPackage[] = [
  {
    id: 'umrah-econ-14',
    mode: 'hajj',
    categoryKey: 'economy',
    categoryLabel: { bn: 'ইকোনমি', en: 'Economy' },
    badge: { bn: 'জনপ্রিয়', en: 'Most Booked' },
    title: { bn: 'ইকোনমি ওমরাহ প্যাকেজ (১৪ দিন)', en: 'Economy Umrah Package (14 Days)' },
    location: { bn: 'মক্কা ও মদিনা', en: 'Makkah & Madinah' },
    duration: { bn: '১৪ দিন / ১৩ রাত', en: '14 Days / 13 Nights' },
    hotelInfo: { bn: '৩-স্টার শাটল হোটেল (শেয়ারড রুম)', en: '3-Star Shuttle Hotel (Quad)' },
    distanceOrRating: { bn: 'হারাম ৬৫০ মি. · নববী ৩০০ মি.', en: 'Haram 650m · Nabawi 300m' },
    inclusions: [
      { bn: 'রিটার্ন এয়ার টিকিট', en: 'Return Air Ticket' },
      { bn: 'ওমরাহ ই-ভিসা ও ইনস্যুরেন্স', en: 'Umrah e-Visa & Insurance' },
      { bn: 'মক্কা-মদিনা জিয়ারাহ গাইড', en: 'Guided Ziyarat Tours' },
    ],
    exclusions: { bn: 'ব্যক্তিগত খরচ ও খাবার (ঐচ্ছিক)', en: 'Personal expenses & meals' },
    basePriceBDT: 145000,
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
    imageAlt: 'Umrah travel package skyline preview',
  },
  {
    id: 'umrah-std-10',
    mode: 'hajj',
    categoryKey: 'standard',
    categoryLabel: { bn: 'স্ট্যান্ডার্ড', en: 'Standard' },
    badge: { bn: 'হাঁটার দূরত্ব', en: 'Walkable' },
    title: { bn: 'স্ট্যান্ডার্ড ওমরাহ প্যাকেজ (১০ দিন)', en: 'Standard Umrah Package (10 Days)' },
    location: { bn: 'মক্কা ও মদিনা', en: 'Makkah & Madinah' },
    duration: { bn: '১০ দিন / ৯ রাত', en: '10 Days / 9 Nights' },
    hotelInfo: { bn: '৪-স্টার হোটেল + সকালের নাস্তা', en: '4-Star Hotel + Daily Breakfast' },
    distanceOrRating: { bn: 'হারাম ৩০০ মি. · নববী ১৮০ মি.', en: 'Haram 300m · Nabawi 180m' },
    inclusions: [
      { bn: 'ডাইরেক্ট ফ্লাইট (Saudia/Biman)', en: 'Direct Flight (Saudia/Biman)' },
      { bn: 'এসি বাস ট্রান্সপোর্ট', en: 'AC Coach Transfers' },
      { bn: 'বাংলাদেশি মোয়াল্লিম সহায়তা', en: 'Bangla-Speaking Guide' },
    ],
    exclusions: { bn: 'দুপুর/রাতের খাবার অ্যাড-অন', en: 'Optional lunch/dinner upgrade' },
    basePriceBDT: 185000,
    imageSrc: '/assets/showcase/hero-aviation.jpg',
    imageAlt: 'Direct flight standard Umrah package',
  },
  {
    id: 'umrah-vip-10',
    mode: 'hajj',
    categoryKey: 'vip',
    categoryLabel: { bn: 'ভিআইপি ৫-স্টার', en: 'VIP 5-Star' },
    badge: { bn: 'ক্লক টাওয়ার জোন', en: 'Clock Tower Zone' },
    title: { bn: 'ভিআইপি ৫-স্টার ওমরাহ (১০ দিন)', en: 'VIP 5-Star Umrah (10 Days)' },
    location: { bn: 'মক্কা ও মদিনা', en: 'Makkah & Madinah' },
    duration: { bn: '১০ দিন / ৯ রাত', en: '10 Days / 9 Nights' },
    hotelInfo: { bn: '৫-স্টার হোটেল (টুইন শেয়ারিং)', en: '5-Star Hotel (Twin Sharing)' },
    distanceOrRating: { bn: 'হারাম ১২০ মি. · নববী ১০০ মি.', en: 'Haram 120m · Nabawi 100m' },
    inclusions: [
      { bn: 'হারামাইন হাই-স্পিড ট্রেন', en: 'Haramain High-Speed Train' },
      { bn: 'প্রাইভেট GMC ট্রান্সফার', en: 'Private GMC Transfers' },
      { bn: 'দৈনিক বুফে নাস্তা', en: 'Daily Buffet Breakfast' },
    ],
    exclusions: { bn: 'বিজনেস ক্লাস আপগ্রেড ঐচ্ছিক', en: 'Business class upgrade optional' },
    basePriceBDT: 295000,
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
    imageAlt: 'Luxury 5-star Umrah accommodation showcase',
  },
  {
    id: 'hajj-non-shift',
    mode: 'hajj',
    categoryKey: 'vip',
    categoryLabel: { bn: 'হজ ২০২৭ ডেমো', en: 'Hajj Demo' },
    badge: { bn: 'নন-শিফটিং', en: 'Non-Shifting' },
    title: { bn: 'প্রি-রেজিস্ট্রেশন হজ প্যাকেজ (ডেমো)', en: 'Pre-Registration Hajj Package (Demo)' },
    location: { bn: 'মক্কা · মিনা · আরাফাত · মদিনা', en: 'Makkah · Mina · Arafat · Madinah' },
    duration: { bn: '৩২–৩৫ দিন (ডেমো)', en: '32–35 Days (Demo)' },
    hotelInfo: { bn: 'নন-শিফটিং ৪-স্টার হোটেল', en: 'Non-Shifting 4-Star Stay' },
    distanceOrRating: { bn: 'মিনার কাছাকাছি জোন', en: 'Priority Mina Zone' },
    inclusions: [
      { bn: 'সরকারি ও হজ গাইডলাইন সাপোর্ট', en: 'Full Regulatory Briefing' },
      { bn: 'তিন বেলা দেশি খাবার', en: '3 Daily Meals Included' },
      { bn: 'সার্বক্ষণিক মেডিকেল টিম গাইড', en: 'On-Ground Support Desk' },
    ],
    exclusions: { bn: 'কোরবানি ফি আলাদা (ঐচ্ছিক)', en: 'Qurbani coupon separate' },
    basePriceBDT: 590000,
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
    imageAlt: 'Hajj package demo card',
  },
  {
    id: 'umrah-ramadan',
    mode: 'hajj',
    categoryKey: 'standard',
    categoryLabel: { bn: 'স্ট্যান্ডার্ড', en: 'Standard' },
    badge: { bn: 'রমজান স্পেশাল', en: 'Ramadan Special' },
    title: { bn: 'রমজান স্পেশাল ওমরাহ (১০ দিন)', en: 'Ramadan Special Umrah (10 Days)' },
    location: { bn: 'মক্কা ও মদিনা', en: 'Makkah & Madinah' },
    duration: { bn: '১০ দিন / ৯ রাত', en: '10 Days / 9 Nights' },
    hotelInfo: { bn: '৪-স্টার হোটেল + ইফতার ও সেহরি', en: '4-Star + Iftar & Suhoor' },
    distanceOrRating: { bn: 'হারাম ৩৫০ মি. · নববী ২০০ মি.', en: 'Haram 350m · Nabawi 200m' },
    inclusions: [
      { bn: 'ইফতার ও সেহরি ব্যবস্থা', en: 'Iftar & Suhoor Included' },
      { bn: 'রিজার্ভড সিট কনফার্মেশন', en: 'Confirmed Group Seats' },
      { bn: 'ইহরাম ও ট্রাভেল কিট', en: 'Ihram & Travel Kit' },
    ],
    exclusions: { bn: 'লাস্ট-টেন-ডেজ পিক সারচার্জ প্রযোজ্য', en: 'Last 10 nights surcharge applies' },
    basePriceBDT: 225000,
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
    imageAlt: 'Ramadan Umrah group package',
  },
  {
    id: 'umrah-family',
    mode: 'hajj',
    categoryKey: 'economy',
    categoryLabel: { bn: 'ইকোনমি', en: 'Economy' },
    badge: { bn: 'ফ্যামিলি গ্রুপ', en: 'Family Friendly' },
    title: { bn: 'ফ্যামিলি কাস্টম ওমরাহ (৭ দিন)', en: 'Family Express Umrah (7 Days)' },
    location: { bn: 'মক্কা ও মদিনা', en: 'Makkah & Madinah' },
    duration: { bn: '৭ দিন / ৬ রাত', en: '7 Days / 6 Nights' },
    hotelInfo: { bn: 'কানেক্টিং ফ্যামিলি রুম', en: 'Connecting Family Suites' },
    distanceOrRating: { bn: 'হারাম ৪৫০ মি. · নববী ২২০ মি.', en: 'Haram 450m · Nabawi 220m' },
    inclusions: [
      { bn: 'শিশু ও বয়স্কদের বিশেষ সহায়তা', en: 'Senior & Child Assistance' },
      { bn: 'প্রাইভেট এয়ারপোর্ট পিকআপ', en: 'Private Airport Pickup' },
      { bn: 'কাস্টম ভ্রমণ তারিখ', en: 'Flexible Travel Dates' },
    ],
    exclusions: { bn: 'হুইলচেয়ার অ্যাড-অন ঐচ্ছিক', en: 'Wheelchair assist optional' },
    basePriceBDT: 158000,
    imageSrc: '/assets/showcase/travel-holiday.jpg',
    imageAlt: 'Family Umrah customized itinerary',
  },
];

export const HOLIDAY_TOUR_PACKAGES: CuratedPackage[] = [
  {
    id: 'hol-cxb-3d',
    mode: 'holiday',
    categoryKey: 'domestic',
    categoryLabel: { bn: 'অভ্যন্তরীণ', en: 'Domestic' },
    badge: { bn: 'উইকেন্ড ডিল', en: 'Weekend Deal' },
    title: { bn: 'কক্সবাজার ও ইনানী লাক্সারি ট্যুর', en: "Cox's Bazar & Inani Beach Escape" },
    location: { bn: 'কক্সবাজার, বাংলাদেশ', en: "Cox's Bazar, Bangladesh" },
    duration: { bn: '৩ দিন / ২ রাত', en: '3 Days / 2 Nights' },
    hotelInfo: { bn: '৫-স্টার সি-ভিউ রিসোর্ট', en: '5-Star Sea-View Resort' },
    distanceOrRating: { bn: '★ ৪.৮ ডেমো রেটিং', en: '★ 4.8 Demo Rating' },
    inclusions: [
      { bn: 'ঢাকা-কক্সবাজার রিটার্ন ফ্লাইট/বাস', en: 'Return Flight or AC Bus' },
      { bn: 'সকালের বুফে নাস্তা', en: 'Daily Buffet Breakfast' },
      { bn: 'মেরিন ড্রাইভ সাইটসিয়িং', en: 'Marine Drive Sightseeing' },
    ],
    exclusions: { bn: 'প্যারাসেইলিং ও ব্যক্তিগত খরচ', en: 'Water sports & personal spend' },
    basePriceBDT: 16500,
    imageSrc: '/assets/showcase/travel-holiday.jpg',
    imageAlt: "Cox's Bazar beach holiday resort",
  },
  {
    id: 'hol-sajek-3d',
    mode: 'holiday',
    categoryKey: 'domestic',
    categoryLabel: { bn: 'অভ্যন্তরীণ', en: 'Domestic' },
    badge: { bn: 'হিল ভিউ', en: 'Hill Retreat' },
    title: { bn: 'সাজেক ভ্যালি ও রাঙ্গামাটি ক্লাউড ট্যুর', en: 'Sajek Valley & Rangamati Tour' },
    location: { bn: 'রাঙ্গামাটি ও খাগড়াছড়ি', en: 'Chittagong Hill Tracts' },
    duration: { bn: '৩ দিন / ২ রাত', en: '3 Days / 2 Nights' },
    hotelInfo: { bn: 'প্রিমিয়াম কটেজ (ভ্যালি ভিউ)', en: 'Premium Valley Cottage' },
    distanceOrRating: { bn: '★ ৪.৭ ডেমো রেটিং', en: '★ 4.7 Demo Rating' },
    inclusions: [
      { bn: 'এসি বাস ও চান্দের গাড়ি রিজার্ভ', en: 'AC Bus & Chander Gari' },
      { bn: 'সব ব্রেকফাস্ট, লাঞ্চ ও ডিনার', en: 'All Meals Included' },
      { bn: 'অভিজ্ঞ ট্যুর গাইড', en: 'Local Tour Guide' },
    ],
    exclusions: { bn: 'ব্যক্তিগত শপিং', en: 'Personal shopping' },
    basePriceBDT: 8900,
    imageSrc: '/assets/showcase/dest-laos-vietnam.jpg',
    imageAlt: 'Scenic hill holiday tour',
  },
  {
    id: 'hol-dubai-5d',
    mode: 'holiday',
    categoryKey: 'international',
    categoryLabel: { bn: 'আন্তর্জাতিক', en: 'International' },
    badge: { bn: 'বেস্ট সেলার', en: 'Best Seller' },
    title: { bn: 'দুবাই সিটি, বুর্জ খলিফা ও ডেজার্ট সাফারি', en: 'Dubai City & Desert Safari Tour' },
    location: { bn: 'দুবাই, সংযুক্ত আরব আমিরাত', en: 'Dubai, UAE' },
    duration: { bn: '৫ দিন / ৪ রাত', en: '5 Days / 4 Nights' },
    hotelInfo: { bn: '৪-স্টার মেরিনা হোটেল', en: '4-Star Marina Hotel' },
    distanceOrRating: { bn: '★ ৪.৯ ডেমো রেটিং', en: '★ 4.9 Demo Rating' },
    inclusions: [
      { bn: 'রিটার্ন এয়ার টিকিট ও ভিসা সহায়তা', en: 'Return Flight & Visa Guide' },
      { bn: 'BBQ ডিনারসহ ডেজার্ট সাফারি', en: 'Desert Safari with BBQ' },
      { bn: 'ডাউ ক্রুজ ডিনার', en: 'Marina Dhow Cruise Dinner' },
    ],
    exclusions: { bn: 'এয়ারপোর্ট ট্যাক্স পরিবর্তনশীল', en: 'Seasonal tax variance' },
    basePriceBDT: 89500,
    imageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
    imageAlt: 'Dubai city skyline holiday tour',
  },
  {
    id: 'hol-thailand-5d',
    mode: 'holiday',
    categoryKey: 'international',
    categoryLabel: { bn: 'আন্তর্জাতিক', en: 'International' },
    badge: { bn: 'ফ্যামিলি চয়েস', en: 'Family Choice' },
    title: { bn: 'ব্যাংকক ও পাতায়া কোরাল আইল্যান্ড', en: 'Bangkok & Pattaya Coral Island' },
    location: { bn: 'থাইল্যান্ড', en: 'Thailand' },
    duration: { bn: '৫ দিন / ৪ রাত', en: '5 Days / 4 Nights' },
    hotelInfo: { bn: '৪-স্টার সিটি ও বিচ হোটেল', en: '4-Star City & Beach Stay' },
    distanceOrRating: { bn: '★ ৪.৮ ডেমো রেটিং', en: '★ 4.8 Demo Rating' },
    inclusions: [
      { bn: 'রিটার্ন ফ্লাইট ও থাই ই-ভিসা গাইড', en: 'Return Flight & Visa Assist' },
      { bn: 'স্পিডবোট কোরাল আইল্যান্ড ট্যুর', en: 'Speedboat Island Tour' },
      { bn: 'এয়ারপোর্ট পিকআপ ও ড্রপ', en: 'Airport Pickup & Drop' },
    ],
    exclusions: { bn: 'টিপস ও ব্যক্তিগত খরচ', en: 'Tips & personal expenses' },
    basePriceBDT: 64500,
    imageSrc: '/assets/showcase/dest-laos-vietnam.jpg',
    imageAlt: 'Bangkok and Pattaya holiday package',
  },
  {
    id: 'hol-kul-5d',
    mode: 'holiday',
    categoryKey: 'international',
    categoryLabel: { bn: 'আন্তর্জাতিক', en: 'International' },
    badge: { bn: 'হানিমুন রেডি', en: 'Couple Ready' },
    title: { bn: 'কুয়ালালামপুর ও গেন্টিং হাইল্যান্ডস', en: 'Kuala Lumpur & Genting Highlands' },
    location: { bn: 'মালয়েশিয়া', en: 'Malaysia' },
    duration: { bn: '৫ দিন / ৪ রাত', en: '5 Days / 4 Nights' },
    hotelInfo: { bn: '৪-স্টার বুকিত বিনতাং হোটেল', en: '4-Star Bukit Bintang Hotel' },
    distanceOrRating: { bn: '★ ৪.৭ ডেমো রেটিং', en: '★ 4.7 Demo Rating' },
    inclusions: [
      { bn: 'রিটার্ন এয়ার টিকিট', en: 'Return Air Ticket' },
      { bn: 'গেন্টিং ক্যাবল কার রাইড', en: 'Genting Cable Car Pass' },
      { bn: 'KL সিটি ট্যুর ও বাটু কেভস', en: 'KL City Tour & Batu Caves' },
    ],
    exclusions: { bn: 'ভিসা ফি ও দুপুরের খাবার', en: 'Visa fee & lunch' },
    basePriceBDT: 58900,
    imageSrc: '/assets/showcase/dest-malaysia-kl.jpg',
    imageAlt: 'Kuala Lumpur Petronas skyline holiday',
  },
  {
    id: 'hol-eu-7d',
    mode: 'holiday',
    categoryKey: 'international',
    categoryLabel: { bn: 'আন্তর্জাতিক', en: 'International' },
    badge: { bn: 'প্রিমিয়াম ট্যুর', en: 'Premium Tour' },
    title: { bn: 'সিঙ্গাপুর ও ইউরোপ গেটওয়ে এক্সপ্লোরার', en: 'Singapore & Europe Gateway Demo' },
    location: { bn: 'সিঙ্গাপুর / লন্ডন', en: 'Singapore / London' },
    duration: { bn: '৬ দিন / ৫ রাত', en: '6 Days / 5 Nights' },
    hotelInfo: { bn: '৪-স্টার সেন্ট্রাল হোটেল', en: '4-Star Central Hotel' },
    distanceOrRating: { bn: '★ ৪.৯ ডেমো রেটিং', en: '★ 4.9 Demo Rating' },
    inclusions: [
      { bn: 'ভিসা ডকুমেন্টেশন সাপোর্ট', en: 'Full Visa File Prep' },
      { bn: 'সিটি পাস ও ইউনিভার্সাল গাইড', en: 'City Pass & Guide' },
      { bn: 'দৈনিক ব্রেকফাস্ট', en: 'Daily Breakfast' },
    ],
    exclusions: { bn: 'অ্যাম্বাসি ফি আলাদা', en: 'Embassy fee separate' },
    basePriceBDT: 128000,
    imageSrc: '/assets/showcase/dest-singapore-europe.jpg',
    imageAlt: 'Singapore and Europe modern skyline tour',
  },
];

export const HAJJ_CHECKLIST: MalaysiaChecklistItem[] = [
  {
    id: 'passport-umrah',
    stepNumber: '01',
    title: { bn: 'পাসপোর্টের মেয়াদ (ন্যূনতম ৬ মাস)', en: 'Passport Validity (6+ Months)' },
    description: { bn: 'মেশিন রিডেবল বা ই-পাসপোর্টে ন্যূনতম ২টি খালি পাতা থাকা প্রয়োজন।', en: 'MRP or e-Passport with at least 6 months validity and 2 blank pages.' },
    criticalPreBmet: true,
  },
  {
    id: 'photo-umrah',
    stepNumber: '02',
    title: { bn: 'সাদা ব্যাকগ্রাউন্ডের ডিজিটাল ছবি', en: 'White Background Studio Photos' },
    description: { bn: 'সাম্প্রতিক তোলা ল্যাব প্রিন্ট ও ডিজিটাল কপি।', en: 'Recent high-resolution portrait photos in white background.' },
    criticalPreBmet: true,
  },
  {
    id: 'nid-umrah',
    stepNumber: '03',
    title: { bn: 'জাতীয় পরিচয়পত্র / জন্ম নিবন্ধন', en: 'NID / Birth Certificate Copy' },
    description: { bn: 'পাসপোর্টের নামের সাথে NID-এর বানান মিল থাকা জরুরি।', en: 'Ensure name spelling matches passport identically.' },
    criticalPreBmet: true,
  },
  {
    id: 'vaccine-umrah',
    stepNumber: '04',
    title: { bn: 'মেনিনজাইটিস ও ফ্লু টিকা সনদ', en: 'Meningitis & Flu Vaccination' },
    description: { bn: 'ভ্রমণের অন্তত ১০ দিন আগে টিকা সম্পন্ন করে সনদ সাথে রাখুন।', en: 'Complete required vaccines at least 10 days before departure.' },
    criticalPreBmet: true,
  },
  {
    id: 'nusuk-app',
    stepNumber: '05',
    title: { bn: 'নুসুক অ্যাপ প্রোফাইল প্রস্তুতি', en: 'Nusuk App Profile Setup' },
    description: { bn: 'রওজাতুল জান্নাত জিয়ারাহ স্লট বুকিংয়ের জন্য মোবাইল অ্যাপ প্রস্তুত করুন।', en: 'Prepare Nusuk account for Rawdah appointment booking.' },
    criticalPreBmet: false,
  },
  {
    id: 'hotel-ticket',
    stepNumber: '06',
    title: { bn: 'হোটেল ও রিটার্ন টিকিট কনফার্মেশন', en: 'Hotel & Return Ticket Voucher' },
    description: { bn: 'মক্কা-মদিনা হোটেল বুকিং ও PNR ভাউচার প্রিন্ট কপি।', en: 'Carry printed Makkah/Madinah hotel and airline PNR vouchers.' },
    criticalPreBmet: true,
  },
  {
    id: 'ihram-kit',
    stepNumber: '07',
    title: { bn: 'ইহরাম পোশাক ও ট্রাভেল কিট', en: 'Ihram & Travel Essentials Kit' },
    description: { bn: 'ইহরাম, বেল্ট, প্রয়োজনীয় ওষুধ ও আন্তর্জাতিক প্লাগ অ্যাডাপ্টার।', en: 'Pack Ihram set, waist pouch, prescriptions, and universal adapter.' },
    criticalPreBmet: false,
  },
  {
    id: 'roaming-sim',
    stepNumber: '08',
    title: { bn: 'সৌদি সিম / eSIM ও জরুরি নম্বর', en: 'Saudi SIM / eSIM & Contacts' },
    description: { bn: 'গ্রুপ লিডার ও পরিবারের সাথে যোগাযোগের জন্য রোমিং বা eSIM।', en: 'Activate travel eSIM or local SIM plus emergency hotline list.' },
    criticalPreBmet: false,
  },
];

export const HOLIDAY_CHECKLIST: MalaysiaChecklistItem[] = [
  {
    id: 'hol-passport',
    stepNumber: '01',
    title: { bn: 'বৈধ পাসপোর্ট (৬+ মাস মেয়াদ)', en: 'Valid Passport (6+ Months)' },
    description: { bn: 'আন্তর্জাতিক ভ্রমণে ফিরতি তারিখ থেকে অন্তত ৬ মাস মেয়াদ রাখুন।', en: 'At least 6 months validity remaining beyond return date.' },
    criticalPreBmet: true,
  },
  {
    id: 'hol-bank',
    stepNumber: '02',
    title: { bn: 'ব্যাংক স্টেটমেন্ট ও সলভেন্সি', en: 'Bank Statement & Solvency' },
    description: { bn: 'ট্যুরিস্ট ভিসার জন্য বিগত ৬ মাসের সত্যায়িত ব্যাংক স্টেটমেন্ট।', en: 'Latest 6-month stamped bank statement & solvency certificate.' },
    criticalPreBmet: true,
  },
  {
    id: 'hol-job',
    stepNumber: '03',
    title: { bn: 'NOC / ট্রেড লাইসেন্স কপি', en: 'NOC / Trade License Copy' },
    description: { bn: 'চাকরিজীবীদের অফিসিয়াল NOC অথবা ব্যবসায়ীদের ট্রেড লাইসেন্স।', en: 'Employer NOC letter or valid business trade license.' },
    criticalPreBmet: true,
  },
  {
    id: 'hol-photo',
    stepNumber: '04',
    title: { bn: 'ভিসা সাইজ রঙিন ছবি', en: 'Visa-Compliant Studio Photos' },
    description: { bn: 'দেশ অনুযায়ী সাদা ব্যাকগ্রাউন্ডের সাম্প্রতিক ছবি।', en: 'Country-specific matte studio photos on white background.' },
    criticalPreBmet: true,
  },
  {
    id: 'hol-booking',
    stepNumber: '05',
    title: { bn: 'ফ্লাইট ও হোটেল রিজার্ভেশন', en: 'Confirmed Flight & Hotel Hold' },
    description: { bn: 'ভিসা আবেদনের জন্য ডেমো/কনফার্মড ইটিনারেরি ভাউচার।', en: 'Keep matching flight itinerary and hotel voucher ready.' },
    criticalPreBmet: true,
  },
  {
    id: 'hol-insurance',
    stepNumber: '06',
    title: { bn: 'ট্রাভেল মেডিকেল ইনস্যুরেন্স', en: 'Travel Medical Insurance' },
    description: { bn: 'জরুরি স্বাস্থ্যসেবা ও ব্যাগেজ সুরক্ষার জন্য ভ্রমণ বিমা।', en: 'Recommended coverage for medical emergencies & delays.' },
    criticalPreBmet: false,
  },
  {
    id: 'hol-forex',
    stepNumber: '07',
    title: { bn: 'পাসপোর্ট এন্ডোর্সমেন্ট / কার্ড', en: 'Forex Endorsement / Travel Card' },
    description: { bn: 'ডলার এন্ডোর্সমেন্ট ও আন্তর্জাতিক ডুয়াল-কারেন্সি কার্ড চালু রাখুন।', en: 'Enable international transactions on dual-currency card.' },
    criticalPreBmet: false,
  },
  {
    id: 'hol-esim',
    stepNumber: '08',
    title: { bn: 'ট্রাভেল eSIM ও অফলাইন ম্যাপ', en: 'Travel eSIM & Offline Maps' },
    description: { bn: 'বিমানবন্দরে পৌঁছানোর আগেই ডেটা প্যাক ও গুগল ম্যাপ সেভ করুন।', en: 'Activate travel eSIM and download offline destination maps.' },
    criticalPreBmet: false,
  },
];

export interface NichePreset {
  mode: NicheMode;
  label: LocalizedText;
  shortLabel: LocalizedText;
  defaultHeroTab: 'flights' | 'hotels' | 'visa' | 'packages';
  heroEyebrow: LocalizedText;
  heroTitlePrefix: LocalizedText;
  heroTitleAccent: LocalizedText;
  heroTitleSuffix: LocalizedText;
  heroSubtitle: LocalizedText;
  servicePillars: ServicePillar[];
  checklistBadge: LocalizedText;
  checklistTitle: LocalizedText;
  checklistSubtitle: LocalizedText;
  checklistImageSrc: string;
  checklistItems: MalaysiaChecklistItem[];
}

export const NICHE_PRESETS: Record<NicheMode, NichePreset> = {
  flights: {
    mode: 'flights',
    label: { bn: 'এয়ার টিকেট ও ওয়ার্ক পারমিট', en: 'Flights & Work Permit' },
    shortLabel: { bn: 'ফ্লাইট ও ভিসা', en: 'Flights & Visa' },
    defaultHeroTab: 'flights',
    heroEyebrow: {
      bn: 'হোয়াইট-লেবেল লাইভ ডেমো · B2C + B2B পোর্টাল',
      en: 'White-Label Live Demo · B2C + B2B Portal',
    },
    heroTitlePrefix: { bn: 'আধুনিক ', en: 'Modern ' },
    heroTitleAccent: { bn: 'ফ্লাইট বুকিং, ভিসা', en: 'Flight Booking, Visas' },
    heroTitleSuffix: { bn: ' ও ওয়ার্ক পারমিট পোর্টাল', en: ' & Work Permits' },
    heroSubtitle: {
      bn: 'লাইভ ফ্লাইট সার্চ, তাৎক্ষণিক ডেমো ই-টিকিট ভাউচার, B2B মার্কআপ সিমুলেটর, ওয়ার্ক পারমিট ও BMET চেকলিস্ট—একটি প্রিমিয়াম ওয়েবসাইটে সবকিছু।',
      en: 'Live flight search, instant branded demo e-ticket vouchers, B2B markup simulator, overseas work permits, and live PNR tracking in one polished portal.',
    },
    servicePillars: [
      {
        id: 'air-ticket',
        icon: 'plane',
        status: { bn: 'লাইভ ডেমো', en: 'Live Search' },
        statusTone: 'teal',
        title: { bn: 'এয়ার টিকেট ও তারিখ পরিবর্তন', en: 'Air Tickets & Date Change' },
        description: {
          bn: 'অভ্যন্তরীণ ও আন্তর্জাতিক রুটে লাইভ ফেয়ার তুলনা, ব্যাগেজ স্বচ্ছতা এবং দ্রুত তারিখ পরিবর্তনের সেবা।',
          en: 'Compare domestic and global fares with transparent taxes, baggage tags, and fast reissue workflows.',
        },
        metrics: [
          { value: { bn: '১৪+', en: '14+' }, label: { bn: 'এয়ারলাইন্স', en: 'Airlines' } },
          { value: { bn: '৳৫,৯৫০+', en: '৳5,950+' }, label: { bn: 'অভ্যন্তরীণ শুরু*', en: 'Domestic*' } },
          { value: { bn: 'PNR', en: 'PNR' }, label: { bn: 'তাৎক্ষণিক ভাউচার', en: 'Instant Voucher' } },
        ],
        ctaLabel: { bn: 'ফ্লাইট সার্চ করুন', en: 'Search Demo Flights' },
        targetSection: 'search',
      },
      {
        id: 'work-permit',
        icon: 'briefcase',
        status: { bn: 'চলমান', en: 'Active' },
        statusTone: 'orange',
        title: { bn: 'ওভারসিজ ওয়ার্ক পারমিট', en: 'Overseas Work Permits' },
        description: {
          bn: 'লাউস, ভিয়েতনাম, মালয়েশিয়া, মধ্যপ্রাচ্য ও ইউরোপে যাচাইকৃত প্যাকেজ ও ওভারটাইম স্যালারি ক্যালকুলেটর।',
          en: 'Guided work permit packages across Asia, Gulf, and Europe with live overtime earnings projections.',
        },
        metrics: [
          { value: { bn: '$৪০০–৬৮০', en: '$400–680' }, label: { bn: 'মাসিক বেতন*', en: 'Monthly Pay*' } },
          { value: { bn: '৩০–৯০ দিন', en: '30–90 Days' }, label: { bn: 'প্রসেসিং সময়', en: 'Processing' } },
          { value: { bn: '৮টি দেশ', en: '8 Countries' }, label: { bn: 'সক্রিয় রুট', en: 'Active Hubs' } },
        ],
        ctaLabel: { bn: 'প্যাকেজ দেখুন', en: 'View Open Packages' },
        targetSection: 'packages',
      },
      {
        id: 'visa-holiday',
        icon: 'globe',
        status: { bn: 'উপলব্ধ', en: 'Available' },
        statusTone: 'teal',
        title: { bn: 'ভিসা প্রসেসিং ও BMET গাইড', en: 'Visa & BMET Guidance' },
        description: {
          bn: '১২টি দেশের ভিসা ফি ডিরেক্টরি, ইন্টারেক্টিভ ৮-ধাপের BMET চেকলিস্ট এবং লাইভ স্ট্যাটাস ট্র্যাকার।',
          en: '12-country visa directory, interactive 8-step BMET document checklist, and live booking tracker.',
        },
        metrics: [
          { value: { bn: '১২টি দেশ', en: '12 Nations' }, label: { bn: 'ভিসা সহায়তা', en: 'Visa Support' } },
          { value: { bn: '৳৪,৫০০+', en: '৳4,500+' }, label: { bn: 'শুরু ফি*', en: 'Starts At*' } },
          { value: { bn: '৮ ধাপ', en: '8 Steps' }, label: { bn: 'চেকলিস্ট', en: 'Checklist' } },
        ],
        ctaLabel: { bn: 'ভিসা ফি দেখুন', en: 'Explore Visa Fees' },
        targetSection: 'visa',
      },
    ],
    checklistBadge: { bn: 'প্রাক-মেডিকেল ও BMET গাইড', en: 'Pre-Medical & BMET Guide' },
    checklistTitle: {
      bn: 'মেডিকেল ও ফ্লাইটের পূর্বে ৮টি বাধ্যতামূলক চেকলিস্ট',
      en: 'Interactive Pre-Medical & BMET Document Checklist',
    },
    checklistSubtitle: {
      bn: 'প্রস্তুতি যাচাই করতে প্রতিটি ধাপে টিক দিন। আপনার ব্রাউজারে স্বয়ংক্রিয়ভাবে সংরক্ষিত থাকবে।',
      en: 'Check off each mandatory document as you prepare. Progress saves locally in your browser.',
    },
    checklistImageSrc: '/assets/showcase/dest-malaysia-kl.jpg',
    checklistItems: MALAYSIA_2026_CHECKLIST,
  },
  hajj: {
    mode: 'hajj',
    label: { bn: 'হজ ও ওমরাহ এজেন্সি', en: 'Hajj & Umrah' },
    shortLabel: { bn: 'হজ ও ওমরাহ', en: 'Hajj & Umrah' },
    defaultHeroTab: 'packages',
    heroEyebrow: {
      bn: 'হজ ও ওমরাহ পোর্টাল ডেমো · হোয়াইট-লেবেল',
      en: 'Hajj & Umrah Portal Demo · White-Label',
    },
    heroTitlePrefix: { bn: 'পবিত্র ', en: 'Trusted ' },
    heroTitleAccent: { bn: 'হজ ও ওমরাহ প্যাকেজ', en: 'Hajj & Umrah Packages' },
    heroTitleSuffix: { bn: ' এবং ফ্লাইট বুকিং', en: ' & Sacred Travel' },
    heroSubtitle: {
      bn: 'ইকোনমি, স্ট্যান্ডার্ড ও ৫-স্টার ক্লক টাওয়ার প্যাকেজ, হারাম শরীফ থেকে হোটেলের দূরত্ব, জিয়ারাহ গাইড এবং ইনস্ট্যান্ট ডেমো ভাউচার প্রিভিউ।',
      en: 'Compare Economy, Standard, and VIP 5-Star Umrah packages with Haram walking distances, Ziyarat inclusions, and instant branded demo vouchers.',
    },
    servicePillars: [
      {
        id: 'work-permit',
        icon: 'globe',
        status: { bn: 'জনপ্রিয়', en: 'Featured' },
        statusTone: 'orange',
        title: { bn: 'ওমরাহ গ্রুপ ও ফ্যামিলি প্যাকেজ', en: 'Umrah & Family Packages' },
        description: {
          bn: '৭, ১০ ও ১৪ দিনের ইকোনমি থেকে ৫-স্টার ক্লক টাওয়ার ওমরাহ প্যাকেজ—হোটেলের দূরত্ব ও সম্পূর্ণ বিবরণসহ।',
          en: '7, 10, and 14-day packages from Economy to 5-Star Clock Tower stays with clear hotel proximity.',
        },
        metrics: [
          { value: { bn: '১২০ মি.', en: '120m' }, label: { bn: 'হারাম দূরত্ব', en: 'To Haram' } },
          { value: { bn: '৳১.৪৫L+', en: '৳145k+' }, label: { bn: 'শুরু প্যাকেজ*', en: 'Starts At*' } },
          { value: { bn: 'জিয়ারাহ', en: 'Ziyarat' }, label: { bn: 'গাইডেড ট্যুর', en: 'Guided' } },
        ],
        ctaLabel: { bn: 'ওমরাহ প্যাকেজ দেখুন', en: 'View Umrah Packages' },
        targetSection: 'packages',
      },
      {
        id: 'air-ticket',
        icon: 'plane',
        status: { bn: 'সরাসরি ফ্লাইট', en: 'Direct' },
        statusTone: 'teal',
        title: { bn: 'জেদ্দা ও মদিনা এয়ার টিকেট', en: 'Jeddah & Madinah Flights' },
        description: {
          bn: 'সৌদিয়া, বিমান বাংলাদেশ ও কাতার এয়ারওয়েজের সরাসরি ও ট্রানজিট ফ্লাইট, ব্যাগেজ ও জমজম সহায়তা।',
          en: 'Live demo search for Saudia, Biman, and Qatar flights with transparent baggage allowances.',
        },
        metrics: [
          { value: { bn: '৪৬ কেজি', en: '46kg' }, label: { bn: 'সর্বোচ্চ ব্যাগেজ', en: 'Max Baggage' } },
          { value: { bn: '২৪/৭', en: '24/7' }, label: { bn: 'রি-ইস্যু ডেস্ক', en: 'Reissue Desk' } },
          { value: { bn: 'PNR', en: 'PNR' }, label: { bn: 'ই-টিকিট ডেমো', en: 'Demo Voucher' } },
        ],
        ctaLabel: { bn: 'ফ্লাইট খুঁজুন', en: 'Search Flights' },
        targetSection: 'search',
      },
      {
        id: 'visa-holiday',
        icon: 'briefcase',
        status: { bn: 'উপলব্ধ', en: 'Ready' },
        statusTone: 'teal',
        title: { bn: 'ওমরাহ ই-ভিসা ও হোটেল রিজার্ভেশন', en: 'Umrah e-Visa & Hotels' },
        description: {
          bn: 'দ্রুত ই-ভিসা প্রসেসিং, মক্কা-মদিনা হোটেল বুকিং, ভ্যাকসিন ও নুসুক অ্যাপ গাইডলাইন।',
          en: 'Streamlined Umrah e-Visa preparation, Makkah/Madinah hotels, and Nusuk checklist.',
        },
        metrics: [
          { value: { bn: '৩–৫ দিন', en: '3–5 Days' }, label: { bn: 'ই-ভিসা সময়', en: 'e-Visa Time' } },
          { value: { bn: '৮ ধাপ', en: '8 Steps' }, label: { bn: 'ওমরাহ চেকলিস্ট', en: 'Checklist' } },
          { value: { bn: 'ট্র্যাকার', en: 'Tracker' }, label: { bn: 'লাইভ স্ট্যাটাস', en: 'Live Status' } },
        ],
        ctaLabel: { bn: 'চেকলিস্ট দেখুন', en: 'Open Umrah Checklist' },
        targetSection: 'malaysia-2026',
      },
    ],
    checklistBadge: { bn: 'ওমরাহ ও হজ প্রস্তুতি গাইড', en: 'Umrah & Hajj Checklist' },
    checklistTitle: {
      bn: 'যাত্রার পূর্বে ৮টি প্রয়োজনীয় ওমরাহ ও হজ প্রস্তুতি',
      en: 'Interactive 8-Step Umrah & Hajj Preparation Checklist',
    },
    checklistSubtitle: {
      bn: 'পাসপোর্ট, ভ্যাকসিন, নুসুক অ্যাপ ও ইহরাম প্রস্তুতি টিক দিয়ে যাচাই করুন।',
      en: 'Track passport validity, vaccination, Nusuk setup, and hotel vouchers before departure.',
    },
    checklistImageSrc: '/assets/showcase/dest-gulf-dubai.jpg',
    checklistItems: HAJJ_CHECKLIST,
  },
  holiday: {
    mode: 'holiday',
    label: { bn: 'হলিডে ট্যুর ও ভিজিট ভিসা', en: 'Holiday & Tourist Visa' },
    shortLabel: { bn: 'হলিডে ও ভিসা', en: 'Holiday & Visa' },
    defaultHeroTab: 'hotels',
    heroEyebrow: {
      bn: 'আধুনিক OTA ও হলিডে পোর্টাল ডেমো',
      en: 'Modern OTA & Holiday Portal Demo',
    },
    heroTitlePrefix: { bn: 'স্বপ্নের ', en: 'Curated ' },
    heroTitleAccent: { bn: 'হলিডে ট্যুর, হোটেল', en: 'Holidays, Hotels' },
    heroTitleSuffix: { bn: ' ও ট্যুরিস্ট ভিসা', en: ' & Tourist Visas' },
    heroSubtitle: {
      bn: 'কক্সবাজার, সাজেক, দুবাই, থাইল্যান্ড ও মালয়েশিয়া ট্যুর প্যাকেজ, হোটেল সার্চ, ভিসা ফি ডিরেক্টরি ও ইনস্ট্যান্ট ভাউচার—সব এক প্ল্যাটফর্মে।',
      en: "Explore Cox's Bazar, Sajek, Dubai, Thailand, and Malaysia tour packages, instant hotel search, visa fee directory, and branded demo vouchers.",
    },
    servicePillars: [
      {
        id: 'work-permit',
        icon: 'globe',
        status: { bn: 'ট্রেন্ডিং', en: 'Trending' },
        statusTone: 'orange',
        title: { bn: 'অভ্যন্তরীণ ও আন্তর্জাতিক ট্যুর', en: 'Holiday Tour Packages' },
        description: {
          bn: 'কক্সবাজার, সাজেক, দুবাই, ব্যাংকক ও কুয়ালালামপুরের রেডিমেড ফ্যামিলি ও কাপল প্যাকেজ।',
          en: 'All-inclusive domestic and international holiday itineraries with transparent pricing.',
        },
        metrics: [
          { value: { bn: '৳৮,৯০০+', en: '৳8,900+' }, label: { bn: 'শুরু প্যাকেজ*', en: 'Starts At*' } },
          { value: { bn: '৬+ স্পট', en: '6+ Spots' }, label: { bn: 'জনপ্রিয় গন্তব্য', en: 'Destinations' } },
          { value: { bn: 'কাস্টম', en: 'Custom' }, label: { bn: 'গ্রুপ ট্যুর', en: 'Group Plans' } },
        ],
        ctaLabel: { bn: 'ট্যুর প্যাকেজ দেখুন', en: 'Explore Holidays' },
        targetSection: 'packages',
      },
      {
        id: 'air-ticket',
        icon: 'plane',
        status: { bn: 'লাইভ ডেমো', en: 'Live Demo' },
        statusTone: 'teal',
        title: { bn: 'ফ্লাইট ও রিসোর্ট বুকিং', en: 'Flights & Hotel Booking' },
        description: {
          bn: 'সাশ্রয়ী ফ্লাইট তুলনা, ৪/৫-স্টার হোটেল রিজার্ভেশন এবং তাৎক্ষণিক ডেমো ই-ভাউচার।',
          en: 'Live fare search, resort star filters, and instant printable booking vouchers.',
        },
        metrics: [
          { value: { bn: '১৪+', en: '14+' }, label: { bn: 'এয়ারলাইন্স', en: 'Airlines' } },
          { value: { bn: '৫-স্টার', en: '5-Star' }, label: { bn: 'হোটেল ডিল', en: 'Resort Deals' } },
          { value: { bn: 'bKash', en: 'bKash' }, label: { bn: 'ডেমো অফার ব্যাজ', en: 'Demo Offers' } },
        ],
        ctaLabel: { bn: 'হোটেল ও ফ্লাইট খুঁজুন', en: 'Search Now' },
        targetSection: 'search',
      },
      {
        id: 'visa-holiday',
        icon: 'briefcase',
        status: { bn: 'উপলব্ধ', en: 'Available' },
        statusTone: 'teal',
        title: { bn: 'ট্যুরিস্ট ভিসা ও চেকলিস্ট', en: 'Tourist Visa Assistance' },
        description: {
          bn: '১২টি দেশের ভিসা ফি, প্রসেসিং সময় এবং ব্যাংক স্টেটমেন্ট/NOC প্রস্তুতি চেকলিস্ট।',
          en: 'Check visa fees across 12 countries and track tourist visa documents interactively.',
        },
        metrics: [
          { value: { bn: '১২টি দেশ', en: '12 Nations' }, label: { bn: 'ভিসা সহায়তা', en: 'Visa Support' } },
          { value: { bn: '৳৪,৫০০+', en: '৳4,500+' }, label: { bn: 'শুরু ফি*', en: 'Starts At*' } },
          { value: { bn: '৮ ধাপ', en: '8 Steps' }, label: { bn: 'ভিসা চেকলিস্ট', en: 'Checklist' } },
        ],
        ctaLabel: { bn: 'ভিসা ফি দেখুন', en: 'Check Visa Fees' },
        targetSection: 'visa',
      },
    ],
    checklistBadge: { bn: 'ট্যুরিস্ট ভিসা ও ভ্রমণ চেকলিস্ট', en: 'Tourist Visa Checklist' },
    checklistTitle: {
      bn: 'আন্তর্জাতিক হলিডের আগে ৮টি জরুরি প্রস্তুতি',
      en: 'Interactive 8-Step Tourist Visa & Trip Checklist',
    },
    checklistSubtitle: {
      bn: 'পাসপোর্ট, ব্যাংক স্টেটমেন্ট, NOC ও ট্রাভেল ইনস্যুরেন্স টিক দিয়ে যাচাই করুন।',
      en: 'Verify passport, bank statements, employer NOC, and travel insurance before applying.',
    },
    checklistImageSrc: '/assets/showcase/travel-holiday.jpg',
    checklistItems: HOLIDAY_CHECKLIST,
  },
};

export function getDemoTrackingRecords(
  prefix: string,
  mode: NicheMode
): DemoTrackingRecord[] {
  const safePrefix = (prefix.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3) || 'TRV');

  const secondRecord: DemoTrackingRecord =
    mode === 'hajj'
      ? {
          referenceId: `${safePrefix}-UMR-2026`,
          serviceLabel: { bn: 'ওমরাহ প্যাকেজ বুকিং', en: 'Umrah Package Booking' },
          applicantName: { bn: 'মাহমুদুল হাসান (ডেমো)', en: 'Mahmudul Hasan (Demo)' },
          destination: { bn: 'মক্কা ও মদিনা (১০ দিন)', en: 'Makkah & Madinah (10 Days)' },
          statusLabel: { bn: 'ওমরাহ ভিসা চলমান', en: 'Umrah Visa Processing' },
          statusTone: 'orange',
          updatedAt: { bn: 'ডেমো আপডেট: ধাপ ৩ / ৪', en: 'Demo Status: Step 3 of 4' },
          stages: [
            { label: { bn: 'বুকিং ও ডিপোজিট গ্রহণ', en: 'Booking Logged' }, completed: true, dateNote: { bn: 'সম্পন্ন', en: 'Done' } },
            { label: { bn: 'পাসপোর্ট ও ভ্যাকসিন যাচাই', en: 'Passport & Vaccine Check' }, completed: true, dateNote: { bn: 'সম্পন্ন', en: 'Done' } },
            { label: { bn: 'ই-ভিসা ও হোটেল বরাদ্দ', en: 'e-Visa & Hotel Allotment' }, completed: false, current: true, dateNote: { bn: 'চলমান', en: 'In Progress' } },
            { label: { bn: 'গ্রুপ ফ্লাইট কনফার্মেশন', en: 'Group Flight Ready' }, completed: false, dateNote: { bn: 'অপেক্ষমাণ', en: 'Pending' } },
          ],
        }
      : mode === 'holiday'
        ? {
            referenceId: `${safePrefix}-PKG-2026`,
            serviceLabel: { bn: 'হলিডে ট্যুর প্যাকেজ', en: 'Holiday Tour Package' },
            applicantName: { bn: 'সাদিয়া রহমান (ডেমো)', en: 'Sadia Rahman (Demo)' },
            destination: { bn: 'দুবাই ৫ দিন / ৪ রাত', en: 'Dubai 5D / 4N Tour' },
            statusLabel: { bn: 'হোটেল ভাউচার প্রস্তুত', en: 'Hotel Voucher Ready' },
            statusTone: 'orange',
            updatedAt: { bn: 'ডেমো আপডেট: ধাপ ৩ / ৪', en: 'Demo Status: Step 3 of 4' },
            stages: [
              { label: { bn: 'ট্যুর রিকোয়েস্ট গ্রহণ', en: 'Tour Request Logged' }, completed: true, dateNote: { bn: 'সম্পন্ন', en: 'Done' } },
              { label: { bn: 'ফ্লাইট সিট কনফার্ম', en: 'Flight Seats Confirmed' }, completed: true, dateNote: { bn: 'সম্পন্ন', en: 'Done' } },
              { label: { bn: 'হোটেল ও সাফারি ভাউচার', en: 'Hotel & Safari Voucher' }, completed: false, current: true, dateNote: { bn: 'চলমান', en: 'In Progress' } },
              { label: { bn: 'ফাইনাল ট্রাভেল কিট', en: 'Final Travel Kit' }, completed: false, dateNote: { bn: 'অপেক্ষমাণ', en: 'Pending' } },
            ],
          }
        : {
            referenceId: `${safePrefix}-VSA-2026`,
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
          };

  return [
    {
      referenceId: `${safePrefix}-TKT-2026`,
      serviceLabel: { bn: 'আন্তর্জাতিক এয়ার টিকেট', en: 'International Air Ticket' },
      applicantName: { bn: 'তানভীর হোসেন (ডেমো)', en: 'Tanvir Hossain (Demo)' },
      destination: { bn: 'ঢাকা (DAC) → দুবাই (DXB)', en: 'Dhaka (DAC) → Dubai (DXB)' },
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
    secondRecord,
    {
      referenceId: `${safePrefix}-CHG-2026`,
      serviceLabel: { bn: 'টিকিটের তারিখ পরিবর্তন', en: 'Ticket Date Change' },
      applicantName: { bn: 'আরিফুল ইসলাম (ডেমো)', en: 'Ariful Islam (Demo)' },
      destination: { bn: 'ঢাকা (DAC) → কুয়ালালামপুর (KUL)', en: 'Dhaka (DAC) → Kuala Lumpur (KUL)' },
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
}
