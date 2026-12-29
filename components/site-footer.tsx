"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale, localizePath, type Locale } from "@/lib/i18n";
import { legalCopy, supportEmail } from "@/lib/legal-i18n";

const tagline: Record<Locale, string> = {
  en: "AI presentations and editable PowerPoint templates.",
  "zh-CN": "AI 演示文稿与可编辑的 PowerPoint 模板。",
  "zh-TW": "AI 簡報與可編輯的 PowerPoint 範本。",
  ja: "AIプレゼンテーションと編集可能なPowerPointテンプレート。",
  ko: "AI 발표 자료와 편집 가능한 PowerPoint 템플릿.",
  fr: "Présentations IA et modèles PowerPoint modifiables.",
  es: "Presentaciones con IA y plantillas PowerPoint editables.",
  ru: "ИИ-презентации и редактируемые шаблоны PowerPoint.",
};

export function SiteFooter() {
  const pathname = usePathname();
  const segment = pathname.split("/").filter(Boolean)[0];
  const locale: Locale = segment && isLocale(segment) ? segment : "en";
  const copy = legalCopy[locale];
  return (
    <footer className="site-footer" data-testid="site-footer">
      <div className="site-footer-inner">
        <div>
          <strong>FreeAIPPT</strong>
          <p>{tagline[locale]}</p>
        </div>
        <nav aria-label={copy.eyebrow}>
          <Link href={localizePath(locale, "/terms")} data-testid="footer-terms-link">{copy.terms.title}</Link>
          <Link href={localizePath(locale, "/privacy")} data-testid="footer-privacy-link">{copy.privacy.title}</Link>
          <a href={`mailto:${supportEmail}`} data-testid="footer-contact-link">{copy.contact}: {supportEmail}</a>
        </nav>
      </div>
    </footer>
  );
}
