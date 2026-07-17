import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const d = getDictionary(locale).privacyPage;
  return <main className="legal shell"><Link href={`/${locale}`}>← {d.back}</Link><h1>{d.title}</h1><p>{d.intro}</p><h2>{d.bookingTitle}</h2><p>{d.bookingText}</p><h2>{d.contact}</h2><p>info@spaandfountain.cz</p></main>;
}
