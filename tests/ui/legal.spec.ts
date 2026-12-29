import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const cases = [
  ["en", "Terms of Service", "Privacy Policy"],
  ["zh-CN", "服务条款", "隐私政策"],
  ["zh-TW", "服務條款", "隱私權政策"],
  ["ja", "利用規約", "プライバシーポリシー"],
  ["ko", "서비스 약관", "개인정보 처리방침"],
  ["fr", "Conditions d’utilisation", "Politique de confidentialité"],
  ["es", "Términos del servicio", "Política de privacidad"],
  ["ru", "Условия использования", "Политика конфиденциальности"],
] as const;

for (const [locale, terms, privacy] of cases) {
  test(`${locale} legal pages preserve language and navigation`, async ({ page }) => {
    const prefix = locale === "en" ? "" : `/${locale}`;
    await page.goto(`${prefix}/terms`);
    await expect(page.getByRole("heading", { level: 1, name: terms })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", `https://freeaippt.space${prefix}/terms`);
    await expect(page.getByTestId("site-footer").getByTestId("footer-terms-link")).toHaveAttribute("href", `${prefix}/terms`);
    await expect(page.getByTestId("site-footer").getByTestId("footer-privacy-link")).toHaveText(privacy);
    await expect(page.locator(".legal-hero")).toBeVisible();
    await page.getByTestId("legal-related-link").click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/privacy$`));
    await expect(page.getByRole("heading", { level: 1, name: privacy })).toBeVisible();
    await expect(page.getByTestId("footer-contact-link")).toHaveAttribute("href", "mailto:tomchamberlain000@gmail.com");
    await expect(page.getByTestId("footer-terms-link")).toHaveText(terms);
  });
}

test("offline download contains the complete localized document and inline styles", async ({ page }) => {
  await page.goto("/ja/privacy");
  const event = page.waitForEvent("download");
  await page.getByTestId("privacy-download").click();
  const download = await event;
  expect(download.suggestedFilename()).toBe("freeaippt-privacy-ja.html");
  const html = await readFile(await download.path(), "utf8");
  expect(html).toContain('<html lang="ja">');
  expect(html).toContain("<style>");
  expect(html).toContain("downloadFullHtml()");
  expect(html).toContain("プライバシーポリシー");
  expect(html).toContain("150日");
  expect(html).not.toContain("/_next/");
});

test("legacy HTML links redirect to the selected language", async ({ page }) => {
  await page.goto("/zh-CN");
  await page.goto("/privacy.html");
  await expect(page).toHaveURL(/\/zh-CN\/privacy$/);
  await expect(page.getByRole("heading", { level: 1, name: "隐私政策" })).toBeVisible();
  await page.goto("/terms.html#refunds");
  await expect(page).toHaveURL(/\/zh-CN\/terms#refunds$/);
});

test("language switcher and pricing refund links stay on localized legal routes", async ({ page }) => {
  await page.goto("/zh-CN/pricing");
  await expect(page.getByTestId("pricing-refund-policy")).toHaveAttribute("href", "/zh-CN/terms#refunds");
  await page.getByTestId("pricing-refund-policy").click();
  await expect(page).toHaveURL(/\/zh-CN\/terms#refunds$/);
  await page.locator(".language-select select").selectOption("fr");
  await expect(page).toHaveURL(/\/fr\/terms$/);
  await expect(page.getByRole("heading", { level: 1, name: "Conditions d’utilisation" })).toBeVisible();
});

test("sitemap indexes every legal language and omits legacy HTML URLs", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBeTruthy();
  const xml = await response.text();
  for (const [locale] of cases) {
    const prefix = locale === "en" ? "" : `/${locale}`;
    expect(xml).toContain(`https://freeaippt.space${prefix}/terms`);
    expect(xml).toContain(`https://freeaippt.space${prefix}/privacy`);
  }
  expect(xml).not.toContain("/terms.html");
  expect(xml).not.toContain("/privacy.html");
});
