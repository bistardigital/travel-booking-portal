import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BRAND,
  applyCustomBrandIdentity,
  buildShareableDemoUrl,
  deriveMonogram,
  deriveTrackingPrefix,
  parseBrandFromSearchParams,
  sanitizeBrandInput,
} from './brand-personalizer.ts';

test('parseBrandFromSearchParams returns default profile for empty query', () => {
  const profile = parseBrandFromSearchParams('');
  assert.equal(profile.agencyNameEn, DEFAULT_BRAND.agencyNameEn);
  assert.equal(profile.cityEn, DEFAULT_BRAND.cityEn);
  assert.equal(profile.mode, 'flights');
  assert.equal(profile.theme, 'teal');
  assert.equal(profile.lang, 'bn');
  assert.equal(profile.showControlBar, true);
  assert.equal(profile.isPersonalized, false);
});

test('parseBrandFromSearchParams personalizes brand, mode, theme, lang, and bar flag', () => {
  const profile = parseBrandFromSearchParams(
    '?agency=Padma+Air+Travels&city=Sylhet&mode=hajj&theme=emerald&lang=en&bar=0'
  );
  assert.equal(profile.agencyNameEn, 'Padma Air Travels');
  assert.equal(profile.agencyNameBn, 'Padma Air Travels');
  assert.equal(profile.cityEn, 'Sylhet');
  assert.equal(profile.monogram, 'PA');
  assert.equal(profile.trackingPrefix, 'PAT');
  assert.equal(profile.demoEmail, 'demo@padma-air-travels.example');
  assert.equal(profile.mode, 'hajj');
  assert.equal(profile.theme, 'emerald');
  assert.equal(profile.lang, 'en');
  assert.equal(profile.showControlBar, false);
  assert.equal(profile.isPersonalized, true);
});

test('sanitizeBrandInput strips HTML tags, quotes, and clamps length', () => {
  const cleaned = sanitizeBrandInput('  <b>Alpha</b> "Air" <script>x</script>  ', 20);
  assert.ok(!cleaned.includes('<'));
  assert.ok(!cleaned.includes('>'));
  assert.ok(!cleaned.includes('"'));
  assert.ok(cleaned.length <= 20);
});

test('deriveMonogram and deriveTrackingPrefix handle English and Bengali names safely', () => {
  assert.equal(deriveMonogram('Dhaka Air'), 'DA');
  assert.equal(deriveMonogram('Al-Madina Hajj'), 'AM');
  assert.equal(deriveMonogram('Skyline'), 'SK');
  assert.equal(deriveTrackingPrefix('Padma Air'), 'PAX');
  assert.equal(deriveTrackingPrefix('আল-মদিনা ট্রাভেলস'), 'TRV');
});

test('applyCustomBrandIdentity falls back cleanly when agency cleared', () => {
  const custom = applyCustomBrandIdentity(DEFAULT_BRAND, 'Royal Wing', 'Chattogram');
  assert.equal(custom.agencyNameEn, 'Royal Wing');
  assert.equal(custom.cityEn, 'Chattogram');
  assert.equal(custom.monogram, 'RW');

  const cleared = applyCustomBrandIdentity(custom, '   ', 'Dhaka');
  assert.equal(cleared.agencyNameEn, DEFAULT_BRAND.agencyNameEn);
  assert.equal(cleared.monogram, DEFAULT_BRAND.monogram);
});

test('buildShareableDemoUrl generates SMS-ready URL with optional ?bar=0', () => {
  const profile = parseBrandFromSearchParams(
    '?agency=Meghna+Travels&city=Khulna&mode=holiday&theme=indigo&lang=en'
  );
  const withBar = buildShareableDemoUrl('https://bistar.digital/demo/', profile, false);
  assert.ok(withBar.includes('agency=Meghna+Travels'));
  assert.ok(withBar.includes('city=Khulna'));
  assert.ok(withBar.includes('mode=holiday'));
  assert.ok(withBar.includes('theme=indigo'));
  assert.ok(!withBar.includes('bar=0'));

  const clean = buildShareableDemoUrl('https://bistar.digital/demo/', profile, true);
  assert.ok(clean.includes('bar=0'));
});
