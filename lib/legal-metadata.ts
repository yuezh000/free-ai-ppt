import type { Metadata } from "next";
import { languageAlternates, locales, localizePath, type Locale } from "@/lib/i18n";
import { legalCopy, type LegalKind } from "@/lib/legal-i18n";
import { ogLocales } from "@/lib/seo-i18n";

export function legalMetadata(kind: LegalKind, locale: Locale): Metadata {
  const document = legalCopy[locale][kind];
  const route = `/${kind}`;
  const canonical = localizePath(locale, route);
  return {
    title: `${document.title} | FreeAIPPT`,
    description: document.description,
    authors: [{ name: "Tom Chamberlain" }],
    creator: "Tom Chamberlain",
    publisher: "FreeAIPPT",
    alternates: { canonical, languages: { ...languageAlternates(route), "x-default": route } },
    robots: { index: true, follow: true },
    openGraph: { title: document.title, description: document.description, type: "website", url: canonical, siteName: "FreeAIPPT", locale: ogLocales[locale], alternateLocale: locales.filter((item) => item !== locale).map((item) => ogLocales[item]) },
    twitter: { card: "summary", title: document.title, description: document.description },
  };
}
