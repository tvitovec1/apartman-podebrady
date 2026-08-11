import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Analytics } from "@/components/analytics";
import { CookieBanner, CookieSettings, Gallery, Header, BookingLink, ContactEmail, ContactPhone } from "@/components/site-client";
import { GuestReviews } from "@/components/guest-reviews";
import { DiscoverPodebrady } from "@/components/discover-podebrady";
import { Icon } from "@/components/icons";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { BOOKING_URL, SITE_URL } from "@/lib/site";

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
    openGraph: { title: d.meta.title, description: d.meta.description, url: `${SITE_URL}/${raw}`, siteName: "Spa & Fountain Poděbrady", locale: raw === "cs" ? "cs_CZ" : "en_GB", type: "website", images: [{ url: "/images/podebrady/spa-park-hero-enhanced.png", width: 1648, height: 960, alt: d.hero.imageAlt }] },
  };
}

export default async function LandingPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const d = getDictionary(locale);
  const schema = {
    "@context": "https://schema.org", "@type": "VacationRental", name: d.meta.propertyName, description: d.meta.description,
    url: `${SITE_URL}/${locale}`, image: [`${SITE_URL}/images/apartment/living-room-hero.jpg`, `${SITE_URL}/images/apartment/bedroom.jpg`],
    address: { "@type": "PostalAddress", addressLocality: "Poděbrady", addressCountry: "CZ" },
    amenityFeature: d.benefits.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    aggregateRating: { "@type": "AggregateRating", ratingValue: "9.0", bestRating: "10" }, sameAs: [BOOKING_URL]
  };
  return <>
    <a className="skip-link" href="#main">{d.common.skip}</a><Header locale={locale} d={d}/>
    <main id="main">
      <section className="hero" id="top"><div className="hero-image"><Image src="/images/podebrady/spa-park-hero-enhanced.png" alt={d.hero.imageAlt} fill priority quality={88} sizes="100vw"/><div className="hero-wash"/></div><div className="hero-content shell"><p className="eyebrow light">{d.hero.eyebrow}</p><h1>{d.hero.title}</h1><p className="hero-lead">{d.hero.text.map((line, index) => <span key={line}>{line}{index === 0 ? " " : ""}</span>)}</p><div className="hero-buttons"><BookingLink event="booking_click_hero">{d.hero.book}<Icon name="arrow" size={19}/></BookingLink><a className="button button-ghost" href="#apartment">{d.hero.explore}</a></div><div className="trust-row"><span><Icon name="star" size={17}/>{d.hero.rating}</span><span><Icon name="pin" size={17}/>{d.hero.location}</span><span><Icon name="check" size={17}/>{d.hero.secure}</span></div></div><a href="#apartment" className="scroll-cue" aria-hidden="true"><span/></a></section>

      <section className="section about shell" id="apartment"><div className="about-copy"><h2>{d.about.title}</h2><div className="about-body">{d.about.paragraphs.map((paragraph) => <p className="section-lead" key={paragraph}>{paragraph}</p>)}</div><ul className="fact-list">{d.about.facts.map((item) => <li key={item}><Icon name="check" size={18}/>{item}</li>)}</ul><p className="hand-note">{d.about.note}</p></div><div className="about-visual"><Image src="/images/apartment/bedroom-detail-leveled.png" alt={d.galleryItems[5]} fill sizes="(max-width: 800px) 100vw, 50vw"/></div></section>

      <section className="section gallery-section" id="gallery"><div className="shell section-heading"><div><h2>{d.gallery.title}</h2></div><p>{d.gallery.text}</p></div><Gallery d={d}/></section>

      <GuestReviews reviews={d.reviews}/>

      <DiscoverPodebrady d={d}/>

      <section className="section stay-cta-section"><div className="shell stay-cta"><span className="stay-cta-icon" aria-hidden="true"><Icon name="suitcase" size={34}/></span><div><h2>{d.final.title}</h2><p>{d.final.text}</p></div><BookingLink event="booking_click_final">{d.final.cta}<Icon name="arrow" size={19}/></BookingLink></div></section>
    </main>
    <footer id="contact"><div className="shell footer-grid"><div><a className="footer-logo-wrap" href="#top" aria-label={`${d.brand.name}, ${d.brand.place}`}><Image className="footer-logo" src="/images/brand/logo-horizontal.png" alt={`${d.brand.name} ${d.brand.place}`} width={240} height={62}/></a><p>{d.footer.text}</p></div><div><h3>{d.footer.navigate}</h3><a href="#apartment">{d.nav.apartment}</a><a href="#gallery">{d.nav.gallery}</a><a href="#reviews">{d.nav.reviews}</a><a href="#discover">{d.nav.podebrady}</a><a href="#contact">{d.nav.contact}</a></div><div><h3>{d.footer.contact}</h3><ContactEmail label={d.footer.email}/><ContactPhone label={d.footer.phone}/><BookingLink event="booking_click_footer" className="footer-link">Booking.com</BookingLink></div><div><h3>{d.footer.social}</h3><span className="muted">Instagram · {d.common.comingSoon}</span><span className="muted">Facebook · {d.common.comingSoon}</span></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Spa & Fountain. {d.footer.rights}</span><div><Link href={`/${locale}/privacy`}>{d.footer.privacy}</Link><CookieSettings>{d.footer.cookies}</CookieSettings></div></div></footer>
    <div className="mobile-sticky"><BookingLink event="booking_click_sticky">{d.common.sticky}<Icon name="arrow" size={18}/></BookingLink></div>
    <CookieBanner d={d}/><Analytics/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/>
  </>;
}
