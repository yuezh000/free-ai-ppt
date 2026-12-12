import { expect, test } from "@playwright/test";
import decks from "../../lib/template-seeds-2026-12-07.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

for (const { slug, categorySlug, name, description } of decks) {
  test(`December 7 card, detail and editable download for ${slug}`, async ({ page, request }) => {
    await page.goto(`/templates/${categorySlug}`);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    const card = page.getByTestId(`template-${slug}-detail-link`);
    await expect(card).toHaveText(name);
    await card.click();
    await expect(page).toHaveURL(`/templates/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://freeaippt.space/templates/${slug}`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    const path = `/templates/files/${slug}.pptx`;
    await expect(page.getByTestId(`template-${slug}-download`)).toHaveAttribute("href", path);
    const file = await request.get(path);
    expect(file.status()).toBe(200);
    expect((await file.body()).subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
    await expect(page.getByTestId(`template-${slug}-customize`)).toHaveAttribute("href", `/?template=${slug}#generator`);
  });
}

test("Chinese solar company profile preserves locale and selected template", async ({ page }) => {
  const slug = "commercial-rooftop-solar-service-profile";
  await page.goto("/zh-CN/templates/company-profile");
  await page.getByTestId(`template-${slug}-detail-link`).click();
  await expect(page).toHaveURL(`/zh-CN/templates/${slug}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("免费商用屋顶光伏服务公司介绍 PowerPoint 模板");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://freeaippt.space/zh-CN/templates/${slug}`);
  await page.getByTestId(`template-${slug}-customize`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
});

test("December 7 resource URLs appear in the complete sitemap", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBeTruthy();
  const sitemap = await response.text();
  expect((sitemap.match(/<loc>/g) ?? [])).toHaveLength(expectedInventory.sitemapUrls);
  for (const { slug, categorySlug } of decks) {
    for (const prefix of ["", "/zh-CN", "/zh-TW", "/ja", "/ko", "/fr", "/es", "/ru"]) {
      expect(sitemap).toContain(`<loc>https://freeaippt.space${prefix}/templates/${slug}</loc>`);
      expect(sitemap).toContain(`<loc>https://freeaippt.space${prefix}/templates/${categorySlug}</loc>`);
    }
  }
});
