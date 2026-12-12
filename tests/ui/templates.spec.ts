import { expect, test } from "@playwright/test";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

test("template directory exposes twelve focused presentation categories", async ({ page }) => {
  await page.goto("/templates");

  const categories = page.locator(".template-category-card");
  await expect(categories).toHaveCount(12);
  await expect(page.getByTestId("template-category-business-plan")).toContainText(expectedCategoryCounts["business-plan"] + " free templates");
  await expect(page.getByTestId("template-category-artificial-intelligence")).toBeVisible();
  await expect(page.locator(".template-card")).toHaveCount(expectedInventory.templates);
  await expect(page.getByRole("heading", { level: 3, name: "Free Subscription Unit Economics Business Plan PowerPoint Template", exact: true })).toBeVisible();

  await page.getByTestId("template-category-marketing").click();
  await expect(page).toHaveURL(/\/templates\/marketing\/?$/);
  await expect(page.getByRole("heading", { level: 1, name: "Free Marketing Plan PowerPoint templates", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "Free Marketing Plan PowerPoint Template", exact: true })).toBeVisible();
  await page.getByRole("heading", { level: 3, name: "Free Bakery Marketing Plan PowerPoint Template", exact: true }).getByRole("link").click();
  await expect(page).toHaveURL(/\/templates\/artisan-bakery-marketing-plan\/?$/);
  await expect(page.getByTestId("template-artisan-bakery-marketing-plan-download")).toHaveAttribute("href", "/templates/files/artisan-bakery-marketing-plan.pptx");
});

test("new original template exposes its detail page and editable PPTX download", async ({ page }) => {
  await page.goto("/templates/opportunity-horizon-product-roadmap");
  await expect(page.getByRole("heading", { level: 1, name: "Free Opportunity Horizon Product Roadmap PowerPoint Template", exact: true })).toBeVisible();
  await expect(page.getByTestId("template-opportunity-horizon-product-roadmap-download")).toHaveAttribute("href", "/templates/files/opportunity-horizon-product-roadmap.pptx");
  await expect(page.getByTestId("template-opportunity-horizon-product-roadmap-customize")).toHaveAttribute("href", /template=opportunity-horizon-product-roadmap/);
});

test("localized template category links preserve the selected locale", async ({ page }) => {
  await page.goto("/zh-CN/templates");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator(".template-category-card")).toHaveCount(12);

  await page.getByTestId("template-category-product-roadmap").click();
  await expect(page).toHaveURL(/\/zh-CN\/templates\/product-roadmap\/?$/);
  await expect(page.getByRole("heading", { name: "产品路线图", exact: true })).toBeVisible();
  await expect(page.getByText("免费产品路线图 PowerPoint 模板", { exact: true })).toBeVisible();
  await expect(page.getByText("免费季度产品路线图 PowerPoint 模板", { exact: true })).toBeVisible();
  await expect(page.getByText("免费发布列车产品路线图 PowerPoint 模板", { exact: true })).toBeVisible();
  await expect(page.getByText("免费依赖日历产品路线图 PowerPoint 模板", { exact: true })).toBeVisible();
  await expect(page.getByText("免费技术产品路线图 PowerPoint 模板", { exact: true })).toBeVisible();
  await expect(page.getByText("免费产品发布路线图 PowerPoint 模板", { exact: true })).toBeVisible();
  await expect(page.getByText("Free Opportunity Horizon Product Roadmap PowerPoint Template", { exact: true })).toBeVisible();

  await page.getByRole("heading", { level: 3, name: "免费产品发布路线图 PowerPoint 模板", exact: true }).getByRole("link").click();
  await expect(page).toHaveURL(/\/zh-CN\/templates\/product-launch-timeline-roadmap\/?$/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /免费下载/);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "zh_CN");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  await expect(page.locator('link[rel="alternate"][hreflang="zh-CN"]')).toHaveAttribute("href", "https://freeaippt.space/zh-CN/templates/product-launch-timeline-roadmap");
  await expect(page.getByText("由 FreeAIPPT 设计并审核", { exact: true })).toBeVisible();
  await expect(page.getByTestId("template-product-launch-timeline-roadmap-provenance")).toContainText("原创设计，制作过程透明");
  await expect(page.getByRole("heading", { name: "常见问题", exact: true })).toBeVisible();
  await expect(page.getByTestId("template-product-launch-timeline-roadmap-download")).toHaveAttribute("href", "/templates/files/product-launch-timeline-roadmap.pptx");

  await page.goto("/zh-CN/templates/opportunity-horizon-product-roadmap");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://freeaippt.space/zh-CN/templates/opportunity-horizon-product-roadmap");
  await expect(page.getByTestId("template-opportunity-horizon-product-roadmap-download")).toHaveAttribute("href", "/templates/files/opportunity-horizon-product-roadmap.pptx");
});
