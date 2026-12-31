import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEMO_FLIGHT_INVENTORY,
  buildVoucherSummaryText,
  formatDuration,
  generateDemoPnr,
  searchAndPriceFlights,
} from './flight-search-logic.ts';

test('searchAndPriceFlights returns matching route options and fallback routes', () => {
  const dxb = searchAndPriceFlights(DEMO_FLIGHT_INVENTORY, {
    from: 'DAC',
    to: 'DXB',
    departDate: '2027-01-20',
    tripType: 'one-way',
    passengers: 1,
    cabin: 'economy',
  });
  assert.ok(dxb.length >= 3);
  assert.ok(dxb.every((f) => f.from === 'DAC' && f.to === 'DXB'));

  const fallback = searchAndPriceFlights(DEMO_FLIGHT_INVENTORY, {
    from: 'CGP',
    to: 'BKK',
    departDate: '2027-01-20',
    tripType: 'one-way',
    passengers: 1,
    cabin: 'economy',
  });
  assert.ok(fallback.length >= 3);
});

test('searchAndPriceFlights applies round-trip, business cabin, and dynamic admin markup', () => {
  const base = searchAndPriceFlights(
    DEMO_FLIGHT_INVENTORY,
    {
      from: 'DAC',
      to: 'DXB',
      departDate: '2027-01-20',
      tripType: 'one-way',
      passengers: 1,
      cabin: 'economy',
    },
    0,
    'cheapest',
    'Emirates'
  );

  const marked = searchAndPriceFlights(
    DEMO_FLIGHT_INVENTORY,
    {
      from: 'DAC',
      to: 'DXB',
      departDate: '2027-01-20',
      returnDate: '2027-01-28',
      tripType: 'round-trip',
      passengers: 2,
      cabin: 'business',
    },
    1000,
    'cheapest',
    'Emirates'
  );

  assert.equal(base.length, 1);
  assert.equal(marked.length, 1);
  assert.equal(marked[0].totalMarkupBDT, 2000);
  assert.ok(marked[0].grandTotalBDT > base[0].grandTotalBDT * 3);
});

test('searchAndPriceFlights sorts correctly for cheapest, fastest, and nonstop', () => {
  const query = {
    from: 'DAC',
    to: 'KUL',
    departDate: '2027-02-01',
    tripType: 'one-way' as const,
    passengers: 1,
    cabin: 'economy' as const,
  };

  const cheapest = searchAndPriceFlights(DEMO_FLIGHT_INVENTORY, query, 0, 'cheapest');
  const fastest = searchAndPriceFlights(DEMO_FLIGHT_INVENTORY, query, 0, 'fastest');
  const nonstop = searchAndPriceFlights(DEMO_FLIGHT_INVENTORY, query, 0, 'nonstop');

  assert.ok(cheapest[0].grandTotalBDT <= cheapest[1].grandTotalBDT);
  assert.ok(fastest[0].durationMinutes <= fastest[1].durationMinutes);
  assert.equal(nonstop[0].stops, 0);
});

test('formatDuration, generateDemoPnr, and buildVoucherSummaryText format cleanly', () => {
  assert.equal(formatDuration(150, 'en'), '2h 30m');
  assert.equal(formatDuration(150, 'bn'), '2 ঘণ্টা 30 মি.');

  const pnr = generateDemoPnr('pat', 1);
  assert.match(pnr, /^PAT-[A-Z]{2}01$/);

  const summary = buildVoucherSummaryText(
    {
      pnr,
      kind: 'flight',
      title: 'DAC → DXB (Emirates)',
      subtitle: 'EK-585 · One-Way · Economy',
      travelDate: '2027-02-05',
      passengers: 1,
      passengerName: 'Demo Passenger',
      details: [],
      baseBDT: 48500,
      taxBDT: 12200,
      markupBDT: 500,
      totalBDT: 61200,
      createdAt: '11:00 AM',
    },
    'Padma Air Travels',
    'en'
  );
  assert.ok(summary.includes('Padma Air Travels'));
  assert.ok(summary.includes(pnr));
  assert.ok(summary.includes('61,200'));
});
