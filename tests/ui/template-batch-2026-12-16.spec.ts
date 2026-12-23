import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import batch from "../../lib/template-seeds-2026-12-16.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const site = "https://freeaippt.space";
const languages = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const prefix = (language: string) => language === "en" ? "" : "/" + language;

for (const { slug, categorySlug, name, description, slides } of batch) {
  test(`December 16 · open, preview and download ${slug}`, async ({ page }) => {
    const id = "template-" + slug;
    const route = "/templates/" + slug;
    const file = `/templates/files/${slug}.pptx`;
    const previews = `/templates/previews/${slug}/`;
    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(page.getByTestId(id + "-detail-link")).toHaveText(name);
    await expect(page.getByTestId(id + "-cover-link").locator("img")).toHaveAttribute("src", previews + "01.jpg");
    await expect(page.getByTestId(id + "-use")).toHaveAttribute("href", `/?template=${slug}#generator`);
    await page.getByTestId(id + "-preview-link").click();
    await expect(page).toHaveURL(route);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + route);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    for (const language of languages) {
      await expect(page.locator(`link[hreflang="${language}"]`))
        .toHaveAttribute("href", site + prefix(language) + route);
    }
    await expect(page.locator(".included-section > div > span")).toHaveText(
      slides.map((s, i) => String(i + 1).padStart(2, "0") + s.eyebrow)
    );
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await page.getByTestId(id + "-slide-8").click();
    const image = page.locator(".preview-modal img");
    await expect(image).toHaveAttribute("src", previews + "08.jpg");
    await page.getByTestId("template-preview-next").click();
    await expect(image).toHaveAttribute("src", previews + "01.jpg");
    await page.getByTestId("template-preview-previous").click();
    await expect(image).toHaveAttribute("src", previews + "08.jpg");
    await page.getByTestId("template-preview-close").click();
    for (const placement of ["", "-footer"]) {
      await expect(page.getByTestId(id + "-customize" + placement)).toHaveAttribute("href", `/?template=${slug}#generator`);
      await expect(page.getByTestId(id + "-download" + placement)).toHaveAttribute("href", file);
    }
    const pending = page.waitForEvent("download");
    await page.getByTestId(id + "-download").click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe(slug + ".pptx");
    const expected = await readFile("public" + file);
    expect(expected.equals(await readFile(await download.path()))).toBe(true);
  });
}

test("Chinese chess club proposal keeps its locale through the mobile gallery and AI selection", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const slug = "lunchtime-chess-club-project-proposal";
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-project-proposal").click();
  await expect(page).toHaveURL("/zh-CN/templates/project-proposal");
  await page.getByTestId(`template-${slug}-detail-link`).click();
  await expect(page).toHaveURL("/zh-CN/templates/" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费校园午间国际象棋社提案 PowerPoint 模板");
  await page.getByTestId(`template-${slug}-slide-3`).click();
  await expect(page.locator(".preview-modal img")).toHaveAttribute("src", `/templates/previews/${slug}/03.jpg`);
  await page.getByTestId("template-preview-close").click();
  await page.getByTestId(`template-${slug}-customize-footer`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
  await expect(page.locator(".selected-template")).toContainText("校园午间国际象棋社提案");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});

test("December 16 sitemap lists every new category and dated detail in all eight languages", async ({ request }) => {
  expect(batch.map(d => d.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  const dates = new Map(entries.map(([, url, date]) => [url, date]));
  expect(entries).toHaveLength(expectedInventory.sitemapUrls);
  expect(dates.size).toBe(entries.length);
  for (const lang of languages) {
    const root = site + prefix(lang) + "/templates/";
    for (const deck of batch) {
      expect(dates.has(root + deck.categorySlug)).toBe(true);
      expect(dates.get(root + deck.slug)).toMatch(/^2026-12-16T/);
    }
  }
});
