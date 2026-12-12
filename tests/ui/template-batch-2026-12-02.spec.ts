import { expect, test } from "@playwright/test";
import { expectedInventory } from "./template-category-counts";
import decks from "../../lib/template-seeds-2026-12-02.json";

const origin = "https://freeaippt.space";
const locales = ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"];
const prefix = (locale: string) => locale === "en" ? "" : `/${locale}`;

for (const { slug, name, categorySlug, description } of decks) {
  test(`December 2 template ${slug} has a category card, indexed detail and PPTX`, async ({ page, request }) => {
    await page.goto(`/templates/${categorySlug}`);
    const card = page.getByTestId(`template-${slug}-detail-link`);
    await expect(card).toHaveText(name);
    await card.click();

    const detail = `/templates/${slug}`;
    await expect(page).toHaveURL(detail);
    await expect(page.getByRole("heading", { name, level: 1, exact: true })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + detail);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await expect(page.getByTestId(`template-${slug}-customize`)).toHaveAttribute("href", `/?template=${slug}#generator`);

    const download = `/templates/files/${slug}.pptx`;
    await expect(page.getByTestId(`template-${slug}-download`)).toHaveAttribute("href", download);
    const response = await request.get(download);
    expect(response.status()).toBe(200);
    expect((await response.body()).subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  });
}

test("December 2 templates are listed in the sitemap in all eight languages", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const urls = new Set([...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((entry) => entry[1]));
  expect(urls.size).toBe(expectedInventory.sitemapUrls);
  for (const locale of locales) {
    for (const { slug, categorySlug } of decks) {
      expect(urls.has(`${origin}${prefix(locale)}/templates/${slug}`)).toBeTruthy();
      expect(urls.has(`${origin}${prefix(locale)}/templates/${categorySlug}`)).toBeTruthy();
    }
  }
});

test("Chinese water thesis preserves language through detail and customization", async ({ page }) => {
  const slug = "rainfall-turbidity-thesis-defense";
  const name = "免费雨后水体浊度研究答辩 PowerPoint 模板";
  await page.goto("/zh-CN/templates/thesis-defense");
  const card = page.getByTestId(`template-${slug}-detail-link`);
  await expect(card).toHaveText(name);
  await card.click();
  await expect(page).toHaveURL(`/zh-CN/templates/${slug}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.getByRole("heading", { name, level: 1, exact: true })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}/zh-CN/templates/${slug}`);
  await expect(page.getByTestId(`template-${slug}-download`)).toHaveAttribute("href", `/templates/files/${slug}.pptx`);
  await page.getByTestId(`template-${slug}-customize`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
  await expect(page.locator(".selected-template")).toContainText("雨后水体浊度研究答辩");
});
