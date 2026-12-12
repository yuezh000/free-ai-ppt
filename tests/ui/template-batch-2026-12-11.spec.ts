import { expect, test } from "@playwright/test";
import deck from "../../lib/template-seeds-2026-12-11.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const { slug, categorySlug, name, description } = deck[0];
const locales = ["", "/zh-CN", "/zh-TW", "/ja", "/ko", "/fr", "/es", "/ru"];

test("December 11 weather lesson card, detail, gallery and PPTX", async ({ page, request }) => {
  await page.goto(`/templates/${categorySlug}`);
  await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
  await page.getByTestId(`template-${slug}-detail-link`).click();
  await expect(page).toHaveURL(`/templates/${slug}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
  await expect(page.locator('link[rel="canonical"]'))
    .toHaveAttribute("href", `https://freeaippt.space/templates/${slug}`);
  await expect(page.locator(".template-gallery button")).toHaveCount(8);
  const schema = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
  for (const type of ["CreativeWork", "BreadcrumbList", "FAQPage"]) expect(schema).toContain(type);
  await expect(page.getByTestId(`template-${slug}-download`))
    .toHaveAttribute("href", `/templates/files/${slug}.pptx`);
  await expect(page.getByTestId(`template-${slug}-customize`))
    .toHaveAttribute("href", `/?template=${slug}#generator`);
  const file = await request.get(`/templates/files/${slug}.pptx`);
  expect(file.status()).toBe(200);
  expect((await file.body()).subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
});

test("Chinese weather lesson retains locale and selected template", async ({ page }) => {
  await page.goto("/zh-CN/templates/education");
  await page.getByTestId(`template-${slug}-detail-link`).click();
  await expect(page).toHaveURL(`/zh-CN/templates/${slug}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.getByRole("heading", { level: 1 }))
    .toHaveText("免费天气图证据分析课 PowerPoint 模板");
  await page.getByTestId(`template-${slug}-customize`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
});

test("December 11 weather resource appears in every sitemap locale", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  expect(entries.length).toBe(expectedInventory.sitemapUrls);
  expect(new Set(entries).size).toBe(expectedInventory.sitemapUrls);
  for (const prefix of locales) {
    expect(entries).toContain(`https://freeaippt.space${prefix}/templates/${slug}`);
    expect(entries).toContain(`https://freeaippt.space${prefix}/templates/${categorySlug}`);
  }
});
