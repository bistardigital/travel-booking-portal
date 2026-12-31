import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getDefaultTravelDate,
  validateInquiryInput,
  generateBookingReference,
  buildDemoInquirySummary,
  lookupTrackingRecord,
  calculateChecklistProgress,
  estimateMonthlyEarnings,
  filterPositionsByCountry,
  filterGalleryItems,
} from './travel-logic.ts';
import {
  DEMO_TRACKING_RECORDS,
  GALLERY_ITEMS,
  MALAYSIA_2026_CHECKLIST,
  OPEN_POSITIONS,
} from './agency-data.ts';

test('getDefaultTravelDate returns ISO YYYY-MM-DD shifted ahead', () => {
  const fixedNow = new Date('2026-12-28T00:00:00.000Z');
  assert.equal(getDefaultTravelDate(14, fixedNow), '2027-01-11');
});

test('validateInquiryInput accepts demo phone and valid booking fields', () => {
  const result = validateInquiryInput(
    {
      serviceType: 'air-ticket',
      fullName: 'Demo Passenger',
      phone: '+880 1700-000000',
      routeOrCountry: 'Dhaka (DAC) → Kuala Lumpur (KUL)',
      preferredDate: '2027-01-15',
      passengers: 2,
      notes: 'Window seat requested',
    },
    'en'
  );

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateInquiryInput returns localized Bengali errors for invalid input', () => {
  const result = validateInquiryInput(
    {
      serviceType: 'date-change',
      fullName: 'ক',
      phone: '123',
      routeOrCountry: '',
      preferredDate: '',
      passengers: 0,
    },
    'bn'
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName?.includes('পূর্ণ নাম'));
  assert.ok(result.errors.phone?.includes('নম্বর'));
  assert.ok(result.errors.routeOrCountry);
  assert.ok(result.errors.preferredDate);
  assert.ok(result.errors.passengers);
});

test('generateBookingReference formats deterministic agency codes per service and prefix', () => {
  assert.equal(generateBookingReference('air-ticket', 1), 'TRV-TKT-0001');
  assert.equal(generateBookingReference('date-change', 12), 'TRV-CHG-0012');
  assert.equal(generateBookingReference('work-visa', 7, 'pat'), 'PAT-VSA-0007');
  assert.equal(generateBookingReference('holiday-package', 3), 'TRV-PKG-0003');
});

test('buildDemoInquirySummary produces copyable bilingual text with dynamic brand', () => {
  const summary = buildDemoInquirySummary(
    {
      serviceType: 'date-change',
      fullName: 'Demo Traveler',
      phone: '01700-000000',
      routeOrCountry: 'Dhaka → Dubai',
      preferredDate: '2027-01-20',
      passengers: 1,
      notes: 'Extend return by 15 days',
    },
    'TRV-CHG-0003',
    'en',
    'Padma Air Travels'
  );

  assert.ok(summary.includes('Padma Air Travels'));
  assert.ok(summary.includes('TRV-CHG-0003'));
  assert.ok(summary.includes('Ticket Date Change'));
  assert.ok(!summary.includes('wa.me'));
});

test('lookupTrackingRecord matches pre-seeded demo IDs and live session submissions', () => {
  const seeded = lookupTrackingRecord('trv-tkt-2026', [], DEMO_TRACKING_RECORDS);
  assert.equal(seeded?.referenceId, 'TRV-TKT-2026');
  assert.equal(seeded?.stages.length, 4);

  const sessionRecord = {
    serviceType: 'work-visa' as const,
    fullName: 'Session Applicant',
    phone: '01700-000000',
    routeOrCountry: 'Laos — Packaging',
    preferredDate: '2027-02-01',
    passengers: 1,
    referenceId: 'TRV-VSA-0001',
    submittedAt: '10:30 AM',
    summaryText: 'Demo summary',
  };
  const foundSession = lookupTrackingRecord('TRV-VSA-0001', [sessionRecord], DEMO_TRACKING_RECORDS);
  assert.equal(foundSession?.referenceId, 'TRV-VSA-0001');
  assert.equal(foundSession?.applicantName.en, 'Session Applicant');

  assert.equal(lookupTrackingRecord('UNKNOWN-999', [], DEMO_TRACKING_RECORDS), null);
});

test('calculateChecklistProgress tracks Malaysia 2026 pre-medical readiness accurately', () => {
  const partial = calculateChecklistProgress(MALAYSIA_2026_CHECKLIST, [
    'passport',
    'photos',
    'bank-account',
    'bmet',
  ]);
  assert.equal(partial.completedCount, 4);
  assert.equal(partial.totalCount, 8);
  assert.equal(partial.percentage, 50);
  assert.equal(partial.readyForMedical, false);
  assert.ok(partial.missingCriticalIds.includes('bank-nominee'));

  const allIds = MALAYSIA_2026_CHECKLIST.map((item) => item.id);
  const full = calculateChecklistProgress(MALAYSIA_2026_CHECKLIST, allIds);
  assert.equal(full.percentage, 100);
  assert.equal(full.readyForMedical, true);
  assert.equal(full.missingCriticalIds.length, 0);
});

test('estimateMonthlyEarnings calculates Laos USD and Vietnam BDT packages with overtime', () => {
  const laos = OPEN_POSITIONS.find((p) => p.id === 'laos')!;
  const vietnam = OPEN_POSITIONS.find((p) => p.id === 'vietnam')!;

  const laosZeroOt = estimateMonthlyEarnings(laos, 0, 26, 120);
  assert.equal(laosZeroOt.baseBDT, 48000);
  assert.equal(laosZeroOt.totalMonthlyBDT, 48000);

  const vietnamTwoHoursOt = estimateMonthlyEarnings(vietnam, 2, 26, 120);
  assert.equal(vietnamTwoHoursOt.baseBDT, 45000);
  assert.equal(vietnamTwoHoursOt.overtimeBDT, 12480);
  assert.equal(vietnamTwoHoursOt.totalMonthlyBDT, 57480);
});

test('filterPositionsByCountry and filterGalleryItems filter properly', () => {
  assert.equal(filterPositionsByCountry(OPEN_POSITIONS, 'all').length, 8);
  assert.equal(filterPositionsByCountry(OPEN_POSITIONS, 'laos').length, 1);

  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'all').length, 6);
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'holiday').length, 2);
});
