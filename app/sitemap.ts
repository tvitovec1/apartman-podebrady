import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["cs", "en"].map((locale) => ({
    url: `https://spaandfountain.cz/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "cs" ? 1 : 0.9,
  }));
}
