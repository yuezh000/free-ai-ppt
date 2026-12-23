import { readFile, readdir } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import JSZip from "jszip";
import batch from "../../lib/template-seeds-2026-12-23.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const site = "https://freeaippt.space";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const prefix = (lang: string) => lang === "en" || lang === "x-default" ? "" : "/" + lang;
const pages = Array.from({ length: 8 }, (_, i) => "0" + (i + 1) + ".jpg");

for (const { slug, categorySlug, name, description, slides } of batch) {
  test("December 23 · from category to editable file · " + slug, async ({ page }) => {
    const detail = "/templates/" + slug;
    const source = "/templates/files/" + slug + ".pptx";
    const previews = "/templates/previews/" + slug + "/";
    const select = "/?template=" + slug + "#generator";
    const control = (action: string) => page.getByTestId("template-" + slug + "-" + action);

    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(control("detail-link")).toHaveText(name);
    await expect(control("cover-link").locator("img")).toHaveAttribute("src", previews + pages[0]);
    await expect(control("preview-link")).toHaveAttribute("href", detail);
    await expect(control("use")).toHaveAttribute("href", select);
    await control("detail-link").click();

    await expect(page).toHaveURL(detail);
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + detail);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", site + previews + pages[0]);
    for (const lang of [...languages, "x-default"]) {
      await expect(page.locator('link[hreflang="' + lang + '"]')).toHaveAttribute("href", site + prefix(lang) + detail);
    }
    const data = await page.locator('main script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.flatMap(node => JSON.parse(node.textContent || "[]"))
    );
    expect(data).toEqual(expect.arrayContaining([
      expect.objectContaining({
        "@type": "CreativeWork", name, description, isAccessibleForFree: true,
        url: site + detail, encoding: expect.objectContaining({ contentUrl: site + source }),
      }),
      expect.objectContaining({ "@type": "BreadcrumbList" }),
      expect.objectContaining({ "@type": "FAQPage" }),
    ]));

    expect((await readdir("public" + previews)).sort()).toEqual(pages);
    await expect(page.locator(".included-section > div > span")).toHaveText(
      slides.map((slide, i) => pages[i].slice(0, 2) + slide.eyebrow)
    );
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    for (const [i, jpg] of pages.entries()) {
      await expect(control("slide-" + (i + 1)).locator("img")).toHaveAttribute("src", previews + jpg);
    }
    await control("slide-3").click();
    const large = page.locator(".preview-modal img");
    await expect(large).toHaveAttribute("src", previews + "03.jpg");
    await page.getByTestId("template-preview-next").click();
    await expect(large).toHaveAttribute("src", previews + "04.jpg");
    await expect.poll(() => large.evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight]))
      .toEqual([1920, 1080]);
    await page.getByTestId("template-preview-close").click();

    for (const suffix of ["", "-footer"]) {
      await expect(control("download" + suffix)).toHaveAttribute("href", source);
      await expect(control("customize" + suffix)).toHaveAttribute("href", select);
    }
    const [download] = await Promise.all([page.waitForEvent("download"), control("download-footer").click()]);
    expect(download.suggestedFilename()).toBe(slug + ".pptx");
    const bytes = await readFile(await download.path());
    expect(bytes.equals(await readFile("public" + source))).toBe(true);
    const zip = await JSZip.loadAsync(bytes, { checkCRC32: true });
    expect(zip.file(/^ppt\/slides\/slide\d+\.xml$/)).toHaveLength(8);
    expect(zip.file(/^ppt\/(media|fonts|charts|embeddings)\//)).toHaveLength(0);
    for (const [i, slide] of slides.entries()) {
      const xml = await zip.file("ppt/slides/slide" + (i + 1) + ".xml")!.async("string");
      const copy = [...xml.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map(m => m[1]).join(" ")
        .replace(/\s+/g, " ").replaceAll("&amp;", "&").replaceAll("&apos;", "'");
      expect(copy).toContain(slide.title);
      expect(copy).toContain(slide.body);
      const counter = "0" + (i + 1) + " / 08";
      expect(copy).toContain(counter);
      const sample = copy.replace(counter, "");
      expect(sample.replace(/\d[\d,.]*\*/g, "")).not.toMatch(/\d/);
      if (/\d/.test(sample)) expect(sample).toContain("* Illustrative figures only");
      expect(xml).not.toContain("<p:pic>");
    }
  });
}

test("December 23 · each new subject has one category and eight sitemap entries", async ({ request }) => {
  expect(batch.map(deck => deck.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  expect(new Set(batch.map(deck => deck.slug)).size).toBe(batch.length);
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const entries = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  const dates = new Map(entries.map(([, path, date]) => [path, date]));
  expect(dates.size).toBe(entries.length);
  expect(entries).toHaveLength(expectedInventory.sitemapUrls);
  for (const lang of languages) {
    const base = site + prefix(lang) + "/templates";
    for (const { slug, categorySlug } of batch) {
      const date = dates.get(base + "/" + slug);
      expect(date).toMatch(/^2026-12-23T/);
      expect(dates.get(base + "/" + categorySlug)).toBe(dates.get(base));
      expect(dates.get(base)! >= date!).toBe(true);
    }
  }
});

test("Chinese navigation keeps the rug portfolio selected on mobile", async ({ page }) => {
  const slug = "tufted-tiger-rug-design-portfolio";
  const id = "template-" + slug;
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-portfolio").click();
  await expect(page).toHaveURL("/zh-CN/templates/portfolio");
  await page.getByTestId(id + "-cover-link").click();
  await expect(page).toHaveURL("/zh-CN/templates/" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费簇绒老虎地毯设计作品集 PowerPoint 模板");
  await expect(page.getByTestId(id + "-download")).toHaveAttribute("href", "/templates/files/" + slug + ".pptx");
  await page.getByTestId(id + "-customize").click();
  await expect(page).toHaveURL("/zh-CN?template=" + slug + "#generator");
  await expect(page.locator(".selected-template")).toContainText("簇绒老虎地毯设计作品集");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});

test("Spanish template navigation fits between mobile and desktop widths", async ({ page }) => {
  await page.goto("/es/templates/oyster-mushroom-farm-business-plan");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [601, 640, 720, 721, 768, 901, 980, 1024]) {
    await page.setViewportSize({ width, height: 864 });
    const header = page.locator(".site-header");
    await expect(header.locator('a[href="/es/resources"]')).toBeVisible();
    await expect(header.locator("select")).toBeVisible();
    await expect(header.locator(".auth-trigger")).toBeVisible();
    const overflow = await header.evaluate(el => {
      const visible = [...el.querySelectorAll("a, button, select")].filter(node => node.getClientRects().length);
      return visible.filter(node => {
        const box = node.getBoundingClientRect();
        return box.x < 0 || box.right > innerWidth || box.bottom > el.getBoundingClientRect().bottom;
      }).map(node => node.textContent);
    });
    expect(overflow, "Header controls at " + width + "px").toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});
