import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Header } from "@/components/header";
import { LegalDownloadButton } from "@/components/legal-download-button";
import { LegalLegacyRedirect } from "@/components/legal-legacy-redirect";
import { localizePath, type Locale } from "@/lib/i18n";
import { legalCopy, legalSectionIds, supportEmail, type LegalKind } from "@/lib/legal-i18n";

export function LegalPage({ kind, locale }: { kind: LegalKind; locale: Locale }) {
  const copy = legalCopy[locale];
  const document = copy[kind];
  const related: LegalKind = kind === "terms" ? "privacy" : "terms";
  const route = localizePath(locale, `/${related}`);

  return <main>
    <LegalLegacyRedirect kind={kind} />
    <Header locale={locale} />
    <section className="legal-hero">
      <div className="legal-hero-inner">
        <nav className="legal-breadcrumb" aria-label="Breadcrumb"><Link href={localizePath(locale)}>{copy.home}</Link><span aria-hidden="true">/</span><span>{document.title}</span></nav>
        <span className="pill"><ShieldCheck size={15} /> {copy.eyebrow}</span>
        <h2 className="legal-doc-title">{document.title}</h2>
        <p>{document.lead}</p>
        <div className="legal-hero-actions">
          <LegalDownloadButton kind={kind} locale={locale} label={copy.download} />
          <Link href={route} className="secondary-button" data-testid="legal-related-link">{copy.related}: {copy[related].title} <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
    <div className="legal-layout">
      <aside className="legal-toc" aria-label={copy.contents}>
        <strong>{copy.contents}</strong>
        {document.sections.map((section, index) => <a href={`#${legalSectionIds[kind][index]}`} key={legalSectionIds[kind][index]}>{String(index + 1).padStart(2, "0")} · {section.heading}</a>)}
      </aside>
      <article className="legal-doc" data-legal-article lang={locale}>
        <h1>{document.title}</h1>
        <p className="legal-doc-lead">{document.lead}</p>
        <p className="legal-doc-meta">{copy.effective} · {kind === "terms" ? copy.operator : copy.controller}</p>
        <p className="legal-doc-contact">{copy.contact}: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
        {document.sections.map((section, index) => <section id={legalSectionIds[kind][index]} className="legal-section" key={legalSectionIds[kind][index]}>
          <span>{String(index + 1).padStart(2, "0")}</span><h2>{section.heading}</h2><p>{section.body}</p>
        </section>)}
        <p className="legal-doc-related">{copy.related}: <Link href={route}>{copy[related].title}</Link></p>
      </article>
    </div>
  </main>;
}
