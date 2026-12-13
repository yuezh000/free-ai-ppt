import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import decks from "../../lib/template-seeds-2026-12-13.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const site = "https://freeaippt.space";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const prefix = (locale: string) => locale === "en" ? "" : `/${locale}`;

for (const { slug, categorySlug, name, description } of decks) {
  test(`December 13 card, detail, gallery and file for ${slug}`, async ({ page }) => {
    const id = `template-${slug}`;
    const detail = `/templates/${slug}`;
    const file = `/templates/files/${slug}.pptx`;
    const preview = `/templates/previews/${slug}`;
    await page.goto(`/templates/${categorySlug}`);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(page.getByTestId(`${id}-cover-link`).locator("img")).toHaveAttribute("src", `${preview}/01.jpg`);
    await expect(page.getByTestId(`${id}-detail-link`)).toHaveText(name);
    await page.getByTestId(`${id}-detail-link`).click();
    await expect(page).toHaveURL(detail);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page).toHaveTitle(`${name}: Free Download | FreeAIPPT`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + detail);
    for (const locale of languages) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${locale}"]`))
        .toHaveAttribute("href", site + prefix(locale) + detail);
    }
    const data = await page.locator('main > script[type="application/ld+json"]').textContent();
    expect(JSON.parse(data ?? "[]")).toEqual(expect.arrayContaining([
      expect.objectContaining({ "@type": "CreativeWork", url: site + detail,
        encoding: expect.objectContaining({ contentUrl: site + file }) }),
      expect.objectContaining({ "@type": "BreadcrumbList" }),
      expect.objectContaining({ "@type": "FAQPage" }),
    ]));
    await expect(page.locator(".included-section b")).toHaveCount(8);
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await page.getByTestId(`${id}-slide-1`).click();
    await page.getByTestId("template-preview-previous").click();
    await expect(page.locator(".preview-modal img")).toHaveAttribute("src", `${preview}/08.jpg`);
    await page.getByTestId("template-preview-next").click();
    await expect(page.locator(".preview-controls span")).toHaveText("1 / 8");
    await page.getByTestId("template-preview-close").click();
    for (const suffix of ["", "-footer"]) {
      await expect(page.getByTestId(`${id}-customize${suffix}`)).toHaveAttribute("href", `/?template=${slug}#generator`);
      await expect(page.getByTestId(`${id}-download${suffix}`)).toHaveAttribute("href", file);
    }
    const ready = page.waitForEvent("download");
    await page.getByTestId(`${id}-download`).click();
    const download = await ready;
    expect(download.suggestedFilename()).toBe(`${slug}.pptx`);
    expect((await readFile(await download.path())).equals(await readFile(`public${file}`))).toBe(true);
  });
}

test("butterfly lesson stays in Simplified Chinese through customization", async ({ page }) => {
  const slug = "butterfly-line-symmetry-lesson";
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-education").click();
  await expect(page).toHaveURL("/zh-CN/templates/education");
  await page.getByTestId(`template-${slug}-detail-link`).click();
  await expect(page).toHaveURL(`/zh-CN/templates/${slug}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("免费蝴蝶轴对称数学课 PowerPoint 模板");
  await page.getByTestId(`template-${slug}-customize-footer`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
  await expect(page.locator(".selected-template")).toContainText("蝴蝶轴对称数学课");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});

test("December 13 has one deck per category with reciprocal sitemap coverage", async ({ request }) => {
  expect(decks.map(d => d.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  const urls = new Set(entries);
  expect(entries).toHaveLength(expectedInventory.sitemapUrls);
  expect(urls.size).toBe(entries.length);
  for (const locale of languages) {
    for (const { slug, categorySlug } of decks) {
      for (const path of [categorySlug, slug]) expect(urls.has(`${site}${prefix(locale)}/templates/${path}`)).toBe(true);
    }
  }
});
