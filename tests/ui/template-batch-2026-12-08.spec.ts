import { expect, test } from "@playwright/test";
import decks from "../../lib/template-seeds-2026-12-08.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

for (const { slug, categorySlug, name, description } of decks) {
  test(`December 8 category, detail, preview and download for ${slug}`, async ({ page, request }) => {
    await page.goto(`/templates/${categorySlug}`);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    const card = page.getByTestId(`template-${slug}-detail-link`);
    await expect(card).toHaveText(name);
    await card.click();
    await expect(page).toHaveURL(`/templates/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://freeaippt.space/templates/${slug}`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    const detailJsonLd = page.locator('main > script[type="application/ld+json"]');
    const structuredData = await detailJsonLd.textContent();
    expect(structuredData).toContain("CreativeWork");
    expect(structuredData).toContain("BreadcrumbList");
    expect(structuredData).toContain("FAQPage");
    const file = `/templates/files/${slug}.pptx`;
    await expect(page.getByTestId(`template-${slug}-download`)).toHaveAttribute("href", file);
    await expect(page.getByTestId(`template-${slug}-customize`)).toHaveAttribute("href", `/?template=${slug}#generator`);
    const response = await request.get(file);
    expect(response.status()).toBe(200);
    expect((await response.body()).subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  });
}

test("Chinese neurology case preserves language and selected template", async ({ page }) => {
  const slug = "headache-assessment-neurology-case";
  await page.goto("/zh-CN/templates/medical");
  await page.getByTestId(`template-${slug}-detail-link`).click();
  await expect(page).toHaveURL(`/zh-CN/templates/${slug}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("免费头痛评估神经科临床病例 PowerPoint 模板");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://freeaippt.space/zh-CN/templates/${slug}`);
  await page.getByTestId(`template-${slug}-customize`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
});

test("December 8 category and detail routes are present in all sitemap locales", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const urls = new Set([...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((entry) => entry[1]));
  expect(urls.size).toBe(expectedInventory.sitemapUrls);
  for (const { slug, categorySlug } of decks) {
    for (const prefix of ["", "/zh-CN", "/zh-TW", "/ja", "/ko", "/fr", "/es", "/ru"]) {
      expect(urls.has(`https://freeaippt.space${prefix}/templates/${slug}`)).toBeTruthy();
      expect(urls.has(`https://freeaippt.space${prefix}/templates/${categorySlug}`)).toBeTruthy();
    }
  }
});
