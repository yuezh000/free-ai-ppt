import { readFile, readdir } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import JSZip from "jszip";
import batch from "../../lib/template-seeds-2026-12-28.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const site = "https://freeaippt.space";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const pages = ["01", "02", "03", "04", "05", "06", "07", "08"];
const prefix = (locale: string) => locale === "en" ? "" : "/" + locale;

for (const deck of batch) {
  const { slug, categorySlug, name, description, slides } = deck;
  const path = "/templates/" + slug;
  const file = "/templates/files/" + slug + ".pptx";
  const images = "/templates/previews/" + slug + "/";
  const customize = "/?template=" + slug + "#generator";

  test("December 28 · preview and download " + slug, async ({ page }) => {
    const control = (action: string) => page.getByTestId("template-" + slug + "-" + action);
    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(control("detail-link")).toHaveText(name);
    await expect(control("cover-link").locator("img")).toHaveAttribute("src", images + "01.jpg");
    await expect(control("use")).toHaveAttribute("href", customize);
    await control("preview-link").click();
    await expect(page).toHaveURL(path);
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + path);
    for (const language of languages) {
      await expect(page.locator('link[hreflang="' + language + '"]')).toHaveAttribute("href", site + prefix(language) + path);
    }
    const schema = await page.locator('main script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.flatMap(node => JSON.parse(node.textContent || "[]"))
    );
    expect(schema).toEqual(expect.arrayContaining([
      expect.objectContaining({ "@type": "CreativeWork", url: site + path, name, description,
        isAccessibleForFree: true, encoding: expect.objectContaining({ contentUrl: site + file }) }),
      expect.objectContaining({ "@type": "BreadcrumbList" }),
      expect.objectContaining({ "@type": "FAQPage" }),
    ]));
    await expect(page.locator(".included-section > div > span")).toHaveText(slides.map((s, i) => pages[i] + s.eyebrow));
    await expect(page.locator(".template-gallery button")).toHaveCount(pages.length);
    for (const [i, number] of pages.entries()) {
      await expect(control("slide-" + (i + 1)).locator("img")).toHaveAttribute("src", images + number + ".jpg");
    }
    await control("slide-8").click();
    const preview = page.locator(".preview-modal img");
    await expect(preview).toHaveAttribute("src", images + "08.jpg");
    await page.getByTestId("template-preview-next").click();
    await expect(preview).toHaveAttribute("src", images + "01.jpg");
    await expect.poll(() => preview.evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight]))
      .toEqual([1920, 1080]);
    await page.getByTestId("template-preview-close").click();
    for (const location of ["", "-footer"]) {
      await expect(control("download" + location)).toHaveAttribute("href", file);
      await expect(control("customize" + location)).toHaveAttribute("href", customize);
    }
    const downloading = page.waitForEvent("download");
    await control("download-footer").click();
    const download = await downloading;
    expect(download.suggestedFilename()).toBe(slug + ".pptx");
    const bytes = await readFile(await download.path());
    expect(bytes.equals(await readFile("public" + file))).toBe(true);
    expect((await readdir("public" + images)).sort()).toEqual(pages.map(number => number + ".jpg"));

    const archive = await JSZip.loadAsync(bytes, { checkCRC32: true });
    expect(archive.file(/^ppt\/slides\/slide\d+\.xml$/)).toHaveLength(8);
    expect(archive.file(/^ppt\/(media|embeddings|charts|fonts)\//)).toHaveLength(0);
    for (const [i, slide] of slides.entries()) {
      const xml = await archive.file("ppt/slides/slide" + (i + 1) + ".xml")!.async("string");
      const copy = Array.from(xml.matchAll(/<a:t>([^<]+)<\/a:t>/g), match => match[1]).join(" ")
        .replace(/\s+/g, " ").replaceAll("&amp;", "&").replaceAll("&apos;", "'");
      const counter = pages[i] + " / 08";
      const items = (slide.items ?? []).flatMap(([label, value]) => [label.toUpperCase(), value]);
      for (const field of [counter, slide.eyebrow.toUpperCase(), slide.title, slide.body, ...items]) {
        expect(copy).toContain(field);
      }
      const withoutCounter = copy.replace(counter, "");
      expect(withoutCounter.replace(/\d[\d,.]*\*/g, "")).not.toMatch(/\d/);
      if (/\d/.test(withoutCounter)) expect(copy).toContain("* Illustrative figures only");
    }
  });
}

test("December 28 · one deck per category with eight canonical sitemap entries", async ({ request }) => {
  expect(batch.map(deck => deck.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  for (const field of ["name", "slug", "description"] as const) {
    expect(new Set(batch.map(deck => deck[field])).size).toBe(batch.length);
  }
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const entries = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  const dates = new Map(entries.map(([, url, date]) => [url, date]));
  expect(dates.size).toBe(entries.length);
  expect(dates.size).toBe(expectedInventory.sitemapUrls);
  for (const language of languages) {
    const catalog = site + prefix(language) + "/templates";
    for (const { slug, categorySlug } of batch) {
      expect(dates.get(catalog + "/" + slug)).toMatch(/^2026-12-28T/);
      expect(dates.get(catalog + "/" + categorySlug)).toBe(dates.get(catalog));
      expect(dates.get(catalog)! >= dates.get(catalog + "/" + slug)!).toBe(true);
    }
  }
});

test("Chinese mobile catalog keeps the framing studio selected through customization", async ({ page }) => {
  const slug = "picture-framing-company-profile";
  const id = "template-" + slug;
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-company-profile").click();
  await expect(page).toHaveURL("/zh-CN/templates/company-profile");
  await page.getByTestId(id + "-cover-link").click();
  await expect(page).toHaveURL("/zh-CN/templates/" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费定制装裱工作室介绍 PowerPoint 模板");
  await expect(page.getByTestId(id + "-download")).toHaveAttribute("href", "/templates/files/" + slug + ".pptx");
  await page.getByTestId(id + "-customize").click();
  await expect(page).toHaveURL("/zh-CN?template=" + slug + "#generator");
  await expect(page.locator(".selected-template")).toContainText("定制装裱工作室介绍");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});

test("French gallery keeps the slide and all three controls visible on small screens", async ({ page }) => {
  const slug = "film-lab-business-plan";
  await page.goto("/fr/templates/" + slug);
  await page.getByTestId("template-" + slug + "-slide-3").click();
  await page.evaluate(() => document.fonts.ready);
  const modal = page.locator(".preview-modal");
  await expect(modal).toBeVisible();
  for (const [width, height] of [[320, 640], [375, 812], [812, 375], [640, 320]]) {
    await page.setViewportSize({ width, height });
    const bounds = await modal.locator("img, button, .preview-controls span").evaluateAll(nodes =>
      nodes.map(node => {
        const { left, top, right, bottom, width, height } = node.getBoundingClientRect();
        return { left, top, right, bottom, width, height };
      })
    );
    expect(bounds).toHaveLength(5);
    for (const box of bounds) {
      expect(Math.min(box.width, box.height)).toBeGreaterThan(0);
      expect(Math.min(box.left, box.top)).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(width);
      expect(box.bottom).toBeLessThanOrEqual(height);
    }
  }
  await page.getByTestId("template-preview-next").click();
  await expect(modal.locator("img")).toHaveAttribute("src", "/templates/previews/" + slug + "/04.jpg");
  await page.getByTestId("template-preview-previous").click();
  await expect(modal.locator("img")).toHaveAttribute("src", "/templates/previews/" + slug + "/03.jpg");
  await page.getByTestId("template-preview-close").click();
  await expect(modal).toHaveCount(0);
});
