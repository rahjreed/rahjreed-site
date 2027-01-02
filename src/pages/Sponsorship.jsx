import { ArrowRight, BarChart3, Building2, Check, DoorOpen, Globe2, Mail, MapPin, ShieldCheck, Store, GalleryHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { advertisingOffers, destinationCaps, formatMonthly, sponsorshipEmail, sponsorshipInquiry, sponsorshipOffers } from '../data/sponsorship';
import './Sponsorship.css';

const icons = { placement: GalleryHorizontal, replica: Store, interactive: DoorOpen, city: MapPin, metro: Building2 };

function OfferCard({ offer }) {
  const Icon = icons[offer.id];
  return <article className={'sponsor-plan sponsor-plan-' + offer.id}>
    <Icon size={30} aria-hidden="true" />
    <h3>{offer.title}</h3>
    <p className="sponsor-plan-description">{offer.description}</p>
    <div className="sponsor-rate"><span>Starting rate</span><div><strong>{formatMonthly(offer.monthly)}</strong><span>/month</span></div></div>
    {offer.setup && <div className="sponsor-founding"><strong>+ {formatMonthly(offer.setup)}</strong> {offer.setupLabel}</div>}
    {offer.foundingMonthly && <div className="sponsor-founding"><strong>{formatMonthly(offer.foundingMonthly)}/mo</strong> for the first 3 months under proposed founding terms.</div>}
    <ul className="sponsor-features">{offer.features.map((feature) => <li key={feature}><Check size={17} aria-hidden="true" /> <span>{feature}</span></li>)}</ul>
    <a className={'arcade-button ' + (offer.id === 'placement' ? 'button-secondary' : '')} href={sponsorshipInquiry(offer)}>INQUIRE <ArrowRight size={16} aria-hidden="true" /></a>
  </article>;
}

export default function Sponsorship() {
  return <div className="container page-content sponsor-page">
    <header className="sponsor-hero">
      <div className="sponsor-hero-copy">
        <p className="eyebrow"><MapPin size={16} aria-hidden="true" /> ADVERTISE WITH R2G2</p>
        <h1>PUT YOUR BUSINESS<br /> <span className="gold">ON THE MAP.</span></h1>
        <p className="intro-description">Advertise on an in-game billboard, recreate your real business, or become a city’s presenting sponsor. Bring your brand into Kai &amp; Maya’s upcoming city adventures, where players explore familiar communities in a retro arcade world.</p>
        <div className="sponsor-actions">
          <a className="arcade-button" href={sponsorshipInquiry()}><Mail size={18} aria-hidden="true" /> INQUIRE ABOUT SPONSORSHIP <ArrowRight size={16} aria-hidden="true" /></a>
          <a className="text-link" href="#sponsor-options">Explore advertising options <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="sponsor-concept">
        <div className="sponsor-concept-scene" aria-hidden="true">
          <div className="sponsor-skyline"><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="sponsor-scene-label">DOWNTOWN EXPLORATION</div>
          <div className="sponsor-billboard"><span>YOUR BRAND</span><strong>HERE</strong><small>IN-GAME AD SPACE</small></div>
          <div className="sponsor-stores"><i /><i /><i /></div>
          <div className="sponsor-street" />
        </div>
        <figcaption><span><MapPin size={15} aria-hidden="true" /> Kai &amp; Maya city destinations</span><small>Illustrative concept, not gameplay footage</small></figcaption>
      </figure>
    </header>

    <section className="sponsor-benefits" aria-label="How in-game advertising works">
      <article><Globe2 aria-hidden="true" /><div><h2>Local recognition</h2><p>Reach players exploring familiar places and hometown destinations.</p></div></article>
      <article><ShieldCheck aria-hidden="true" /><div><h2>Part of the adventure</h2><p>Natural signage and recognizable storefronts instead of intrusive ad breaks.</p></div></article>
      <article><BarChart3 aria-hidden="true" /><div><h2>Measurable visibility</h2><p>Planned reporting on in-game exposure, destination visits and voluntary clicks.</p></div></article>
    </section>

    <section id="sponsor-options" className="sponsor-options" aria-labelledby="sponsor-options-title">
      <div className="section-heading"><div><p className="eyebrow">ADVERTISING OPTIONS</p><h2 id="sponsor-options-title">Choose your <span className="gold">presence.</span></h2></div></div>
      <p className="section-description">Choose a billboard, a recognizable business exterior, or an interactive location players can enter.</p>
      <div className="sponsor-pricing">{advertisingOffers.map(offer => <OfferCard key={offer.id} offer={offer} />)}</div>
      <p className="pricing-disclaimer">Introductory pre-launch pricing. Availability, creative scope and live dates are confirmed before any agreement. Custom assets, major changes and additional development are quoted separately.</p>
    </section>

    <section className="sponsor-options sponsor-exclusive" aria-labelledby="exclusive-title">
      <div className="section-heading"><div><p className="eyebrow">EXCLUSIVE CITY SPONSORSHIP</p><h2 id="exclusive-title">Become the city's <span className="gold">presenting sponsor.</span></h2></div></div>
      <p className="section-description">Reserve the entire designated billboard inventory and presenting credit in a playable destination. Business replicas remain a separate advertising category and may feature other businesses.</p>
      <div className="sponsor-pricing sponsor-pricing-exclusive">{sponsorshipOffers.map(offer => <OfferCard key={offer.id} offer={offer} />)}</div>
      <p className="pricing-disclaimer">Proposed founding rates and 12-month terms are subject to final agreement. Business replicas, custom development and new-city builds are quoted separately. No payment is collected here.</p>
    </section>

    <section className="sponsor-destinations" aria-labelledby="destination-title">
      <div>
        <p className="eyebrow">DESTINATION INVENTORY</p>
        <h2 id="destination-title">More ways to be seen.<br /><span className="gold">Room to explore.</span></h2>
        <p>Billboards and business replicas have separate inventory limits so recognizable storefronts can remain part of the world. These are maximum planned capacities, not a guarantee of availability.</p>
        <p>Downtown Indianapolis is the planned first destination for every new player. Other published destinations can then be freely explored.</p>
      </div>
      <div className="sponsor-inventory">
        <article><span>STANDARD DESTINATION</span><div className="sponsor-inventory-counts"><div><strong>{destinationCaps.standard.billboards}</strong><p>Billboards</p></div><div><strong>{destinationCaps.standard.replicas}</strong><p>Business replicas</p></div></div><small>Examples: Muncie, Anderson (planned)</small></article>
        <article><span>DOWNTOWN INDIANAPOLIS</span><div className="sponsor-inventory-counts"><div><strong>{destinationCaps.downtownIndianapolis.billboards}</strong><p>Billboards</p></div><div><strong>{destinationCaps.downtownIndianapolis.replicas}</strong><p>Business replicas</p></div></div><small>Extended route; first destination (planned)</small></article>
      </div>
    </section>

    <section className="sponsor-faq" aria-labelledby="sponsor-faq-title">
      <div className="section-heading"><h2 id="sponsor-faq-title">Frequently asked questions</h2></div>
      {[
        ['Is a city sponsorship exclusive?', 'The presenting sponsor has exclusive rights to designated billboard inventory and presenting credit for the agreed term. Exterior and interactive business replicas are separately rentable, including by other businesses. Sponsorship does not grant ownership of the city, control over scenery, or municipal endorsement.'],
        ['What is the difference between a billboard and a business replica?', 'A billboard is a branded sign. A business replica is a recognizable virtual exterior of a real business. An interactive replica also includes an agreed playable interior. Both types of replica share the separate replica inventory.'],
        ['Why is there a one-time replica fee?', 'A replica requires customized art and, for an interactive replica, development work. The starting production fee covers the agreed initial scope; the monthly rate covers the ongoing placement. New features, major changes and larger projects are quoted separately.'],
        ['How long does sponsorship last?', 'The proposed exclusive term is 12 months, with competitive renewal opportunities at the end of the agreement. The final agreement will state renewal rules and any incumbent matching option; a new bid does not displace a sponsor during its active term. Founding pilot arrangements may be discussed and confirmed separately.'],
        ['Can I request a new city?', 'Yes. Destination development depends on player interest, sponsor demand and production scope. A new city build is separately quoted and agreed before work begins.'],
        ['How will advertising be measured?', 'Monthly reporting is planned to distinguish visible in-game placements, destination visits and voluntary clicks from external social-media reach. Actual traffic is not yet established; impressions, clicks and sales are not guaranteed.'],
        ['Can I sponsor a game on both R2G2 and Tech Rahj?', 'The Indianapolis game is planned to have a shared advertising inventory across R2G2 and Tech Rahj. One in-game placement will not be sold twice because a game has two entry points.'],
      ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    </section>

    <section className="sponsor-cta" aria-labelledby="sponsor-contact-title">
      <div><p className="eyebrow">LET’S TALK LOCAL</p><h2 id="sponsor-contact-title">Bring your brand into the game.</h2><p>Tell us your business, preferred destination and the type of sponsorship you’re interested in. We’ll discuss availability and terms before any commitment.</p></div>
      <div className="sponsor-contact-actions"><a className="arcade-button" href={sponsorshipInquiry()}><Mail size={18} aria-hidden="true" /> REQUEST INFORMATION</a><a className="text-link" href={'mailto:' + sponsorshipEmail}>{sponsorshipEmail}</a></div>
    </section>
    <p className="sponsor-custom-note">Interested in a game created for your own business instead? <Link className="text-link" to="/custom-games">Explore custom games <ArrowRight size={16} aria-hidden="true" /></Link></p>
  </div>;
}
