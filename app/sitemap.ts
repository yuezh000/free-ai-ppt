import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { locales, localizePath } from "@/lib/i18n";
import { templateCategories, templates } from "@/lib/templates";
import { getResourcePageStats } from "@/lib/resource-page-stats";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const catalogUpdated = new Date("2026-12-24");
  const english: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date("2026-09-04"), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/pricing`, lastModified: new Date("2026-09-04"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/terms`, lastModified: new Date("2026-12-24"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/privacy`, lastModified: new Date("2026-12-24"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/resources`, lastModified: new Date("2026-09-05"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/blog/powerpoint-slide-size`, lastModified: new Date("2026-09-04"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/blog/word-to-ppt-ai`, lastModified: new Date("2026-09-05"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/templates`, lastModified: catalogUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/templates/business`, lastModified: catalogUpdated, changeFrequency: "weekly", priority: 0.8 },
    ...templateCategories.map((category) => ({ url: `${base}/templates/${category.slug}`, lastModified: catalogUpdated, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...templates.map((template) => ({ url: `${base}/templates/${template.slug}`, lastModified: new Date(template.lastModified ?? "2026-10-20"), changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
  const localized: MetadataRoute.Sitemap = locales.filter((locale) => locale !== "en").flatMap((locale) => [
    { url: `${base}${localizePath(locale)}`, lastModified: new Date("2026-09-04"), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${base}${localizePath(locale, "/pricing")}`, lastModified: new Date("2026-09-04"), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${base}${localizePath(locale, "/terms")}`, lastModified: new Date("2026-12-24"), changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${base}${localizePath(locale, "/privacy")}`, lastModified: new Date("2026-12-24"), changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${base}${localizePath(locale, "/resources")}`, lastModified: new Date("2026-09-04"), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${base}${localizePath(locale, "/blog/powerpoint-slide-size")}`, lastModified: new Date("2026-09-04"), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${base}${localizePath(locale, "/templates")}`, lastModified: catalogUpdated, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${base}${localizePath(locale, "/templates/business")}`, lastModified: catalogUpdated, changeFrequency: "weekly" as const, priority: 0.8 },
    ...templateCategories.map((category) => ({ url: `${base}${localizePath(locale, `/templates/${category.slug}`)}`, lastModified: catalogUpdated, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...templates.map((template) => ({ url: `${base}${localizePath(locale, `/templates/${template.slug}`)}`, lastModified: new Date(template.lastModified ?? "2026-10-20"), changeFrequency: "monthly" as const, priority: 0.8 })),
  ]);
  const entries = [...english, ...localized];
  const { sitemapUrls } = getResourcePageStats();
  if (entries.length !== sitemapUrls) {
    throw new Error(`Sitemap inventory mismatch: generated ${entries.length}, expected ${sitemapUrls}`);
  }
  return entries;
}
