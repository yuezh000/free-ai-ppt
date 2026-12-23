import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import JSZip from "jszip";
import batch from "../../lib/template-seeds-2026-12-21.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const origin = "https://freeaippt.space";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const catalog = (lang: string) => (lang === "en" ? "" : "/" + lang) + "/templates";

for (const { slug, categorySlug, name, description, slides } of batch) {
  test("December 21 · from category to editable download · " + slug, async ({ page }) => {
    const detail = "/templates/" + slug;
    const file = "/templates/files/" + slug + ".pptx";
    const use = "/?template=" + slug + "#generator";
    const cover = "/templates/previews/" + slug + "/01.jpg";
    const control = (suffix: string) => page.getByTestId("template-" + slug + "-" + suffix);

    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(control("cover-link").locator("img")).toHaveAttribute("src", cover);
    await expect(control("cover-link").locator("img")).toHaveAttribute("width", "1920");
    await expect(control("detail-link")).toHaveText(name);
    await expect(control("use")).toHaveAttribute("href", use);
    await control("preview-link").click();
    await expect(page).toHaveURL(detail);
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + detail);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", origin + cover);
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute("content", "1920");
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute("content", "1080");
    for (const lang of [...languages, "x-default"]) {
      await expect(page.locator('link[hreflang="' + lang + '"]')).toHaveAttribute(
        "href", origin + catalog(lang === "x-default" ? "en" : lang) + "/" + slug,
      );
    }
    const markup = await page.locator('main script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.flatMap(node => JSON.parse(node.textContent || "[]"))
    );
    expect(markup).toEqual(expect.arrayContaining([
      expect.objectContaining({
        "@type": "CreativeWork", name, url: origin + detail, isAccessibleForFree: true,
        encoding: expect.objectContaining({ contentUrl: origin + file }),
      }),
      expect.objectContaining({ "@type": "BreadcrumbList" }),
      expect.objectContaining({ "@type": "FAQPage" }),
    ]));
    await expect(page.locator(".included-section > div > span")).toHaveText(
      slides.map((s, i) => "0" + (i + 1) + s.eyebrow)
    );
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await control("slide-8").click();
    await page.getByTestId("template-preview-next").click();
    const preview = page.locator(".preview-modal img");
    await expect(preview).toHaveAttribute("src", cover);
    await expect(preview).toHaveAttribute("height", "1080");
    await expect.poll(() => preview.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBe(1920);
    await page.getByTestId("template-preview-close").click();
    for (const suffix of ["", "-footer"]) {
      await expect(control("customize" + suffix)).toHaveAttribute("href", use);
      await expect(control("download" + suffix)).toHaveAttribute("href", file);
    }

    const [download] = await Promise.all([page.waitForEvent("download"), control("download-footer").click()]);
    expect(download.suggestedFilename()).toBe(slug + ".pptx");
    const bytes = await readFile(await download.path());
    expect(bytes.equals(await readFile("public" + file))).toBe(true);
    const ppt = await JSZip.loadAsync(bytes, { checkCRC32: true });
    expect(ppt.file(/^ppt\/slides\/slide\d+\.xml$/)).toHaveLength(8);
    expect(ppt.file(/^ppt\/(media|fonts|embeddings)\//)).toHaveLength(0);
    for (const [i, s] of slides.entries()) {
      const xml = await ppt.file("ppt/slides/slide" + (i + 1) + ".xml")!.async("string");
      const text = [...xml.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map(m => m[1]).join(" ")
        .replace(/\s+/g, " ").replaceAll("&amp;", "&").replaceAll("&apos;", "'");
      expect(text).toContain(s.title);
      expect(text).toContain(s.body);
      expect(text).toContain("0" + (i + 1) + " / 08");
      const copy = text.replace(/0[1-8] \/ 08/, "");
      expect(copy.replace(/\d[\d,.]*\*/g, "")).not.toMatch(/\d/);
      if (/\d/.test(copy)) expect(copy).toContain("* Illustrative figures only");
      expect(xml).not.toContain("<p:pic>");
    }
  });
}

test("December 21 · localized dates and category coverage", async ({ request }) => {
  expect(batch.map(d => d.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  const dates = new Map(entries.map(([, url, date]) => [url, date]));
  expect(dates.size).toBe(entries.length);
  expect(entries).toHaveLength(expectedInventory.sitemapUrls);
  for (const lang of languages) {
    const root = origin + catalog(lang);
    for (const { slug, categorySlug } of batch) {
      expect(dates.get(root + "/" + slug)).toMatch(/^2026-12-21T/);
      expect(dates.get(root + "/" + categorySlug)).toBe(dates.get(root));
      expect(dates.get(root)! >= dates.get(root + "/" + slug)!).toBe(true);
    }
  }
});

test("Chinese shoppers keep their language from the roadmap card to the AI generator", async ({ page }) => {
  const slug = "gift-wrap-checkout-product-roadmap";
  const id = "template-" + slug;
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-product-roadmap").click();
  await expect(page).toHaveURL("/zh-CN/templates/product-roadmap");
  await page.getByTestId(id + "-cover-link").click();
  await expect(page).toHaveURL("/zh-CN/templates/" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费结账礼品包装功能产品路线图 PowerPoint 模板");
  await expect(page.getByTestId(id + "-download")).toHaveAttribute("href", "/templates/files/" + slug + ".pptx");
  await page.getByTestId(id + "-customize").click();
  await expect(page).toHaveURL("/zh-CN?template=" + slug + "#generator");
  await expect(page.locator(".selected-template")).toContainText("结账礼品包装功能产品路线图");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});
