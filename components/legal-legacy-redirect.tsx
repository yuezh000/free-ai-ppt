"use client";

import { useEffect } from "react";
import { isLocale } from "@/lib/i18n";
import type { LegalKind } from "@/lib/legal-i18n";

export function LegalLegacyRedirect({ kind }: { kind: LegalKind }) {
  useEffect(() => {
    if (window.location.pathname !== `/${kind}.html`) return;
    let locale = "en";
    try {
      const saved = window.localStorage.getItem("freeppt-locale");
      if (saved && isLocale(saved)) locale = saved;
    } catch { /* Continue to the English page when browser storage is unavailable. */ }
    const prefix = locale === "en" ? "" : `/${locale}`;
    window.location.replace(`${prefix}/${kind}${window.location.hash}`);
  }, [kind]);
  return null;
}
