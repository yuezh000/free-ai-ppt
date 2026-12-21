import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import JSZip from "jszip";
import decks from "../../lib/template-seeds-2026-12-20.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const origin = "https://freeaippt.space";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const directory = (lang: string) => (lang === "en" ? "" : "/" + lang) + "/templates/";

for (const { slug, categorySlug, name, description, slides } of decks) {
  test("December 20 · preview and download " + slug, async ({ page }) => {
    const id = "template-" + slug;
    const href = "/templates/" + slug;
    const file = "/templates/files/" + slug + ".pptx";
    const images = "/templates/previews/" + slug + "/";
    const use = "/?template=" + slug + "#generator";

    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(page.getByTestId(id + "-preview-link")).toHaveAttribute("href", href);
    await expect(page.getByTestId(id + "-cover-link").locator("img")).toHaveAttribute("src", images + "01.jpg");
    await expect(page.getByTestId(id + "-use")).toHaveAttribute("href", use);
    const entry = page.getByTestId(id + "-detail-link");
    await expect(entry).toHaveText(name);
    await entry.click();
    await expect(page).toHaveURL(href);
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + href);
    for (const lang of [...languages, "x-default"]) {
      const url = origin + directory(lang === "x-default" ? "en" : lang) + slug;
      await expect(page.locator('link[hreflang="' + lang + '"]')).toHaveAttribute("href", url);
    }
    const schema = await page.locator('main script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.flatMap(item => JSON.parse(item.textContent || "[]"))
    );
    expect(schema).toEqual(expect.arrayContaining([
      expect.objectContaining({
        "@type": "CreativeWork", name, url: origin + href, isAccessibleForFree: true,
        encoding: expect.objectContaining({ contentUrl: origin + file }),
      }),
      expect.objectContaining({ "@type": "FAQPage" }),
      expect.objectContaining({ "@type": "BreadcrumbList" }),
    ]));
    await expect(page.locator(".included-section > div > span")).toHaveText(
      slides.map((slide, i) => "0" + (i + 1) + slide.eyebrow)
    );
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await page.getByTestId(id + "-slide-1").click();
    const modal = page.locator(".preview-modal img");
    await expect(modal).toHaveAttribute("src", images + "01.jpg");
    await page.getByTestId("template-preview-previous").click();
    await expect(modal).toHaveAttribute("src", images + "08.jpg");
    await expect.poll(() => modal.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await page.getByTestId("template-preview-close").click();
    for (const placement of ["", "-footer"]) {
      await expect(page.getByTestId(id + "-customize" + placement)).toHaveAttribute("href", use);
      await expect(page.getByTestId(id + "-download" + placement)).toHaveAttribute("href", file);
    }

    const [download] = await Promise.all([page.waitForEvent("download"), page.getByTestId(id + "-download").click()]);
    expect(download.suggestedFilename()).toBe(slug + ".pptx");
    const bytes = await readFile(await download.path());
    expect(bytes.equals(await readFile("public" + file))).toBe(true);
    const zip = await JSZip.loadAsync(bytes, { checkCRC32: true });
    expect(zip.file(/^ppt\/slides\/slide\d+\.xml$/)).toHaveLength(8);
    expect(zip.file(/^ppt\/(media|fonts|embeddings)\//)).toHaveLength(0);
    for (const [i, slide] of slides.entries()) {
      const xml = await zip.file("ppt/slides/slide" + (i + 1) + ".xml")!.async("string");
      const text = [...xml.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map(m => m[1]).join(" ").replace(/\s+/g, " ");
      expect(text).toContain(slide.title);
      expect(text).toContain(slide.body);
      expect(text).toContain("0" + (i + 1) + " / 08");
      const copy = text.replace(/0[1-8] \/ 08/, "");
      expect(copy.replace(/\d[\d,.]*\*/g, "")).not.toMatch(/\d/);
      if (/\d/.test(copy)) expect(copy).toContain("* Illustrative figures only");
      expect(xml).not.toContain("<p:pic>");
    }
  });
}

test("Chinese mobile readers keep their language from the directory to the mirror lesson", async ({ page }) => {
  const slug = "plane-mirror-reflection-science-lesson";
  const id = "template-" + slug;
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-education").click();
  await expect(page).toHaveURL("/zh-CN/templates/education");
  await page.getByTestId(id + "-cover-link").click();
  await expect(page).toHaveURL(directory("zh-CN") + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费平面镜反射科学课 PowerPoint 模板");
  await expect(page.getByTestId(id + "-download")).toHaveAttribute("href", "/templates/files/" + slug + ".pptx");
  await page.getByTestId(id + "-customize").click();
  await expect(page).toHaveURL("/zh-CN?template=" + slug + "#generator");
  await expect(page.locator(".selected-template")).toContainText("平面镜反射科学课");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});

test("December 20 · one deck per category with dated sitemap entries in every locale", async ({ request }) => {
  expect(decks.map(d => d.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  const dates = new Map(entries.map(([, url, date]) => [url, date]));
  expect(dates.size).toBe(entries.length);
  expect(dates.size).toBe(expectedInventory.sitemapUrls);
  for (const lang of languages) {
    for (const { slug, categorySlug } of decks) {
      const root = origin + directory(lang);
      expect(dates.get(root + slug)).toMatch(/^2026-12-20T/);
      // Shared category pages change with the catalog, while detail dates stay fixed.
      expect(dates.get(root + categorySlug)).toBe(dates.get(root.slice(0, -1)));
      expect(dates.get(root + categorySlug)! >= dates.get(root + slug)!).toBe(true);
    }
  }
});
