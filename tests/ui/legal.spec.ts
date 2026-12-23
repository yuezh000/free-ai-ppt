import { expect, test } from "@playwright/test";

test("footer exposes support, terms and privacy with offline HTML downloads", async ({ page, request }) => {
  await page.goto("/");
  const footer = page.getByTestId("site-footer");
  await expect(footer.getByTestId("footer-contact-link")).toHaveAttribute("href", "mailto:tomchamberlain000@gmail.com");
  await footer.getByTestId("footer-terms-link").click();
  await expect(page).toHaveURL(/\/terms\.html$/);
  await expect(page.getByRole("heading", { name: "Terms of Service" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "服务条款" })).toBeVisible();
  const termsDownload = page.waitForEvent("download");
  await page.getByTestId("terms-download").click();
  expect((await termsDownload).suggestedFilename()).toBe("freeaippt-terms.html");
  await page.goto("/privacy.html");
  await expect(page.getByRole("heading", { name: "Privacy Policy" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "隐私政策" })).toBeVisible();
  const privacyDownload = page.waitForEvent("download");
  await page.getByTestId("privacy-download").click();
  expect((await privacyDownload).suggestedFilename()).toBe("freeaippt-privacy.html");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  expect(xml).toContain("https://freeaippt.space/terms.html");
  expect(xml).toContain("https://freeaippt.space/privacy.html");
  await page.goto("/zh-CN/pricing");
  await expect(page.getByTestId("pricing-refund-policy")).toHaveAttribute("href", "/terms.html#refunds");
});
