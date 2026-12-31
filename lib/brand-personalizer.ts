export type NicheMode = 'flights' | 'hajj' | 'holiday';
export type ThemeKey = 'teal' | 'navy' | 'emerald' | 'indigo';
export type LanguageCode = 'bn' | 'en';

export interface BrandProfile {
  agencyNameEn: string;
  agencyNameBn: string;
  cityEn: string;
  cityBn: string;
  monogram: string;
  trackingPrefix: string;
  demoPhone: string;
  demoEmail: string;
  demoLicense: string;
  mode: NicheMode;
  theme: ThemeKey;
  lang: LanguageCode;
  showControlBar: boolean;
  isPersonalized: boolean;
}

export const DEFAULT_BRAND: BrandProfile = {
  agencyNameEn: 'Skyline Tours & Travels',
  agencyNameBn: 'স্কাইলাইন ট্যুরস অ্যান্ড ট্রাভেলস',
  cityEn: 'Dhaka',
  cityBn: 'ঢাকা',
  monogram: 'ST',
  trackingPrefix: 'TRV',
  demoPhone: '+880 1700-000000',
  demoEmail: 'demo@skyline-travels.example',
  demoLicense: 'ATAB / IATA-0000 (Demo)',
  mode: 'flights',
  theme: 'teal',
  lang: 'bn',
  showControlBar: true,
  isPersonalized: false,
};

const VALID_MODES: readonly NicheMode[] = ['flights', 'hajj', 'holiday'];
const VALID_THEMES: readonly ThemeKey[] = ['teal', 'navy', 'emerald', 'indigo'];
const VALID_LANGS: readonly LanguageCode[] = ['bn', 'en'];

export function sanitizeBrandInput(
  raw: string | null | undefined,
  maxLen = 48
): string {
  if (!raw) return '';
  return raw
    .replace(/<[^>]*>/g, '')
    .replace(/[<>"'`]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function deriveMonogram(name: string): string {
  const cleaned = sanitizeBrandInput(name, 64);
  if (!cleaned) return 'TR';

  const words = cleaned
    .split(/[\s&/,-]+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 0);

  if (words.length >= 2) {
    const first = Array.from(words[0])[0] ?? '';
    const second = Array.from(words[1])[0] ?? '';
    const combined = `${first}${second}`.toUpperCase();
    return combined || 'TR';
  }

  const chars = Array.from(words[0] ?? cleaned);
  if (chars.length >= 2) {
    return `${chars[0]}${chars[1]}`.toUpperCase();
  }
  return (chars[0] ?? 'T').toUpperCase();
}

export function deriveTrackingPrefix(name: string): string {
  const cleaned = sanitizeBrandInput(name, 64);
  if (!cleaned) return 'TRV';

  const asciiWords = cleaned
    .split(/[\s&/,-]+/)
    .map((w) => w.replace(/[^A-Za-z]/g, ''))
    .filter((w) => w.length > 0);

  if (asciiWords.length >= 2) {
    const initials = asciiWords
      .slice(0, 3)
      .map((w) => w[0].toUpperCase())
      .join('');
    if (initials.length >= 2) {
      return initials.length === 2 ? `${initials}X` : initials;
    }
  }

  const allAscii = cleaned.replace(/[^A-Za-z]/g, '').toUpperCase();
  if (allAscii.length >= 2) {
    return allAscii.slice(0, 3).padEnd(3, 'X');
  }

  return 'TRV';
}

export function deriveDemoEmail(name: string): string {
  const slug = sanitizeBrandInput(name, 48)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);

  if (!slug) return DEFAULT_BRAND.demoEmail;
  return `demo@${slug}.example`;
}

export function applyCustomBrandIdentity(
  current: BrandProfile,
  nextAgencyName: string,
  nextCity: string
): BrandProfile {
  const agency = sanitizeBrandInput(nextAgencyName, 48);
  const city = sanitizeBrandInput(nextCity, 32);

  if (!agency) {
    return {
      ...current,
      agencyNameEn: DEFAULT_BRAND.agencyNameEn,
      agencyNameBn: DEFAULT_BRAND.agencyNameBn,
      cityEn: city || DEFAULT_BRAND.cityEn,
      cityBn: city || DEFAULT_BRAND.cityBn,
      monogram: DEFAULT_BRAND.monogram,
      trackingPrefix: DEFAULT_BRAND.trackingPrefix,
      demoEmail: DEFAULT_BRAND.demoEmail,
      isPersonalized: Boolean(city),
    };
  }

  return {
    ...current,
    agencyNameEn: agency,
    agencyNameBn: agency,
    cityEn: city || current.cityEn,
    cityBn: city || current.cityBn,
    monogram: deriveMonogram(agency),
    trackingPrefix: deriveTrackingPrefix(agency),
    demoEmail: deriveDemoEmail(agency),
    isPersonalized: true,
  };
}

export function parseBrandFromSearchParams(search: string): BrandProfile {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const agency = sanitizeBrandInput(params.get('agency'), 48);
  const city = sanitizeBrandInput(params.get('city'), 32);

  const rawMode = (params.get('mode') ?? '').toLowerCase() as NicheMode;
  const mode: NicheMode = VALID_MODES.includes(rawMode)
    ? rawMode
    : DEFAULT_BRAND.mode;

  const rawTheme = (params.get('theme') ?? '').toLowerCase() as ThemeKey;
  const theme: ThemeKey = VALID_THEMES.includes(rawTheme)
    ? rawTheme
    : DEFAULT_BRAND.theme;

  const rawLang = (params.get('lang') ?? '').toLowerCase() as LanguageCode;
  const lang: LanguageCode = VALID_LANGS.includes(rawLang)
    ? rawLang
    : DEFAULT_BRAND.lang;

  const rawBar = params.get('bar');
  const showControlBar = rawBar !== '0';

  if (!agency && !city) {
    return {
      ...DEFAULT_BRAND,
      mode,
      theme,
      lang,
      showControlBar,
      isPersonalized: false,
    };
  }

  return {
    ...DEFAULT_BRAND,
    agencyNameEn: agency || DEFAULT_BRAND.agencyNameEn,
    agencyNameBn: agency || DEFAULT_BRAND.agencyNameBn,
    cityEn: city || DEFAULT_BRAND.cityEn,
    cityBn: city || DEFAULT_BRAND.cityBn,
    monogram: agency ? deriveMonogram(agency) : DEFAULT_BRAND.monogram,
    trackingPrefix: agency
      ? deriveTrackingPrefix(agency)
      : DEFAULT_BRAND.trackingPrefix,
    demoEmail: agency ? deriveDemoEmail(agency) : DEFAULT_BRAND.demoEmail,
    mode,
    theme,
    lang,
    showControlBar,
    isPersonalized: true,
  };
}

export function buildShareableDemoUrl(
  baseUrl: string,
  profile: Pick<
    BrandProfile,
    'agencyNameEn' | 'cityEn' | 'mode' | 'theme' | 'lang' | 'showControlBar'
  >,
  hideBarForClient = false
): string {
  const cleanBase = baseUrl.split('?')[0].split('#')[0];
  const params = new URLSearchParams();

  const agency = sanitizeBrandInput(profile.agencyNameEn, 48);
  const city = sanitizeBrandInput(profile.cityEn, 32);

  if (agency && agency !== DEFAULT_BRAND.agencyNameEn) {
    params.set('agency', agency);
  }
  if (city && city !== DEFAULT_BRAND.cityEn) {
    params.set('city', city);
  }
  params.set('mode', profile.mode);
  params.set('theme', profile.theme);
  params.set('lang', profile.lang);
  if (hideBarForClient || !profile.showControlBar) {
    params.set('bar', '0');
  }

  const query = params.toString();
  return query ? `${cleanBase}?${query}` : cleanBase;
}
