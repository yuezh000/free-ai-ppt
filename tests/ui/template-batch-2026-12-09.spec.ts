import { expect, test } from "@playwright/test";
import decks from "../../lib/template-seeds-2026-12-09.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const origins = ["", "/zh-CN", "/zh-TW", "/ja", "/ko", "/fr", "/es", "/ru"];

for (const { slug, categorySlug, name, description } of decks) {
  test(`December 9 category, detail, gallery and download for ${slug}`, async ({ page, request }) => {
    await page.goto(`/templates/${categorySlug}`);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await page.getByTestId(`template-${slug}-detail-link`).click();
    await expect(page).toHaveURL(`/templates/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://freeaippt.space/templates/${slug}`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
    for (const type of ["CreativeWork", "BreadcrumbList", "FAQPage"]) expect(schemas.join(" ")).toContain(type);
    await expect(page.getByTestId(`template-${slug}-download`)).toHaveAttribute("href", `/templates/files/${slug}.pptx`);
    await expect(page.getByTestId(`template-${slug}-customize`)).toHaveAttribute("href", `/?template=${slug}#generator`);
    const file = await request.get(`/templates/files/${slug}.pptx`);
    expect(file.status()).toBe(200);
    expect((await file.body()).subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  });
}

test("Chinese archive AI review keeps its language and template selection", async ({ page }) => {
  const slug = "archive-metadata-ai-review-brief";
  await page.goto("/zh-CN/templates/artificial-intelligence");
  await page.getByTestId(`template-${slug}-detail-link`).click();
  await expect(page).toHaveURL(`/zh-CN/templates/${slug}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("免费馆藏元数据 AI 审核 PowerPoint 模板");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://freeaippt.space/zh-CN/templates/${slug}`);
  for (const [index, locale] of ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"].entries()) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${locale}"]`))
      .toHaveAttribute("href", `https://freeaippt.space${origins[index]}/templates/${slug}`);
  }
  await page.getByTestId(`template-${slug}-customize`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
});

test("December 9 detail and category are indexed in every language", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  expect(entries.length).toBe(expectedInventory.sitemapUrls);
  expect(new Set(entries).size).toBe(expectedInventory.sitemapUrls);
  for (const { slug, categorySlug } of decks) {
    for (const prefix of origins) {
      expect(entries).toContain(`https://freeaippt.space${prefix}/templates/${slug}`);
      expect(entries).toContain(`https://freeaippt.space${prefix}/templates/${categorySlug}`);
    }
  }
});
