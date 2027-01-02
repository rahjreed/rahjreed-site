export const sponsorshipEmail = 'hello@callistadigital.com';

export const destinationCaps = {
  standard: { billboards: 5, replicas: 10 },
  downtownIndianapolis: { billboards: 10, replicas: 20 },
};

export const advertisingOffers = [
  {
    id: 'placement', title: 'Billboard advertising', monthly: 50,
    description: 'Put your brand on an in-game billboard or sign along a playable route.',
    features: ['One branded sign or billboard', 'One approved business link', 'Naturally spaced along the route', 'Planned monthly exposure and click reporting'],
  },
  {
    id: 'replica', title: 'Business replica', monthly: 100, setup: 250, setupLabel: 'one-time design fee',
    description: 'Let players discover a recognizable virtual exterior of your actual business.',
    features: ['Customized storefront or building exterior', 'Recognizable architecture and approved branding', 'One approved business link', 'Exterior-only placement; no playable interior'],
  },
  {
    id: 'interactive', title: 'Interactive business replica', monthly: 150, setup: 500, setupLabel: 'starting one-time development fee',
    description: 'Give players a place to step inside and explore your business in the game.',
    features: ['Customized exterior and agreed playable interior', 'Enter and explore during gameplay', 'Approved branding and business link', 'Additional mechanics or larger interiors quoted separately'],
  },
];

export const sponsorshipOffers = [
  {
    id: 'city', title: 'Exclusive city sponsor', monthly: 500, foundingMonthly: 350,
    description: 'Become the presenting sponsor and exclusive billboard advertiser in a smaller playable destination, such as Muncie or Anderson.',
    features: ['Exclusive designated billboard inventory', '“Presented by” destination credit', 'Up to 5 billboards in a standard destination', 'Proposed 12-month exclusive term'],
  },
  {
    id: 'metro', title: 'Exclusive metro sponsor', monthly: 1000, foundingMonthly: 700,
    description: 'Become the presenting sponsor and exclusive billboard advertiser in a major metropolitan downtown destination, such as Downtown Indianapolis.',
    features: ['Exclusive designated billboard inventory', '“Presented by” destination credit', 'Up to 10 billboards in Downtown Indianapolis', 'Proposed 12-month exclusive term'],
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
