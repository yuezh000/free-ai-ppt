import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import JSZip from "jszip";
import batch from "../../lib/template-seeds-2026-12-17.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const locales = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const origin = "https://freeaippt.space";
const prefix = (locale: string) => locale === "en" ? "" : "/" + locale;

for (const { slug, name, categorySlug, description, slides } of batch) {
  test(`December 17 · ${slug} has a working gallery and editable download`, async ({ page }) => {
    const id = "template-" + slug;
    const path = "/templates/" + slug;
    const file = `/templates/files/${slug}.pptx`;
    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(page.getByTestId(id + "-detail-link")).toHaveText(name);
    await expect(page.getByTestId(id + "-use")).toHaveAttribute("href", `/?template=${slug}#generator`);
    const cover = page.getByTestId(id + "-cover-link");
    await expect(cover).toHaveAttribute("href", path);
    await expect(cover.locator("img")).toHaveAttribute("src", `/templates/previews/${slug}/01.jpg`);
    await Promise.all([page.waitForURL(path), cover.click()]);
    await expect(page).toHaveURL(path);
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + path);
    await expect(page.locator(".included-section > div > span")).toHaveText(
      slides.map(({ eyebrow }, i) => String(i + 1).padStart(2, "0") + eyebrow)
    );
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await page.getByTestId(id + "-slide-3").click();
    const preview = page.locator(".preview-modal img");
    await expect(preview).toHaveAttribute("src", `/templates/previews/${slug}/03.jpg`);
    await page.getByTestId("template-preview-next").click();
    await expect(preview).toHaveAttribute("src", `/templates/previews/${slug}/04.jpg`);
    await page.getByTestId("template-preview-close").click();

    for (const placement of ["", "-footer"]) {
      await expect(page.getByTestId(id + "-download" + placement)).toHaveAttribute("href", file);
      await expect(page.getByTestId(id + "-customize" + placement)).toHaveAttribute("href", `/?template=${slug}#generator`);
    }
    const pending = page.waitForEvent("download");
    await page.getByTestId(id + "-download-footer").click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe(slug + ".pptx");
    const actual = await readFile(await download.path());
    expect(actual.equals(await readFile("public" + file))).toBe(true);
    const pptx = await JSZip.loadAsync(actual, { checkCRC32: true });
    const pages = pptx.file(/^ppt\/slides\/slide\d+\.xml$/);
    expect(pages).toHaveLength(8);
    expect(pptx.file(/^ppt\/(?:media|embeddings|fonts)\/.+/)).toHaveLength(0);
    for (const pageXml of pages) {
      const xml = await pageXml.async("string");
      expect(xml).toContain("<a:t>");
      expect(xml).toContain("<p:sp>");
      expect(xml).not.toContain("<p:pic>");
    }
  });
}

test("Moon phases keeps Simplified Chinese through category, mobile gallery and customization", async ({ page }) => {
  const slug = "moon-phases-light-and-view-lesson";
  const id = "template-" + slug;
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-education").click();
  await expect(page).toHaveURL("/zh-CN/templates/education");
  await page.getByTestId(id + "-detail-link").click();
  await expect(page).toHaveURL("/zh-CN/templates/" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费月相变化科学课 PowerPoint 模板");
  await page.getByTestId(id + "-slide-6").click();
  await expect(page.locator(".preview-modal img")).toHaveAttribute("src", `/templates/previews/${slug}/06.jpg`);
  await page.getByTestId("template-preview-close").click();
  await page.getByTestId(id + "-customize").click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
  await expect(page.locator(".selected-template")).toContainText("月相变化科学课");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});

test("December 17 resources have unique dated sitemap entries in all locales", async ({ request }) => {
  expect(batch.map(d => d.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  const dates = new Map(entries.map(([, url, date]) => [url, date]));
  expect(entries).toHaveLength(expectedInventory.sitemapUrls);
  expect(dates.size).toBe(entries.length);
  for (const locale of locales) {
    const root = origin + prefix(locale) + "/templates/";
    for (const { categorySlug, slug } of batch) {
      expect(dates.has(root + categorySlug)).toBe(true);
      expect(dates.get(root + slug)).toMatch(/^2026-12-17T/);
    }
  }
});
