import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import batch from "../../lib/template-seeds-2026-12-15.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const site = "https://freeaippt.space";
const prefixes = ["", "/zh-CN", "/zh-TW", "/ja", "/ko", "/fr", "/es", "/ru"];

for (const { slug, name, categorySlug, description, slides } of batch) {
  test(`December 15 · discover, inspect and download ${slug}`, async ({ page }) => {
    const id = `template-${slug}`;
    const route = `/templates/${slug}`;
    const file = `/templates/files/${slug}.pptx`;
    const gallery = `/templates/previews/${slug}/`;
    await page.goto(`/templates/${categorySlug}`);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(page.getByTestId(`${id}-detail-link`)).toHaveText(name);
    await expect(page.getByTestId(`${id}-cover-link`).locator("img")).toHaveAttribute("src", gallery + "01.jpg");
    await page.getByTestId(`${id}-cover-link`).click();
    await expect(page).toHaveURL(route);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + route);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator(".included-section b")).toHaveCount(8);
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    expect(slides).toHaveLength(8);
    for (const [index, slide] of slides.entries()) {
      await expect(page.locator(".included-section > div > span").nth(index))
        .toHaveText(String(index + 1).padStart(2, "0") + slide.eyebrow);
    }
    await page.getByTestId(`${id}-slide-3`).click();
    await expect(page.locator(".preview-modal img")).toHaveAttribute("src", gallery + "03.jpg");
    await page.getByTestId("template-preview-next").click();
    await expect(page.locator(".preview-modal img")).toHaveAttribute("src", gallery + "04.jpg");
    await page.getByTestId("template-preview-close").click();
    for (const section of ["", "-footer"]) {
      await expect(page.getByTestId(`${id}-customize${section}`)).toHaveAttribute("href", `/?template=${slug}#generator`);
      await expect(page.getByTestId(`${id}-download${section}`)).toHaveAttribute("href", file);
    }
    const pending = page.waitForEvent("download");
    await page.getByTestId(`${id}-download-footer`).click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe(`${slug}.pptx`);
    const source = await readFile("public" + file);
    expect(source.equals(await readFile(await download.path()))).toBe(true);
  });
}

test("Chinese directory keeps the locale when selecting a piano tuning plan", async ({ page }) => {
  const slug = "piano-tuning-business-plan";
  await page.goto("/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await page.getByTestId("template-category-business-plan").click();
  await expect(page).toHaveURL("/zh-CN/templates/business-plan");
  await page.getByTestId(`template-${slug}-detail-link`).click();
  await expect(page).toHaveURL(`/zh-CN/templates/${slug}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("免费钢琴调律服务商业计划 PowerPoint 模板");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await page.getByTestId(`template-${slug}-customize`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
  await expect(page.locator(".selected-template")).toContainText("钢琴调律服务商业计划");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});

test("English and Chinese business collections show the same seven categories", async ({ page }) => {
  const business = ["business-plan", "pitch-deck", "company-profile", "marketing", "project-proposal", "sales-report", "product-roadmap"];
  const total = business.reduce((sum, slug) => sum + expectedCategoryCounts[slug], 0);
  const english = new Set<string>();
  for (const prefix of ["", "/zh-CN"]) {
    await page.goto(`${prefix}/templates/business`);
    await expect(page.locator(".template-card")).toHaveCount(total);
    const links = await page.locator('.template-card a[data-testid$="-detail-link"]')
      .evaluateAll(nodes => nodes.map(node => (node as HTMLAnchorElement).pathname));
    const ids = new Set(links.map(href => href.split("/").pop()));
    expect(ids.size).toBe(total);
    for (const deck of batch) expect(ids.has(deck.slug)).toBe(business.includes(deck.categorySlug));
    for (const href of links) {
      expect(href).toMatch(new RegExp(`^${prefix}/templates/[^/]+$`));
      if (!prefix) english.add(href);
    }
    if (prefix) expect(new Set(links.map(href => href.slice(prefix.length)))).toEqual(english);
  }
});

test("December 15 covers every category in each sitemap locale", async ({ request }) => {
  expect(batch.map(d => d.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const urls = new Set(entries);
  expect(entries).toHaveLength(expectedInventory.sitemapUrls);
  expect(urls.size).toBe(entries.length);
  for (const prefix of prefixes) {
    for (const deck of batch) {
      for (const part of [deck.categorySlug, deck.slug]) {
        expect(urls.has(`${site}${prefix}/templates/${part}`)).toBe(true);
      }
    }
  }
});
