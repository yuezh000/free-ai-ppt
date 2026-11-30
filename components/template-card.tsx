import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers3, Sparkles } from "lucide-react";
import type { PptTemplate } from "@/lib/templates";
import { localizePath, type Locale } from "@/lib/i18n";
import { templateSeoCopy } from "@/lib/seo-i18n";
import { localizedTemplateName, templateCopy } from "@/lib/template-i18n";

export function TemplateCard({ template, locale = "en" }: { template: PptTemplate; locale?: Locale }) {
  const t = templateCopy(locale);
  const name = localizedTemplateName(template, locale);
  const seo = templateSeoCopy(locale);
  const route = localizePath(locale, `/templates/${template.slug}`);
  const testId = `template-${template.slug}`;
  return (
    <article className="template-card">
      <Link href={route} className="template-card-preview" data-testid={`${testId}-cover-link`}>
        <div className="template-cover">
          <Image className="template-cover-image" src={`/templates/previews/${template.slug}/01.jpg`} alt={`${name.name} · ${t.preview}`} width={1600} height={900} />
        </div>
      </Link>
      <div className="template-card-copy">
        <span><Layers3 size={14} /> {t.slides}</span>
        <h3><Link href={route} data-testid={`${testId}-detail-link`}>{name.name}</Link></h3>
        <p>{locale === "en" ? template.description : seo.templateDescription(name.shortName)}</p>
        <div className="template-card-actions">
          <Link href={route} data-testid={`${testId}-preview-link`}>{t.preview}<ArrowRight size={15} /></Link>
          <Link data-testid={`${testId}-use`} href={`${localizePath(locale)}?template=${template.slug}#generator`}><Sparkles size={14} />{t.customize}</Link>
        </div>
      </div>
    </article>
  );
}
