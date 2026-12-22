import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import JSZip from "jszip";
import decks from "../../lib/template-seeds-2026-12-22.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const origin = "https://freeaippt.space";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const directory = (lang: string) => (lang === "en" ? "" : "/" + lang) + "/templates";

for (const { slug, categorySlug, name, description, slides } of decks) {
  test("December 22 · browse, inspect and download " + slug, async ({ page }) => {
    const detail = "/templates/" + slug;
    const file = "/templates/files/" + slug + ".pptx";
    const gallery = "/templates/previews/" + slug + "/";
    const use = "/?template=" + slug + "#generator";
    const control = (id: string) => page.getByTestId("template-" + slug + "-" + id);

    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(control("detail-link")).toHaveText(name);
    await expect(control("preview-link")).toHaveAttribute("href", detail);
    await expect(control("cover-link").locator("img")).toHaveAttribute("src", gallery + "01.jpg");
    await expect(control("use")).toHaveAttribute("href", use);
    await control("cover-link").click();
    await expect(page).toHaveURL(detail);
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + detail);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", origin + gallery + "01.jpg");
    for (const lang of [...languages, "x-default"]) {
      await expect(page.locator('link[hreflang="' + lang + '"]')).toHaveAttribute(
        "href", origin + directory(lang === "x-default" ? "en" : lang) + "/" + slug,
      );
    }

    const schema = await page.locator('main script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.flatMap(node => JSON.parse(node.textContent || "[]"))
    );
    expect(schema).toEqual(expect.arrayContaining([
      expect.objectContaining({
        "@type": "CreativeWork", name, description, isAccessibleForFree: true, url: origin + detail,
        encoding: expect.objectContaining({ contentUrl: origin + file }),
      }),
      expect.objectContaining({ "@type": "BreadcrumbList" }),
      expect.objectContaining({ "@type": "FAQPage" }),
    ]));
    await expect(page.locator(".included-section > div > span")).toHaveText(
      slides.map(({ eyebrow }, i) => "0" + (i + 1) + eyebrow)
    );
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await control("slide-1").click();
    await page.getByTestId("template-preview-previous").click();
    const preview = page.locator(".preview-modal img");
    await expect(preview).toHaveAttribute("src", gallery + "08.jpg");
    await expect.poll(() => preview.evaluate(el => {
      const image = el as HTMLImageElement;
      return [image.naturalWidth, image.naturalHeight];
    })).toEqual([1920, 1080]);
    await page.getByTestId("template-preview-next").click();
    await expect(preview).toHaveAttribute("src", gallery + "01.jpg");
    await page.getByTestId("template-preview-close").click();
    for (const suffix of ["", "-footer"]) {
      await expect(control("download" + suffix)).toHaveAttribute("href", file);
      await expect(control("customize" + suffix)).toHaveAttribute("href", use);
    }

    const [download] = await Promise.all([page.waitForEvent("download"), control("download").click()]);
    expect(download.suggestedFilename()).toBe(slug + ".pptx");
    const data = await readFile(await download.path());
    expect(data.equals(await readFile("public" + file))).toBe(true);
    const pptx = await JSZip.loadAsync(data, { checkCRC32: true });
    expect(pptx.file(/^ppt\/slides\/slide\d+\.xml$/)).toHaveLength(8);
    expect(pptx.file(/^ppt\/(media|fonts|embeddings)\//)).toHaveLength(0);
    for (const [i, slide] of slides.entries()) {
      const xml = await pptx.file("ppt/slides/slide" + (i + 1) + ".xml")!.async("string");
      const copy = [...xml.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map(match => match[1]).join(" ")
        .replace(/\s+/g, " ").replaceAll("&amp;", "&").replaceAll("&apos;", "'");
      expect(copy).toContain(slide.title);
      expect(copy).toContain(slide.body);
      const pageNo = "0" + (i + 1) + " / 08";
      expect(copy).toContain(pageNo);
      const sample = copy.replace(pageNo, "");
      expect(sample.replace(/\d[\d,.]*\*/g, "")).not.toMatch(/\d/);
      if (/\d/.test(sample)) expect(sample).toContain("* Illustrative figures only");
      expect(xml).not.toContain("<p:pic>");
    }
  });
}

test("December 22 · unique catalog entries across eight languages in the sitemap", async ({ request }) => {
  expect(decks.map(deck => deck.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  expect(entries).toHaveLength(expectedInventory.sitemapUrls);
  const dates = new Map(entries.map(([, url, date]) => [url, date]));
  expect(dates.size).toBe(entries.length);
  for (const lang of languages) {
    const base = origin + directory(lang);
    for (const { slug, categorySlug } of decks) {
      const date = dates.get(base + "/" + slug);
      expect(date).toMatch(/^2026-12-22T/);
      expect(dates.get(base + "/" + categorySlug)).toBe(dates.get(base));
      expect(dates.get(base)! >= date!).toBe(true);
    }
  }
});

test("Chinese science lesson keeps the local route through AI selection", async ({ page }) => {
  const slug = "magnetic-poles-prediction-lesson";
  const id = "template-" + slug;
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-education").click();
  await expect(page).toHaveURL("/zh-CN/templates/education");
  await page.getByTestId(id + "-detail-link").click();
  await expect(page).toHaveURL("/zh-CN/templates/" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费磁极相吸与相斥科学课 PowerPoint 模板");
  await expect(page.getByTestId(id + "-download")).toHaveAttribute("href", "/templates/files/" + slug + ".pptx");
  await page.getByTestId(id + "-customize-footer").click();
  await expect(page).toHaveURL("/zh-CN?template=" + slug + "#generator");
  await expect(page.locator(".selected-template")).toContainText("磁极相吸与相斥科学课");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});
