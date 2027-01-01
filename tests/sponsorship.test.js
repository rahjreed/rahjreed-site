import test from 'node:test';
import assert from 'node:assert/strict';
import { destinationCaps, formatMonthly, sponsorshipEmail, sponsorshipInquiry, sponsorshipOffers } from '../src/data/sponsorship.js';

test('proposed sponsorship rates and caps match owner direction', () => {
  assert.deepEqual(destinationCaps, { standard: 5, downtownIndianapolis: 10 });
  assert.deepEqual(sponsorshipOffers.map(({ monthly, foundingMonthly }) => [monthly, foundingMonthly]), [[50, undefined], [500, 350], [1000, 700]]);
  assert.equal(formatMonthly(1000), '$1,000');
});

test('sponsorship inquiries use approved destination and carry the chosen tier', () => {
  for (const offer of sponsorshipOffers) {
    const url = new URL(sponsorshipInquiry(offer));
    assert.equal(url.protocol, 'mailto:');
    assert.equal(url.pathname, sponsorshipEmail);
    assert.equal(url.searchParams.get('subject'), 'R2G2 Advertising & Sponsorship Inquiry');
    assert.ok(url.searchParams.get('body').includes(offer.title));
    assert.ok(url.searchParams.get('body').includes('Preferred city/destination:'));
  }
});
