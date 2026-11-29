import { expect, test } from "@playwright/test";

import decks from "../../lib/template-seeds-2026-11-29.json";
import { expectedCategoryCounts } from "./template-category-counts";

const origin = "https://freeaippt.space";

for (const { slug, name, categorySlug, description } of decks) {
  test(slug + " appears in its category and links to its editable deck", async ({ page, request }) => {
    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await page.getByRole("heading", { level: 3, name, exact: true }).getByRole("link").click();

    const detail = "/templates/" + slug;
    const download = "/templates/files/" + slug + ".pptx";
    await expect(page).toHaveURL(detail);
    await expect(page.getByRole("heading", { level: 1, name, exact: true })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + detail);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await expect(page.getByTestId("template-" + slug + "-download")).toHaveAttribute("href", download);
    await expect(page.getByTestId("template-" + slug + "-customize")).toHaveAttribute("href", "/?template=" + slug + "#generator");

    const response = await request.get(download);
    expect(response.status()).toBe(200);
    expect((await response.body()).subarray(0, 2).toString()).toBe("PK");

    const schema = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
    for (const type of ["CreativeWork", "BreadcrumbList", "FAQPage"]) {
      expect(schema).toContain(type);
    }
  });
}

test("the number line lesson preserves Chinese navigation and language alternates", async ({ page }) => {
  const slug = "equivalent-fractions-number-line-lesson";
  const title = "免费等值分数数轴课 PowerPoint 模板";
  await page.goto("/zh-CN/templates/education");
  await page.getByRole("heading", { level: 3, name: title, exact: true }).getByRole("link").click();
  await expect(page).toHaveURL("/zh-CN/templates/" + slug);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.getByRole("heading", { level: 1, name: title, exact: true })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + "/zh-CN/templates/" + slug);

  for (const locale of ["en", "zh-CN", "zh-TW", "ja", "ko", "fr", "es", "ru"]) {
    const prefix = locale === "en" ? "" : "/" + locale;
    await expect(page.locator('link[rel="alternate"][hreflang="' + locale + '"]'))
      .toHaveAttribute("href", origin + prefix + "/templates/" + slug);
  }

  await page.getByTestId("template-" + slug + "-customize").click();
  await expect(page).toHaveURL("/zh-CN?template=" + slug + "#generator");
});
