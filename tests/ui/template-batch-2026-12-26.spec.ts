import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import JSZip from "jszip";
import decks from "../../lib/template-seeds-2026-12-26.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const site = "https://freeaippt.space";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const root = (lang: string) => site + (lang === "en" ? "" : "/" + lang);

for (const { slug, name, categorySlug, description, slides } of decks) {
  test("December 26 · browse, preview and download " + slug, async ({ page }) => {
    const id = (part: string) => page.getByTestId("template-" + slug + "-" + part);
    const path = "/templates/" + slug;
    const file = "/templates/files/" + slug + ".pptx";
    const previews = "/templates/previews/" + slug + "/";
    const customize = "/?template=" + slug + "#generator";

    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(id("detail-link")).toHaveText(name);
    await expect(id("use")).toHaveAttribute("href", customize);
    await expect(id("cover-link").locator("img")).toHaveAttribute("src", previews + "01.jpg");
    await id("preview-link").click();
    await expect(page).toHaveURL(path);
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + path);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    for (const lang of languages) {
      await expect(page.locator('link[hreflang="' + lang + '"]')).toHaveAttribute("href", root(lang) + path);
    }
    const data = await page.locator('main script[type="application/ld+json"]').evaluateAll(
      scripts => scripts.flatMap(script => JSON.parse(script.textContent || "[]"))
    );
    expect(data).toEqual(expect.arrayContaining([
      expect.objectContaining({ "@type": "CreativeWork", name, description, url: site + path,
        isAccessibleForFree: true, encoding: expect.objectContaining({ contentUrl: site + file }) }),
      expect.objectContaining({ "@type": "FAQPage" }),
      expect.objectContaining({ "@type": "BreadcrumbList" }),
    ]));
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await expect(page.locator(".included-section > div > span")).toHaveText(
      slides.map(({ eyebrow }, i) => "0" + (i + 1) + eyebrow)
    );
    await id("slide-8").click();
    await page.getByTestId("template-preview-next").click();
    const modal = page.locator(".preview-modal img");
    await expect(modal).toHaveAttribute("src", previews + "01.jpg");
    await expect.poll(() => modal.evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight]))
      .toEqual([1920, 1080]);
    await page.getByTestId("template-preview-previous").click();
    await expect(modal).toHaveAttribute("src", previews + "08.jpg");
    await page.getByTestId("template-preview-close").click();
    for (const placement of ["", "-footer"]) {
      await expect(id("download" + placement)).toHaveAttribute("href", file);
      await expect(id("customize" + placement)).toHaveAttribute("href", customize);
    }
    const download = page.waitForEvent("download");
    await id("download-footer").click();
    const pptx = await download;
    expect(pptx.suggestedFilename()).toBe(slug + ".pptx");
    const bytes = await readFile(await pptx.path());
    expect(bytes.equals(await readFile("public" + file))).toBe(true);
    const zip = await JSZip.loadAsync(bytes, { checkCRC32: true });
    expect(zip.file(/^ppt\/slides\/slide\d+\.xml$/)).toHaveLength(8);
    expect(zip.file(/^ppt\/(media|fonts|embeddings|charts)\//)).toHaveLength(0);
    for (const [i, slide] of slides.entries()) {
      const xml = await zip.file("ppt/slides/slide" + (i + 1) + ".xml")!.async("string");
      const copy = Array.from(xml.matchAll(/<a:t>([^<]*)<\/a:t>/g), m => m[1]).join(" ")
        .replaceAll("&amp;", "&").replaceAll("&apos;", "'").replace(/\s+/g, " ");
      const counter = "0" + (i + 1) + " / 08";
      for (const field of [slide.title, slide.body, counter, ...(slide.items || []).map(item => item[1])]) {
        expect(copy).toContain(field);
      }
      const text = copy.replace(counter, "");
      expect(text.replace(/\d[\d,.]*\*/g, "")).not.toMatch(/\d/);
      if (/\d/.test(text)) expect(text).toContain("* Illustrative figures only");
      expect(xml).not.toContain("<p:pic>");
    }
  });
}

test("December 26 · all new detail routes are indexed under existing categories", async ({ request }) => {
  expect(decks.map(d => d.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  const dates = new Map(entries.map(([, url, date]) => [url, date]));
  expect(dates.size).toBe(entries.length);
  expect(dates.size).toBe(expectedInventory.sitemapUrls);
  for (const lang of languages) {
    const catalog = root(lang) + "/templates";
    for (const { slug, categorySlug } of decks) {
      const date = dates.get(catalog + "/" + slug);
      expect(date).toMatch(/^2026-12-26T/);
      expect(dates.get(catalog + "/" + categorySlug)).toBe(dates.get(catalog));
      expect(dates.get(catalog)! >= date!).toBe(true);
    }
  }
});

test("Chinese mobile selection keeps the whiteboard roadmap and locale", async ({ page }) => {
  const slug = "whiteboard-voting-product-roadmap";
  const id = "template-" + slug;
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-product-roadmap").click();
  await expect(page).toHaveURL("/zh-CN/templates/product-roadmap");
  await page.getByTestId(id + "-cover-link").click();
  await expect(page).toHaveURL("/zh-CN/templates/" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费在线白板投票功能产品路线图 PowerPoint 模板");
  await expect(page.getByTestId(id + "-download")).toHaveAttribute("href", "/templates/files/" + slug + ".pptx");
  await page.getByTestId(id + "-customize").click();
  await expect(page).toHaveURL("/zh-CN?template=" + slug + "#generator");
  await expect(page.locator(".selected-template")).toContainText("在线白板投票功能产品路线图");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});
