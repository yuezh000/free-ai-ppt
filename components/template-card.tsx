import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers3, Sparkles } from "lucide-react";
import { templatePreviewSize } from "@/lib/template-preview";
import type { PptTemplate } from "@/lib/templates";
import { localizePath, type Locale } from "@/lib/i18n";
import { templateSeoCopy } from "@/lib/seo-i18n";
import { localizedTemplateName, templateCopy } from "@/lib/template-i18n";

export function TemplateCard({ template, locale = "en" }: { template: PptTemplate; locale?: Locale }) {
  const t = templateCopy(locale);
  const name = localizedTemplateName(template, locale);
  const seo = templateSeoCopy(locale);
  // Use document links for all three entry points to the same SEO page.
  const route = localizePath(locale, `/templates/${template.slug}`);
  const testId = `template-${template.slug}`;
  return (
    <article className="template-card">
      <a href={route} className="template-card-preview" data-testid={`${testId}-cover-link`}>
        <div className="template-cover">
          <Image className="template-cover-image" src={`/templates/previews/${template.slug}/01.jpg`} alt={`${name.name} · ${t.preview}`} {...templatePreviewSize(template)} />
        </div>
      </a>
      <div className="template-card-copy">
        <span><Layers3 size={14} /> {t.slides}</span>
        <h3><a href={route} data-testid={`${testId}-detail-link`}>{name.name}</a></h3>
        <p>{locale === "en" ? template.description : seo.templateDescription(name.shortName)}</p>
        <div className="template-card-actions">
          <a href={route} data-testid={`${testId}-preview-link`}>{t.preview}<ArrowRight size={15} /></a>
          <Link data-testid={`${testId}-use`} href={`${localizePath(locale)}?template=${template.slug}#generator`}><Sparkles size={14} />{t.customize}</Link>
        </div>
      </div>
    </article>
  );
}
