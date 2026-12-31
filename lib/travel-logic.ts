import type {
  DemoTrackingRecord,
  GalleryItem,
  Language,
  MalaysiaChecklistItem,
  OpenPosition,
  ServiceTarget,
} from './agency-data';

export type InquiryServiceType = ServiceTarget;

export interface BookingInquiryInput {
  serviceType: InquiryServiceType;
  fullName: string;
  phone: string;
  routeOrCountry: string;
  preferredDate: string;
  passengers: number;
  notes?: string;
}

export interface ValidationErrors {
  fullName?: string;
  phone?: string;
  routeOrCountry?: string;
  preferredDate?: string;
  passengers?: string;
}

export interface SubmittedInquiry extends BookingInquiryInput {
  referenceId: string;
  submittedAt: string;
  summaryText: string;
}

const PHONE_REGEX = /^(?:\+?8801[3-9]\d{8}|01[3-9]\d{8}|(?:\+?8801700000000)|01700000000|\+?[1-9]\d{7,14})$/;

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s()-]/g, '');
}

export function getDefaultTravelDate(daysAhead = 14, now: Date = new Date()): string {
  const target = new Date(now.getTime());
  target.setUTCDate(target.getUTCDate() + daysAhead);
  const year = target.getUTCFullYear();
  const month = String(target.getUTCMonth() + 1).padStart(2, '0');
  const day = String(target.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateInquiryInput(
  input: BookingInquiryInput,
  lang: Language = 'en'
): {
  valid: boolean;
  errors: ValidationErrors;
} {
  const errors: ValidationErrors = {};

  const trimmedName = input.fullName.trim();
  if (!trimmedName || trimmedName.length < 2) {
    errors.fullName =
      lang === 'bn'
        ? 'অনুগ্রহ করে যাত্রী বা আবেদনকারীর পূর্ণ নাম লিখুন (কমপক্ষে ২ অক্ষর)।'
        : 'Please enter passenger full name (at least 2 characters).';
  }

  const cleanedPhone = normalizePhone(input.phone.trim());
  if (!cleanedPhone) {
    errors.phone =
      lang === 'bn'
        ? 'ডেমো অথবা যোগাযোগ নম্বর প্রদান করুন (যেমন: 01700-000000)।'
        : 'Please enter a contact or demo number (e.g. 01700-000000).';
  } else if (!PHONE_REGEX.test(cleanedPhone)) {
    errors.phone =
      lang === 'bn'
        ? 'সঠিক নম্বর ফরম্যাট লিখুন (যেমন: 01700-000000)।'
        : 'Enter a valid Bangladesh or international phone format (e.g. 01700-000000).';
  }

  if (!input.routeOrCountry.trim()) {
    errors.routeOrCountry =
      lang === 'bn'
        ? 'অনুগ্রহ করে রুট অথবা গন্তব্য দেশ নির্বাচন করুন।'
        : 'Please select or enter a destination route or country.';
  }

  if (!input.preferredDate.trim()) {
    errors.preferredDate =
      lang === 'bn'
        ? 'ভ্রমণ বা আবেদনের সম্ভাব্য তারিখ নির্বাচন করুন।'
        : 'Please choose your target travel or appointment date.';
  }

  if (!Number.isInteger(input.passengers) || input.passengers < 1 || input.passengers > 25) {
    errors.passengers =
      lang === 'bn'
        ? 'যাত্রী সংখ্যা ১ থেকে ২৫ এর মধ্যে হতে হবে।'
        : 'Passenger count must be between 1 and 25.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateBookingReference(
  serviceType: InquiryServiceType,
  sequenceNumber: number,
  prefix = 'TRV'
): string {
  const prefixMap: Record<InquiryServiceType, string> = {
    'air-ticket': 'TKT',
    'date-change': 'CHG',
    'work-visa': 'VSA',
    'holiday-package': 'PKG',
  };
  const safePrefix =
    prefix.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3) || 'TRV';
  const padded = String(Math.max(1, sequenceNumber)).padStart(4, '0');
  return `${safePrefix}-${prefixMap[serviceType]}-${padded}`;
}

export function buildDemoInquirySummary(
  inquiry: BookingInquiryInput,
  referenceId: string,
  lang: Language = 'en',
  agencyName?: string
): string {
  const serviceLabels: Record<InquiryServiceType, { bn: string; en: string }> = {
    'air-ticket': { bn: 'নতুন এয়ার টিকেট বুকিং', en: 'New Air Ticket Booking' },
    'date-change': {
      bn: 'টিকিটের তারিখ পরিবর্তন / মেয়াদ বৃদ্ধি',
      en: 'Ticket Date Change / Validity Extension',
    },
    'work-visa': { bn: 'ওভারসিজ ওয়ার্ক পারমিট ভিসা', en: 'Overseas Work Permit Visa' },
    'holiday-package': { bn: 'হলিডে ও হোটেল প্যাকেজ', en: 'Holiday & Hotel Tour Package' },
  };

  const resolvedBrand =
    agencyName?.trim() ||
    (lang === 'bn'
      ? 'স্কাইলাইন ট্যুরস অ্যান্ড ট্রাভেলস'
      : 'Skyline Tours & Travels');

  const lines = [
    lang === 'bn'
      ? `${resolvedBrand} (ডেমো সারাংশ)`
      : `${resolvedBrand} (Demo Summary)`,
    `${lang === 'bn' ? 'রেফারেন্স' : 'Reference'}: ${referenceId}`,
    `${lang === 'bn' ? 'সেবা' : 'Service'}: ${serviceLabels[inquiry.serviceType][lang]}`,
    `${lang === 'bn' ? 'নাম' : 'Name'}: ${inquiry.fullName.trim()}`,
    `${lang === 'bn' ? 'যোগাযোগ (ডেমো)' : 'Contact (Demo)'}: ${inquiry.phone.trim()}`,
    `${lang === 'bn' ? 'রুট / দেশ' : 'Route / Country'}: ${inquiry.routeOrCountry.trim()}`,
    `${lang === 'bn' ? 'সম্ভাব্য তারিখ' : 'Preferred Date'}: ${inquiry.preferredDate.trim()}`,
    `${lang === 'bn' ? 'যাত্রী সংখ্যা' : 'Travelers'}: ${inquiry.passengers}`,
  ];

  if (inquiry.notes && inquiry.notes.trim()) {
    lines.push(`${lang === 'bn' ? 'নোট' : 'Notes'}: ${inquiry.notes.trim()}`);
  }

  return lines.join('\n');
}

export function lookupTrackingRecord(
  query: string,
  sessionSubmissions: SubmittedInquiry[],
  demoRecords: DemoTrackingRecord[]
): DemoTrackingRecord | null {
  const normalized = query.trim().toUpperCase();
  if (!normalized) return null;

  const sessionMatch = sessionSubmissions.find(
    (item) => item.referenceId.toUpperCase() === normalized
  );
  if (sessionMatch) {
    const serviceLabelMap: Record<InquiryServiceType, { bn: string; en: string }> = {
      'air-ticket': { bn: 'এয়ার টিকেট বুকিং', en: 'Air Ticket Booking' },
      'date-change': { bn: 'তারিখ পরিবর্তন', en: 'Ticket Date Change' },
      'work-visa': { bn: 'ওয়ার্ক পারমিট ভিসা', en: 'Work Permit Visa' },
      'holiday-package': { bn: 'হলিডে প্যাকেজ', en: 'Holiday Package' },
    };

    return {
      referenceId: sessionMatch.referenceId,
      serviceLabel: serviceLabelMap[sessionMatch.serviceType],
      applicantName: {
        bn: sessionMatch.fullName,
        en: sessionMatch.fullName,
      },
      destination: {
        bn: sessionMatch.routeOrCountry,
        en: sessionMatch.routeOrCountry,
      },
      statusLabel: {
        bn: 'সেশনে জমা হয়েছে (ডেমো)',
        en: 'Submitted in Session (Demo)',
      },
      statusTone: 'teal',
      updatedAt: {
        bn: `জমার সময়: ${sessionMatch.submittedAt}`,
        en: `Logged at ${sessionMatch.submittedAt}`,
      },
      stages: [
        {
          label: { bn: 'ডেমো রিকোয়েস্ট গ্রহণ', en: 'Demo Request Logged' },
          completed: true,
          dateNote: { bn: 'সম্পন্ন', en: 'Done' },
        },
        {
          label: { bn: 'ডেস্ক রিভিউ চলমান', en: 'Desk Review' },
          completed: false,
          current: true,
          dateNote: { bn: 'চলমান', en: 'In Progress' },
        },
        {
          label: { bn: 'ভাড়া / ডকুমেন্ট যাচাই', en: 'Fare / Document Check' },
          completed: false,
          dateNote: { bn: 'অপেক্ষমাণ', en: 'Pending' },
        },
        {
          label: { bn: 'চূড়ান্ত কনফার্মেশন', en: 'Final Confirmation' },
          completed: false,
          dateNote: { bn: 'অপেক্ষমাণ', en: 'Pending' },
        },
      ],
    };
  }

  return (
    demoRecords.find((record) => record.referenceId.toUpperCase() === normalized) ?? null
  );
}

export interface ChecklistProgress {
  completedCount: number;
  totalCount: number;
  percentage: number;
  readyForMedical: boolean;
  missingCriticalIds: string[];
}

export function calculateChecklistProgress(
  items: MalaysiaChecklistItem[],
  checkedIds: ReadonlySet<string> | string[]
): ChecklistProgress {
  const checkedSet = checkedIds instanceof Set ? checkedIds : new Set(checkedIds);
  const totalCount = items.length;
  if (totalCount === 0) {
    return {
      completedCount: 0,
      totalCount: 0,
      percentage: 0,
      readyForMedical: false,
      missingCriticalIds: [],
    };
  }

  let completedCount = 0;
  const missingCriticalIds: string[] = [];

  for (const item of items) {
    if (checkedSet.has(item.id)) {
      completedCount += 1;
    } else if (item.criticalPreBmet) {
      missingCriticalIds.push(item.id);
    }
  }

  const percentage = Math.round((completedCount / totalCount) * 100);
  return {
    completedCount,
    totalCount,
    percentage,
    readyForMedical: completedCount === totalCount && missingCriticalIds.length === 0,
    missingCriticalIds,
  };
}

export interface EarningsEstimate {
  baseBDT: number;
  overtimeBDT: number;
  totalMonthlyBDT: number;
  usdEquivalent: number;
}

export function estimateMonthlyEarnings(
  pkg: Pick<OpenPosition, 'baseSalaryAmount' | 'baseSalaryCurrency' | 'overtimeHourlyRateBDT'>,
  dailyOvertimeHours: number,
  workingDaysPerMonth = 26,
  usdToBdtRate = 120
): EarningsEstimate {
  const clampedOt = Math.max(0, Math.min(5, dailyOvertimeHours));
  const baseBDT =
    pkg.baseSalaryCurrency === 'USD'
      ? Math.round(pkg.baseSalaryAmount * usdToBdtRate)
      : pkg.baseSalaryAmount;
  const overtimeBDT = Math.round(clampedOt * workingDaysPerMonth * pkg.overtimeHourlyRateBDT);
  const totalMonthlyBDT = baseBDT + overtimeBDT;
  const usdEquivalent = Math.round(totalMonthlyBDT / usdToBdtRate);

  return {
    baseBDT,
    overtimeBDT,
    totalMonthlyBDT,
    usdEquivalent,
  };
}

export function filterPositionsByCountry(
  positions: OpenPosition[],
  countryKey: string
): OpenPosition[] {
  if (countryKey === 'all') return positions;
  return positions.filter((pos) => pos.countryKey === countryKey);
}

export function filterGalleryItems(
  items: GalleryItem[],
  category: 'all' | GalleryItem['category']
): GalleryItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}
