import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale).privacyPage;
  const title = `${d.title} | Spa & Fountain Poděbrady`;
  return {
    title,
    description: d.intro,
    alternates: {
      canonical: `${SITE_URL}/${locale}/privacy`,
      languages: { cs: `${SITE_URL}/cs/privacy`, en: `${SITE_URL}/en/privacy` },
    },
    openGraph: {
      title,
      description: d.intro,
      url: `${SITE_URL}/${locale}/privacy`,
      locale: locale === "cs" ? "cs_CZ" : "en_GB",
      type: "website",
    },
  };
}

export default async function Privacy({ params }: Props) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const d = getDictionary(locale).privacyPage;
  return <main className="legal shell"><Link href={`/${locale}`}>← {d.back}</Link><h1>{d.title}</h1><p>{d.intro}</p><h2>{d.bookingTitle}</h2><p>{d.bookingText}</p><h2>{d.contact}</h2><p>info@spaandfountain.cz</p></main>;
}
