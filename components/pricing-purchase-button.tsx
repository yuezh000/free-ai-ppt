"use client";

import { useState } from "react";
import { captureConversion, conversionEvents } from "@/lib/analytics";
import { openAuthDialog, readAuthSession } from "@/lib/client-auth";
import type { Locale } from "@/lib/i18n";

const packages = ["", "pages_10", "pages_100", "pages_250"] as const;
const testMode = process.env.NEXT_PUBLIC_WAFFO_TEST_PAYMENTS === "true";
export const testPaymentNote: Record<Locale, string> = {
  en: "Test payments only; no real charge.",
  "zh-CN": "仅供测试支付，不会实际扣款。",
  "zh-TW": "僅供測試付款，不會實際扣款。",
  ja: "テスト決済のみです。実際の請求はありません。",
  ko: "테스트 결제 전용이며 실제로 청구되지 않습니다.",
  fr: "Paiement de test uniquement, sans débit réel.",
  es: "Solo pagos de prueba; no se realizará ningún cargo real.",
  ru: "Только тестовый платёж; реальные средства не списываются.",
};
export const isTestPaymentEnabled = testMode;

export function PricingPurchaseButton({ index, locale, name, price, label, className, onComingSoon }: {
  index: 1 | 2 | 3;
  locale: Locale;
  name: string;
  price: string;
  label: string;
  className: string;
  onComingSoon: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  async function select() {
    captureConversion(conversionEvents.pricingPlanSelected, { locale, plan_index: index, plan_name: name });
    captureConversion(conversionEvents.pricingPaymentClicked, { locale, plan_index: index, plan_name: name, price, payment_status: testMode ? "test_checkout_started" : "coming_soon" });
    if (!testMode) { onComingSoon(); return; }
    const session = readAuthSession();
    if (!session) { openAuthDialog(); return; }
    setBusy(true);
    setError(false);
    try {
      const response = await fetch("/api/v1/payments/checkout", {
        method: "POST",
        headers: { Authorization: `Bearer ${session.token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ package: packages[index] }),
      });
      if (!response.ok) throw new Error("checkout failed");
      const result = await response.json() as { checkout_url?: string };
      if (!result.checkout_url?.startsWith("https://pancake.waffo.ai/")) throw new Error("invalid checkout URL");
      window.location.assign(result.checkout_url);
    } catch {
      setError(true);
      setBusy(false);
    }
  }
  return <>
    <button data-testid={`pricing-plan-${index}-select`} onClick={select} disabled={busy} className={className}>{busy ? "…" : label}</button>
    {error && <p role="alert" data-testid={`pricing-plan-${index}-error`}>Checkout is temporarily unavailable.</p>}
  </>;
}
