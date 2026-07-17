import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Analytics } from "@/components/analytics";
import { CookieBanner, CookieSettings, Gallery, Header, BookingLink, MapLink } from "@/components/site-client";
import { Icon } from "@/components/icons";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { BOOKING_URL, destinationImages, EMAIL, MAP_URL, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() { return [{ locale: "cs" }, { locale: "en" }]; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const d = getDictionary(raw);
  return {
    title: d.meta.title,
    description: d.meta.description,
    alternates: { canonical: `${SITE_URL}/${raw}`, languages: { cs: `${SITE_URL}/cs`, en: `${SITE_URL}/en`, "x-default": `${SITE_URL}/cs` } },
    openGraph: { title: d.meta.title, description: d.meta.description, url: `${SITE_URL}/${raw}`, siteName: "Spa & Fountain Poděbrady", locale: raw === "cs" ? "cs_CZ" : "en_GB", type: "website", images: [{ url: "/images/apartment/living-room-hero.jpg", width: 1024, height: 640, alt: d.galleryItems[0] }] },
  };
}

const benefitIcons = ["pin", "wifi", "balcony", "snow", "kitchen", "heart"] as const;
const mapIcons = ["pin", "coffee", "train", "river"] as const;

export default async function LandingPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const d = getDictionary(locale);
  const schema = {
    "@context": "https://schema.org", "@type": "VacationRental", name: "Apartment Spa and Fountain Poděbrady", description: d.meta.description,
    url: `${SITE_URL}/${locale}`, image: [`${SITE_URL}/images/apartment/living-room-hero.jpg`, `${SITE_URL}/images/apartment/bedroom.jpg`],
    address: { "@type": "PostalAddress", addressLocality: "Poděbrady", addressCountry: "CZ" },
    amenityFeature: d.benefits.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    aggregateRating: { "@type": "AggregateRating", ratingValue: "9.0", bestRating: "10" }, sameAs: [BOOKING_URL]
  };
  return <>
    <a className="skip-link" href="#main">{d.common.skip}</a><Header locale={locale} d={d}/>
    <main id="main">
      <section className="hero" id="top"><div className="hero-image"><Image src="/images/apartment/living-room-hero.jpg" alt={d.galleryItems[0]} fill priority sizes="100vw"/><div className="hero-wash"/></div><div className="hero-content shell"><p className="eyebrow light">{d.hero.eyebrow}</p><h1>{d.hero.title}</h1><p className="hero-lead">{d.hero.text}</p><div className="hero-buttons"><BookingLink event="booking_click_hero">{d.hero.book}<Icon name="arrow" size={19}/></BookingLink><a className="button button-ghost" href="#apartment">{d.hero.explore}</a></div><div className="trust-row"><span><Icon name="star" size={17}/>{d.hero.rating}</span><span><Icon name="pin" size={17}/>{d.hero.location}</span><span><Icon name="check" size={17}/>{d.hero.secure}</span></div></div><a href="#apartment" className="scroll-cue" aria-hidden="true"><span/></a></section>

      <section className="benefit-strip" aria-label={d.nav.apartment}><div className="shell benefits">{d.benefits.map((item, i) => <div key={item}><Icon name={benefitIcons[i]}/><span>{item}</span></div>)}</div></section>

      <section className="section about shell" id="apartment"><div className="about-copy"><p className="eyebrow">{d.about.eyebrow}</p><h2>{d.about.title}</h2><p className="section-lead">{d.about.text}</p><ul className="fact-list">{d.about.facts.map((item) => <li key={item}><Icon name="check" size={18}/>{item}</li>)}</ul><p className="hand-note">{d.about.note}</p></div><div className="about-visual"><Image src="/images/apartment/kitchen.jpg" alt={d.galleryItems[1]} fill sizes="(max-width: 800px) 100vw, 50vw"/><div className="image-caption"><span>01</span>{d.galleryItems[1]}</div></div></section>

      <section className="section gallery-section" id="gallery"><div className="shell section-heading"><div><p className="eyebrow">{d.gallery.eyebrow}</p><h2>{d.gallery.title}</h2></div><p>{d.gallery.text}</p></div><Gallery d={d}/></section>

      <section className="section why shell"><div className="section-heading"><div><p className="eyebrow">{d.why.eyebrow}</p><h2>{d.why.title}</h2></div></div><div className="why-grid">{d.why.items.map((item, i) => <article key={item.title}><span className="card-number">0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>

      <section className="experience" id="location"><div className="experience-copy"><p className="eyebrow light">{d.experience.eyebrow}</p><h2>{d.experience.title}</h2><p>{d.experience.text}</p><ul>{d.experience.moments.map((item) => <li key={item}><span/>{item}</li>)}</ul></div><div className="experience-images"><div className="destination-main"><Image src={destinationImages[0]} alt={d.experience.moments[0]} fill sizes="(max-width: 800px) 100vw, 56vw"/></div><div className="destination-small"><Image src={destinationImages[1]} alt={d.experience.moments[1]} fill sizes="(max-width: 800px) 42vw, 22vw"/></div><div className="destination-small"><Image src={destinationImages[3]} alt={d.experience.moments[3]} fill sizes="(max-width: 800px) 58vw, 28vw"/></div></div></section>

      <section className="section location shell"><div className="map-card"><div className="map-pattern"><span className="river-line"/><span className="map-dot dot-1"/><span className="map-dot dot-2"/><span className="map-dot dot-3"/><div className="map-home"><span>S&F</span></div></div><div className="map-copy"><p className="eyebrow">{d.map.eyebrow}</p><h2>{d.map.title}</h2><p>{d.map.text}</p><div className="place-grid">{d.map.places.map((place, i) => <div key={place.title}><Icon name={mapIcons[i]}/><span><strong>{place.title}</strong><small>{place.time}</small></span></div>)}</div><MapLink href={MAP_URL}>{d.map.open}</MapLink></div></div></section>

      <section className="section reviews" id="reviews"><div className="shell review-layout"><div className="score-card"><span className="score">{d.reviews.score}</span><div><strong>{d.reviews.scoreLabel}</strong><span className="stars" aria-hidden="true">★★★★★</span><small>{d.reviews.source}</small></div></div><div className="review-copy"><p className="eyebrow">{d.reviews.eyebrow}</p><h2>{d.reviews.title}</h2><div className="quote-list">{d.reviews.quotes.map((quote) => <blockquote key={quote}>“{quote}”</blockquote>)}</div><small>{d.reviews.disclaimer}</small><BookingLink event="booking_click_reviews" className="text-button gold">{d.reviews.cta}<Icon name="arrow" size={19}/></BookingLink></div></div></section>

      <section className="section for-whom shell"><div className="section-heading"><div><p className="eyebrow">{d.forWhom.eyebrow}</p><h2>{d.forWhom.title}</h2></div></div><div className="persona-grid">{d.forWhom.items.map((item, i) => <article key={item.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>

      <section className="section faq shell"><div className="faq-title"><p className="eyebrow">{d.faq.eyebrow}</p><h2>{d.faq.title}</h2></div><div className="faq-list">{d.faq.items.map((item) => <details key={item.q}><summary>{item.q}<span>+</span></summary><p>{item.a}</p></details>)}</div></section>

      <section className="final-cta"><Image src="/images/podebrady/castle-river.jpg" alt={d.experience.moments[5]} fill sizes="100vw"/><div className="final-overlay"/><div className="final-content"><p className="eyebrow light">{d.final.eyebrow}</p><h2>{d.final.title}</h2><p>{d.final.text}</p><BookingLink event="booking_click_final">{d.final.cta}<Icon name="arrow" size={19}/></BookingLink></div></section>
    </main>
    <footer id="contact"><div className="shell footer-grid"><div><div className="footer-brand">S<span>&</span>F</div><strong>{d.brand.name}</strong><p>{d.footer.text}</p></div><div><h3>{d.footer.navigate}</h3><a href="#apartment">{d.nav.apartment}</a><a href="#gallery">{d.nav.gallery}</a><a href="#location">{d.nav.location}</a><a href="#reviews">{d.nav.reviews}</a></div><div><h3>{d.footer.contact}</h3><a href={`mailto:${EMAIL}`}>{d.footer.email}</a><BookingLink event="booking_click_footer" className="footer-link">Booking.com</BookingLink></div><div><h3>{d.footer.social}</h3><span className="muted">Instagram · {d.common.comingSoon}</span><span className="muted">Facebook · {d.common.comingSoon}</span></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Spa & Fountain. {d.footer.rights}</span><div><Link href={`/${locale}/privacy`}>{d.footer.privacy}</Link><CookieSettings>{d.footer.cookies}</CookieSettings></div></div></footer>
    <div className="mobile-sticky"><BookingLink event="booking_click_sticky">{d.common.sticky}<Icon name="arrow" size={18}/></BookingLink></div>
    <CookieBanner d={d}/><Analytics/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/>
  </>;
}
