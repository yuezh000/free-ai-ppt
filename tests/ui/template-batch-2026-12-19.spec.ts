import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import JSZip from "jszip";
import batch from "../../lib/template-seeds-2026-12-19.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const origin = "https://freeaippt.space";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];

for (const { slug, name, categorySlug, description, slides } of batch) {
  test("December 19 · browse, preview and download " + slug, async ({ page }) => {
    const id = "template-" + slug;
    const detail = "/templates/" + slug;
    const file = "/templates/files/" + slug + ".pptx";
    const preview = "/templates/previews/" + slug + "/";
    const customize = "/?template=" + slug + "#generator";
    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(page.getByTestId(id + "-detail-link")).toHaveText(name);
    await expect(page.getByTestId(id + "-cover-link").locator("img")).toHaveAttribute("src", preview + "01.jpg");
    await expect(page.getByTestId(id + "-use")).toHaveAttribute("href", customize);
    const link = page.getByTestId(id + "-preview-link");
    await expect(link).toHaveAttribute("href", detail);
    await Promise.all([page.waitForURL(detail), link.click()]);
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + detail);
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(languages.length + 1);
    await expect(page.locator(".included-section > div > span")).toHaveText(
      slides.map(({ eyebrow }, i) => String(i + 1).padStart(2, "0") + eyebrow)
    );

    const data = await page.locator('main script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.flatMap(node => JSON.parse(node.textContent || "[]"))
    );
    expect(data).toEqual(expect.arrayContaining([
      expect.objectContaining({
        "@type": "CreativeWork", name, url: origin + detail, isAccessibleForFree: true,
        encoding: expect.objectContaining({ contentUrl: origin + file }),
      }),
      expect.objectContaining({ "@type": "BreadcrumbList" }),
      expect.objectContaining({ "@type": "FAQPage" }),
    ]));

    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await page.getByTestId(id + "-slide-8").click();
    const modal = page.locator(".preview-modal img");
    await expect(modal).toHaveAttribute("src", preview + "08.jpg");
    await page.getByTestId("template-preview-next").click();
    await expect(modal).toHaveAttribute("src", preview + "01.jpg");
    await expect.poll(() => modal.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await page.getByTestId("template-preview-close").click();
    for (const suffix of ["", "-footer"]) {
      await expect(page.getByTestId(id + "-download" + suffix)).toHaveAttribute("href", file);
      await expect(page.getByTestId(id + "-customize" + suffix)).toHaveAttribute("href", customize);
    }

    const [download] = await Promise.all([
      page.waitForEvent("download"), page.getByTestId(id + "-download-footer").click(),
    ]);
    expect(download.suggestedFilename()).toBe(slug + ".pptx");
    const bytes = await readFile(await download.path());
    expect(bytes.equals(await readFile("public" + file))).toBe(true);
    const zip = await JSZip.loadAsync(bytes, { checkCRC32: true });
    expect(zip.file(/^ppt\/slides\/slide\d+\.xml$/)).toHaveLength(8);
    expect(zip.file(/^ppt\/(?:media|fonts|embeddings)\/.+/)).toHaveLength(0);
    for (const [i, slide] of slides.entries()) {
      const xml = await zip.file("ppt/slides/slide" + (i + 1) + ".xml")!.async("string");
      const text = [...xml.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map(m => m[1]).join(" ").replace(/\s+/g, " ");
      expect(text).toContain(slide.title);
      expect(text).toContain("0" + (i + 1) + " / 08");
      const content = text.replace(/0[1-8] \/ 08/, "");
      expect(content.replace(/\d[\d,.]*\*/g, "")).not.toMatch(/\d/);
      if (/\d/.test(content)) expect(content).toContain("* Illustrative figures only");
      expect(xml).not.toContain("<p:pic>");
    }
  });
}

test("Chinese readers can choose the polygon lesson from the mobile directory", async ({ page }) => {
  const slug = "polygon-sorting-math-lesson";
  const id = "template-" + slug;
  const root = "/zh-CN/templates/";
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-education").click();
  await expect(page).toHaveURL(root + "education");
  await page.getByTestId(id + "-cover-link").click();
  await expect(page).toHaveURL(root + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费多边形分类数学课 PowerPoint 模板");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + root + slug);
  await page.getByTestId(id + "-slide-6").click();
  await expect(page.locator(".preview-modal img")).toHaveAttribute("src", "/templates/previews/" + slug + "/06.jpg");
  await page.getByTestId("template-preview-close").click();
  await page.getByTestId(id + "-customize").click();
  await expect(page).toHaveURL("/zh-CN?template=" + slug + "#generator");
  await expect(page.locator(".selected-template")).toContainText("多边形分类数学课");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});

test("December 19 · all localized details are in the sitemap exactly once", async ({ request }) => {
  expect(batch.map(d => d.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const items = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  const dates = new Map(items.map(([, url, date]) => [url, date]));
  expect(dates.size).toBe(items.length);
  expect(dates.size).toBe(expectedInventory.sitemapUrls);
  for (const lang of languages) {
    const root = origin + (lang === "en" ? "" : "/" + lang) + "/templates/";
    for (const { slug, categorySlug } of batch) {
      expect(dates.has(root + categorySlug)).toBe(true);
      expect(dates.get(root + slug)).toMatch(/^2026-12-19T/);
    }
  }
});

test("Long Russian film titles and download actions fit small screens", async ({ page }) => {
  const slug = "short-film-submissions-marketing-plan";
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ru/templates/" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await expect(page.locator(".template-detail .breadcrumbs a").last()).toHaveText("Маркетинговый план");
  await expect(page.locator("h1")).toContainText("короткометражных");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    const wide = await page.locator(".site-header .auth-trigger, .template-detail .breadcrumbs, .template-detail-head h1, .template-actions a")
      .evaluateAll(elements => elements.filter(el => {
        const rect = el.getBoundingClientRect();
        return rect.left < 0 || rect.right > innerWidth || el.scrollWidth > el.clientWidth + 1;
      }).map(el => el.textContent));
    expect(wide, "Clipped text at " + width + "px").toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});
