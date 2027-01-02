import test from 'node:test';
import assert from 'node:assert/strict';
import { advertisingOffers, destinationCaps, formatMonthly, sponsorshipEmail, sponsorshipInquiry, sponsorshipOffers } from '../src/data/sponsorship.js';

test('advertising and sponsorship pricing and separate inventory caps match owner direction', () => {
  assert.deepEqual(destinationCaps, { standard: { billboards: 5, replicas: 10 }, downtownIndianapolis: { billboards: 10, replicas: 20 } });
  assert.deepEqual(advertisingOffers.map(({ monthly, setup }) => [monthly, setup]), [[50, undefined], [100, 250], [150, 500]]);
  assert.deepEqual(sponsorshipOffers.map(({ monthly, foundingMonthly }) => [monthly, foundingMonthly]), [[500, 350], [1000, 700]]);
  assert.ok(sponsorshipOffers.every(offer => offer.features.includes('Exclusive designated billboard inventory')));
  assert.equal(formatMonthly(1000), '$1,000');
});

test('sponsorship inquiries use approved destination and carry every chosen tier', () => {
  for (const offer of [...advertisingOffers, ...sponsorshipOffers]) {
    const url = new URL(sponsorshipInquiry(offer));
    assert.equal(url.protocol, 'mailto:');
    assert.equal(url.pathname, sponsorshipEmail);
    assert.equal(url.searchParams.get('subject'), 'R2G2 Advertising & Sponsorship Inquiry');
    assert.ok(url.searchParams.get('body').includes(offer.title));
    assert.ok(url.searchParams.get('body').includes('Preferred city/destination:'));
  }
});
