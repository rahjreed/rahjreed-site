import { ArrowRight, BarChart3, Building2, Check, Globe2, Mail, MapPin, ShieldCheck, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { destinationCaps, formatMonthly, sponsorshipEmail, sponsorshipInquiry, sponsorshipOffers } from '../data/sponsorship';
import './Sponsorship.css';

const icons = { placement: Store, city: MapPin, metro: Building2 };

export default function Sponsorship() {
  return <div className="container page-content sponsor-page">
    <header className="sponsor-hero">
      <div className="sponsor-hero-copy">
        <p className="eyebrow"><MapPin size={16} aria-hidden="true" /> ADVERTISE WITH R2G2</p>
        <h1>PUT YOUR BUSINESS<br /> <span className="gold">ON THE MAP.</span></h1>
        <p className="intro-description">Become part of the adventure. Advertise your business inside the upcoming Kai &amp; Maya city-game destinations, where players explore recognizable communities in a retro arcade world.</p>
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
      <article><ShieldCheck aria-hidden="true" /><div><h2>Part of the adventure</h2><p>Natural, family-friendly signage instead of intrusive ad breaks.</p></div></article>
      <article><BarChart3 aria-hidden="true" /><div><h2>Measurable visibility</h2><p>Planned reporting on in-game exposure, destination visits and voluntary clicks.</p></div></article>
    </section>

    <section id="sponsor-options" className="sponsor-options" aria-labelledby="sponsor-options-title">
      <div className="section-heading"><div><p className="eyebrow">ADVERTISING OPTIONS</p><h2 id="sponsor-options-title">Choose your <span className="gold">presence.</span></h2></div></div>
      <p className="section-description">From a single local placement to the exclusive presenting sponsor of an entire playable destination.</p>
      <div className="sponsor-pricing">
        {sponsorshipOffers.map((offer) => {
          const Icon = icons[offer.id];
          return <article className={'sponsor-plan sponsor-plan-' + offer.id} key={offer.id}>
            <Icon size={30} aria-hidden="true" />
            <h3>{offer.title}</h3>
            <p className="sponsor-plan-description">{offer.description}</p>
            <div className="sponsor-rate"><span>Proposed starting rate</span><div><strong>{formatMonthly(offer.monthly)}</strong><span>/month</span></div></div>
            {offer.foundingMonthly && <div className="sponsor-founding"><strong>{formatMonthly(offer.foundingMonthly)}/mo</strong> for the first 3 months under proposed founding terms.</div>}
            <ul className="sponsor-features">{offer.features.map((feature) => <li key={feature}><Check size={17} aria-hidden="true" /> <span>{feature}</span></li>)}</ul>
            <a className={'arcade-button ' + (offer.id === 'placement' ? 'button-secondary' : '')} href={sponsorshipInquiry(offer)}>INQUIRE <ArrowRight size={16} aria-hidden="true" /></a>
          </article>;
        })}
      </div>
      <p className="pricing-disclaimer">Pre-launch offer: rates, founding terms, inventory and live dates are proposed and subject to confirmation. No payment is collected here. New-destination development and custom assets are scoped and quoted separately.</p>
    </section>

    <section className="sponsor-destinations" aria-labelledby="destination-title">
      <div>
        <p className="eyebrow">DESTINATION SPONSORSHIP</p>
        <h2 id="destination-title">One destination.<br /><span className="gold">One presenting sponsor.</span></h2>
        <p>Exclusive sponsorship means your business occupies the paid advertising inventory across a destination for the agreed term, with presenting-sponsor credit. Landmarks and normal scenery stay part of the experience.</p>
        <p>Downtown Indianapolis is the planned first destination for every new player. Other published destinations can then be freely explored.</p>
      </div>
      <div className="sponsor-inventory">
        <article><span>STANDARD DESTINATION</span><strong>{destinationCaps.standard}</strong><p>Maximum rentable placements</p><small>Examples: Muncie, Anderson (planned)</small></article>
        <article><span>DOWNTOWN INDIANAPOLIS</span><strong>{destinationCaps.downtownIndianapolis}</strong><p>Maximum rentable placements</p><small>Extended route; first destination (planned)</small></article>
      </div>
    </section>

    <section className="sponsor-faq" aria-labelledby="sponsor-faq-title">
      <div className="section-heading"><h2 id="sponsor-faq-title">Frequently asked questions</h2></div>
      {[
        ['Is a city sponsorship exclusive?', 'Yes, under the proposed model one business rents all designated paid placements and presenting-sponsor credit in an agreed destination for the term. This does not grant ownership of the city, control over scenery, or municipal endorsement.'],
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
