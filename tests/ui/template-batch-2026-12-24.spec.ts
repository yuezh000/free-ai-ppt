import { readFile, readdir } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import JSZip from "jszip";
import batch from "../../lib/template-seeds-2026-12-24.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const site = "https://freeaippt.space";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const prefix = (language: string) => language === "en" ? "" : "/" + language;
const numbers = ["01", "02", "03", "04", "05", "06", "07", "08"];

for (const { slug, categorySlug, name, description, slides } of batch) {
  test("December 24 · browse, inspect and download " + slug, async ({ page }) => {
    const id = (suffix: string) => page.getByTestId("template-" + slug + "-" + suffix);
    const detail = "/templates/" + slug;
    const file = "/templates/files/" + slug + ".pptx";
    const images = "/templates/previews/" + slug + "/";
    const generator = "/?template=" + slug + "#generator";

    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(id("detail-link")).toHaveText(name);
    await expect(id("cover-link").locator("img")).toHaveAttribute("src", images + "01.jpg");
    await expect(id("preview-link")).toHaveAttribute("href", detail);
    await expect(id("use")).toHaveAttribute("href", generator);
    await id("detail-link").click();
    await expect(page).toHaveURL(detail);
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + detail);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    for (const lang of languages) {
      await expect(page.locator('link[hreflang="' + lang + '"]')).toHaveAttribute("href", site + prefix(lang) + detail);
    }
    await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute("href", site + detail);
    const structured = await page.locator('main script[type="application/ld+json"]').evaluateAll(
      nodes => nodes.flatMap(node => JSON.parse(node.textContent || "[]"))
    );
    expect(structured).toEqual(expect.arrayContaining([
      expect.objectContaining({ "@type": "CreativeWork", name, description, url: site + detail,
        isAccessibleForFree: true, encoding: expect.objectContaining({ contentUrl: site + file }) }),
      expect.objectContaining({ "@type": "BreadcrumbList" }),
      expect.objectContaining({ "@type": "FAQPage" }),
    ]));
    await expect(page.locator(".included-section > div > span")).toHaveText(
      slides.map((slide, index) => numbers[index] + slide.eyebrow)
    );
    expect((await readdir("public" + images)).sort()).toEqual(numbers.map(n => n + ".jpg"));
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    for (const [i, n] of numbers.entries()) {
      await expect(id("slide-" + (i + 1)).locator("img")).toHaveAttribute("src", images + n + ".jpg");
    }
    await id("slide-6").click();
    const full = page.locator(".preview-modal img");
    await expect(full).toHaveAttribute("src", images + "06.jpg");
    await expect.poll(() => full.evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight]))
      .toEqual([1920, 1080]);
    await page.getByTestId("template-preview-close").click();
    for (const suffix of ["", "-footer"]) {
      await expect(id("download" + suffix)).toHaveAttribute("href", file);
      await expect(id("customize" + suffix)).toHaveAttribute("href", generator);
    }
    const download = page.waitForEvent("download");
    await id("download").click();
    const pptx = await download;
    expect(pptx.suggestedFilename()).toBe(slug + ".pptx");
    const bytes = await readFile(await pptx.path());
    expect(bytes.equals(await readFile("public" + file))).toBe(true);
    const zip = await JSZip.loadAsync(bytes, { checkCRC32: true });
    expect(zip.file(/^ppt\/slides\/slide\d+\.xml$/)).toHaveLength(8);
    expect(zip.file(/^ppt\/(fonts|media|embeddings|charts)\//)).toHaveLength(0);
    for (const [i, slide] of slides.entries()) {
      const xml = await zip.file("ppt/slides/slide" + (i + 1) + ".xml")!.async("string");
      const copy = Array.from(xml.matchAll(/<a:t>([^<]*)<\/a:t>/g), m => m[1]).join(" ")
        .replace(/\s+/g, " ").replaceAll("&amp;", "&").replaceAll("&apos;", "'");
      const counter = numbers[i] + " / 08";
      for (const field of [slide.title, slide.body, counter, ...(slide.items || []).flatMap(([, value]) => value)]) {
        expect(copy).toContain(field);
      }
      const text = copy.replace(counter, "");
      expect(text.replace(/\d[\d,.]*\*/g, "")).not.toMatch(/\d/);
      if (/\d/.test(text)) expect(text).toContain("* Illustrative figures only");
      expect(xml).not.toContain("<p:pic>");
    }
  });
}

test("December 24 · each new category entry has eight dated sitemap routes", async ({ request }) => {
  expect(batch.map(d => d.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  expect(new Set(batch.map(d => d.slug)).size).toBe(batch.length);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const entries = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  const dates = new Map(entries.map(([, url, date]) => [url, date]));
  expect(dates.size).toBe(entries.length);
  expect(dates.size).toBe(expectedInventory.sitemapUrls);
  for (const locale of languages) {
    const catalog = site + prefix(locale) + "/templates";
    for (const { slug, categorySlug } of batch) {
      const date = dates.get(catalog + "/" + slug);
      expect(date).toMatch(/^2026-12-24T/);
      expect(dates.get(catalog + "/" + categorySlug)).toBe(dates.get(catalog));
      expect(dates.get(catalog)! >= date!).toBe(true);
    }
  }
});

test("Chinese mobile navigation carries the garden lesson into the generator", async ({ page }) => {
  const slug = "same-area-different-perimeters-lesson";
  const id = "template-" + slug;
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-education").click();
  await expect(page).toHaveURL("/zh-CN/templates/education");
  await page.getByTestId(id + "-cover-link").click();
  await expect(page).toHaveURL("/zh-CN/templates/" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费同面积不同周长数学课 PowerPoint 模板");
  await expect(page.getByTestId(id + "-download")).toHaveAttribute("href", "/templates/files/" + slug + ".pptx");
  await page.getByTestId(id + "-customize").click();
  await expect(page).toHaveURL("/zh-CN?template=" + slug + "#generator");
  await expect(page.locator(".selected-template")).toContainText("同面积不同周长数学课");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});

test("Spanish template controls fit immediately after resizing to a phone", async ({ page }) => {
  await page.goto("/es/templates/dance-studio-rental-business-plan");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 390, 420, 421, 600]) {
    await page.setViewportSize({ width: 1280, height: 850 });
    await page.evaluate(() => document.documentElement.clientWidth);
    await page.setViewportSize({ width, height: 850 });
    const bounds = await page.locator(".site-header").evaluate(header => {
      const controls = [".brand", "select", ".auth-trigger"].map(selector => {
        const el = header.querySelector(selector)!;
        const rect = el.getBoundingClientRect();
        return { left: rect.left, right: rect.right, width: rect.width };
      });
      return { controls, documentWidth: document.documentElement.scrollWidth };
    });
    expect(bounds.documentWidth, "Document at " + width).toBeLessThanOrEqual(width);
    for (const [i, box] of bounds.controls.entries()) {
      expect(box.width).toBeGreaterThan(0);
      expect(box.left).toBeGreaterThanOrEqual(i ? bounds.controls[i - 1].right : 0);
      expect(box.right).toBeLessThanOrEqual(width);
    }
  }
});
