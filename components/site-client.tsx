"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { trackEvent } from "./analytics";
import { apartmentImages, BOOKING_URL, EMAIL, PHONE } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

type Dictionary = ReturnType<typeof import("@/lib/i18n").getDictionary>;

export function BookingLink({ event, children, className = "button", ariaLabel }: { event: string; children: React.ReactNode; className?: string; ariaLabel?: string }) {
  return <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel} onClick={() => trackEvent(event, { destination: "booking.com" })}>{children}</a>;
}

export function Header({ locale, d }: { locale: Locale; d: Dictionary }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.classList.toggle("menu-open", open); return () => document.body.classList.remove("menu-open"); }, [open]);
  const links = [["apartment", d.nav.apartment], ["gallery", d.nav.gallery], ["reviews", d.nav.reviews], ["discover", d.nav.podebrady], ["contact", d.nav.contact]];
  const languageHref = `/${locale === "cs" ? "en" : "cs"}`;
  const switchLanguage = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (!window.location.hash) return;
    event.preventDefault();
    window.location.assign(`${languageHref}${window.location.hash}`);
  };
  return <header className="site-header"><div className="nav-shell">
    <a className="wordmark" href="#top" aria-label={`${d.brand.name}, ${d.brand.place}`}><Image className="wordmark-logo" src="/images/brand/logo-horizontal.png" alt={`${d.brand.name} ${d.brand.place}`} width={240} height={62} priority/></a>
    <nav className={open ? "main-nav open" : "main-nav"} aria-label={d.common.mainNav}>{links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}<Link className="language-mobile" href={languageHref} hrefLang={locale === "cs" ? "en" : "cs"} onClick={switchLanguage}>{d.common.language}</Link><BookingLink event="booking_click_menu" className="button nav-mobile-book">{d.nav.book}<Icon name="arrow" size={18}/></BookingLink></nav>
    <div className="nav-actions"><Link className="language" href={languageHref} hrefLang={locale === "cs" ? "en" : "cs"} onClick={switchLanguage}>{d.common.language}</Link><BookingLink event="booking_click_header" className="button button-small">{d.nav.book}</BookingLink><button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? d.common.closeMenu : d.common.menu}><span/><span/></button></div>
  </div></header>;
}

export function Gallery({ d }: { d: Dictionary }) {
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setActive(null); if (e.key === "ArrowRight") setActive((active + 1) % apartmentImages.length); if (e.key === "ArrowLeft") setActive((active - 1 + apartmentImages.length) % apartmentImages.length); };
    window.addEventListener("keydown", key); return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [active]);
  const show = (index: number) => { setActive(index); trackEvent("gallery_open", { image_index: index + 1, image_name: d.galleryItems[index] }); };
  return <><div className="gallery-grid">{apartmentImages.slice(0, 5).map((src, i) => <button key={src} className={`gallery-item gallery-item-${i + 1}`} onClick={() => show(i)} aria-label={`${d.gallery.open}: ${d.galleryItems[i]}`}><Image src={src} alt={d.galleryItems[i]} fill sizes={i === 0 ? "(max-width: 700px) 100vw, 50vw" : "(max-width: 700px) 50vw, 25vw"}/><span>{d.galleryItems[i]}</span></button>)}</div><div className="gallery-actions"><button className="text-button" onClick={() => show(0)}>{d.gallery.all}<Icon name="arrow" size={19}/></button><BookingLink event="booking_click_gallery" className="text-button gold">{d.gallery.book}<Icon name="arrow" size={19}/></BookingLink></div>
  {active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={d.galleryItems[active]}><button className="lightbox-close" onClick={() => setActive(null)} aria-label={d.gallery.close}><Icon name="close"/></button><button className="lightbox-nav prev" onClick={() => setActive((active - 1 + apartmentImages.length) % apartmentImages.length)} aria-label={d.gallery.previous}><Icon name="chevron" size={32}/></button><div className="lightbox-image"><Image src={apartmentImages[active]} alt={d.galleryItems[active]} fill sizes="100vw" priority/></div><p>{active + 1} / {apartmentImages.length} · {d.galleryItems[active]}</p><button className="lightbox-nav next" onClick={() => setActive((active + 1) % apartmentImages.length)} aria-label={d.gallery.next}><Icon name="chevron" size={32}/></button></div>}</>;
}

export function CookieBanner({ d }: { d: Dictionary }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(!localStorage.getItem("cookie-choice")); }, []);
  const choose = (choice: "accepted" | "essential") => { localStorage.setItem("cookie-choice", choice); window.dispatchEvent(new Event("analytics-consent-change")); setVisible(false); trackEvent("cookie_consent", { choice }); };
  useEffect(() => { const open = () => setVisible(true); window.addEventListener("open-cookie-settings", open); return () => window.removeEventListener("open-cookie-settings", open); }, []);
  if (!visible) return null;
  return <aside className="cookie-banner" aria-label={d.cookie.settings}><p>{d.cookie.text}</p><div><button onClick={() => choose("essential")} className="cookie-secondary">{d.cookie.reject}</button><button onClick={() => choose("accepted")} className="button button-small">{d.cookie.accept}</button></div></aside>;
}

export function CookieSettings({ children }: { children: React.ReactNode }) { return <button className="footer-button" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>{children}</button>; }

function TemporaryContact({ label, value, href }: { label: string; value: string; href: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!visible) return;
    const timeout = window.setTimeout(() => setVisible(false), 10000);
    return () => window.clearTimeout(timeout);
  }, [visible]);
  if (visible) return <a href={href}>{value}</a>;
  return <button type="button" className="footer-button temporary-contact-button" onClick={() => setVisible(true)}>{label}</button>;
}

export function ContactEmail({ label }: { label: string }) { return <TemporaryContact label={label} value={EMAIL} href={`mailto:${EMAIL}`}/>; }
export function ContactPhone({ label }: { label: string }) { return <TemporaryContact label={label} value={PHONE} href="tel:+420776810250"/>; }
