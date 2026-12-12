import { expect, test } from "@playwright/test";
import { expectedInventory } from "./template-category-counts";
import decks from "../../lib/template-seeds-2026-11-30.json";

const origin = "https://freeaippt.space";

for (const { slug, name, categorySlug, description } of decks) {
  test(`November 30 deck ${slug} has an indexed detail and editable download`, async ({ page, request }) => {
    await page.goto(`/templates/${categorySlug}`);
    const detailLink = page.getByTestId(`template-${slug}-detail-link`);
    await expect(detailLink).toHaveText(name);
    await detailLink.click();
    await expect(page).toHaveURL(`/templates/${slug}`);
    await expect(page.getByRole("heading", { level: 1, name, exact: true })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}/templates/${slug}`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await expect(page.getByTestId(`template-${slug}-customize`)).toHaveAttribute("href", `/?template=${slug}#generator`);
    const download = `/templates/files/${slug}.pptx`;
    await expect(page.getByTestId(`template-${slug}-download`)).toHaveAttribute("href", download);
    const response = await request.get(download);
    expect(response.ok()).toBeTruthy();
    expect((await response.body()).subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  });
}

test("November 30 batch is listed in the sitemap in all locales", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBeTruthy();
  const entries = [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((entry) => entry[1]);
  expect(entries).toHaveLength(expectedInventory.sitemapUrls);
  expect(new Set(entries).size).toBe(expectedInventory.sitemapUrls);
  for (const prefix of ["", "/zh-CN", "/zh-TW", "/ja", "/ko", "/fr", "/es", "/ru"]) {
    for (const { slug, categorySlug } of decks) {
      expect(entries).toContain(`${origin}${prefix}/templates/${slug}`);
      expect(entries).toContain(`${origin}${prefix}/templates/${categorySlug}`);
    }
  }
});

test("November 30 Chinese detail and AI customization preserve the selected language", async ({ page }) => {
  const slug = "simple-circuits-investigation-lesson";
  await page.goto("/zh-CN/templates/education");
  const detailLink = page.getByTestId(`template-${slug}-detail-link`);
  await expect(detailLink).toHaveText("免费简单电路探究课 PowerPoint 模板");
  await detailLink.click();
  await expect(page).toHaveURL(`/zh-CN/templates/${slug}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}/zh-CN/templates/${slug}`);
  await expect(page.getByTestId(`template-${slug}-download`)).toHaveAttribute("href", `/templates/files/${slug}.pptx`);
  await page.getByTestId(`template-${slug}-customize`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
  await expect(page.locator(".selected-template")).toContainText("简单电路探究课");
});
