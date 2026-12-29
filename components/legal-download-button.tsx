"use client";

import type { LegalKind } from "@/lib/legal-i18n";
import type { Locale } from "@/lib/i18n";

const offlineStyles = `
:root{font-family:Arial,Helvetica,sans-serif;color:#10221d;background:#f7f8f3}
*{box-sizing:border-box}body{margin:0;padding:32px 18px}a{color:#087653;text-decoration:underline}
.legal-doc{max-width:860px;margin:auto;background:#fff;border:1px solid #dfe6df;border-radius:20px;padding:clamp(24px,5vw,56px);box-shadow:0 18px 45px rgba(16,34,29,.07)}
.legal-doc h1{font-size:clamp(32px,5vw,52px);line-height:1.1;letter-spacing:-.04em;margin:0 0 15px}
.legal-doc h2{font-size:22px;line-height:1.35;margin:34px 0 12px}.legal-doc p{font-size:16px;line-height:1.75;color:#3c4c45;margin:0 0 14px;overflow-wrap:anywhere}
.legal-doc .legal-doc-meta{font-size:14px;color:#60706a;margin-bottom:28px}.legal-doc .legal-doc-lead{font-size:19px;color:#10221d;margin-bottom:28px}
.legal-doc .legal-doc-related{border-top:1px solid #dfe6df;padding-top:20px;margin-top:36px}.legal-doc .legal-doc-contact{margin-top:20px}
.offline-toolbar{max-width:860px;margin:0 auto 14px;text-align:right}.offline-download{background:#10221d;color:#fff;border:0;border-radius:9px;padding:10px 16px;font:700 14px Arial,Helvetica,sans-serif;cursor:pointer}
`;

export function LegalDownloadButton({ kind, locale, label }: { kind: LegalKind; locale: Locale; label: string }) {
  function download() {
    const article = document.querySelector<HTMLElement>("[data-legal-article]");
    if (!article) return;
    const title = document.title.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
    const offlineArticle = article.cloneNode(true) as HTMLElement;
    const heading = offlineArticle.querySelector(".legal-doc-title");
    if (heading) {
      const h1 = document.createElement("h1");
      h1.textContent = heading.textContent;
      h1.className = heading.className;
      heading.replaceWith(h1);
    }
    const filename = `freeaippt-${kind}-${locale}.html`;
    const offlineButton = document.createElement("button");
    offlineButton.type = "button";
    offlineButton.className = "offline-download";
    offlineButton.setAttribute("onclick", "downloadFullHtml()");
    offlineButton.textContent = label;
    const script = `function downloadFullHtml(){const html='<!doctype html>\\n'+document.documentElement.outerHTML;const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=${JSON.stringify(filename)};document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}`;
    const html = `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>${offlineStyles}</style></head><body><div class="offline-toolbar">${offlineButton.outerHTML}</div>${offlineArticle.outerHTML}<script>${script}</script></body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <button type="button" className="primary-button legal-download" data-testid={`${kind}-download`} onClick={download}>{label}</button>;
}
