import { expect, test } from "@playwright/test";
import decks from "../../lib/template-seeds-2026-12-12.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const origin = "https://freeaippt.space";
const locales = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const prefix = (locale: string) => locale === "en" ? "" : `/${locale}`;

for (const { slug, categorySlug, name, description } of decks) {
  test(`December 12 category, metadata, preview and download for ${slug}`, async ({ page, request }) => {
    await page.goto(`/templates/${categorySlug}`);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    const card = page.getByTestId(`template-${slug}-detail-link`);
    await expect(card).toHaveText(name);
    await card.click();
    const detail = `/templates/${slug}`;
    await expect(page).toHaveURL(detail);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page).toHaveTitle(`${name}: Free Download | FreeAIPPT`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + detail);
    for (const locale of locales) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${locale}"]`))
        .toHaveAttribute("href", origin + prefix(locale) + detail);
    }

    const url = `/templates/files/${slug}.pptx`;
    const schema = JSON.parse((await page.locator('main > script[type="application/ld+json"]').textContent()) ?? "[]");
    expect(schema).toEqual(expect.arrayContaining([
      expect.objectContaining({ "@type": "CreativeWork", url: origin + detail,
        encoding: expect.objectContaining({ contentUrl: origin + url }) }),
      expect.objectContaining({ "@type": "BreadcrumbList" }),
      expect.objectContaining({ "@type": "FAQPage" }),
    ]));
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await page.getByTestId(`template-${slug}-slide-8`).click();
    await expect(page.locator(".preview-controls span")).toHaveText("8 / 8");
    await page.getByTestId("template-preview-next").click();
    await expect(page.locator(".preview-controls span")).toHaveText("1 / 8");
    await page.getByTestId("template-preview-close").click();

    for (const suffix of ["", "-footer"]) {
      await expect(page.getByTestId(`template-${slug}-download${suffix}`)).toHaveAttribute("href", url);
      await expect(page.getByTestId(`template-${slug}-customize${suffix}`))
        .toHaveAttribute("href", `/?template=${slug}#generator`);
    }
    const file = await request.get(url);
    expect(file.status()).toBe(200);
    expect((await file.body()).subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  });
}

test("Chinese line break lesson keeps the locale and selection from category to generator", async ({ page }) => {
  const slug = "poetry-line-break-lesson";
  await page.goto("/zh-CN/templates");
  await page.getByTestId("template-category-education").click();
  await expect(page).toHaveURL("/zh-CN/templates/education");
  await page.getByTestId(`template-${slug}-detail-link`).click();
  await expect(page).toHaveURL(`/zh-CN/templates/${slug}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("免费诗歌分行课 PowerPoint 模板");
  await page.getByTestId(`template-${slug}-customize`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
  await expect(page.locator(".selected-template")).toContainText("诗歌分行课");
});

test("December 12 covers each category and exposes every detail in all eight languages", async ({ request }) => {
  expect(decks.map(({ categorySlug }) => categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const urls = [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((entry) => entry[1]);
  expect(urls).toHaveLength(expectedInventory.sitemapUrls);
  const unique = new Set(urls);
  expect(unique.size).toBe(expectedInventory.sitemapUrls);
  for (const locale of locales) {
    for (const { slug, categorySlug } of decks) {
      for (const path of [slug, categorySlug]) {
        expect(unique.has(`${origin}${prefix(locale)}/templates/${path}`)).toBe(true);
      }
    }
  }
});
