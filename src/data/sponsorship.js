export const sponsorshipEmail = 'hello@callistadigital.com';

export const destinationCaps = { standard: 5, downtownIndianapolis: 10 };

export const sponsorshipOffers = [
  {
    id: 'placement', title: 'Local business placement', monthly: 50,
    description: 'One branded advertising spot along a playable destination.',
    features: ['One approved in-world sign or storefront placement', 'One approved business link', 'Shared placement inventory across game entry points', 'Planned monthly exposure and click reporting'],
  },
  {
    id: 'city', title: 'Exclusive city sponsor', monthly: 500, foundingMonthly: 350,
    description: 'Be the only paid in-world advertiser in a smaller destination, such as Muncie or Anderson.',
    features: ['All rentable placements in the agreed destination', '“Presented by” destination credit', 'Up to 5 naturally spaced advertising placements', 'Proposed 12-month exclusive term'],
  },
  {
    id: 'metro', title: 'Exclusive metro sponsor', monthly: 1000, foundingMonthly: 700,
    description: 'Take the exclusive paid advertising inventory in a major metropolitan downtown destination, such as Indianapolis or future Chicago and Atlanta destinations.',
    features: ['All rentable placements in the agreed destination', '“Presented by” destination credit', 'Up to 10 placements in Downtown Indianapolis', 'Proposed 12-month exclusive term'],
  },
];

export const formatMonthly = (price) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);

export function sponsorshipInquiry(offer) {
  const subject = 'R2G2 Advertising & Sponsorship Inquiry';
  const body = [
    'Hello R2G2,', '', 'I’m interested in learning more about advertising in the Kai & Maya city-game franchise.',
    ...(offer ? ['Interest: ' + offer.title] : []),
    '', 'Business name:', 'Contact name:', 'Preferred city/destination:', 'Business website:', 'Questions or ideas:', '',
  ].join('\n');
  return 'mailto:' + sponsorshipEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
