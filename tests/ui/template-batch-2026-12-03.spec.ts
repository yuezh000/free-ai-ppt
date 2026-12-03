import { expect, test } from "@playwright/test";
import decks from "../../lib/template-seeds-2026-12-03.json";

for (const { slug, categorySlug, name, description } of decks) {
  test(`December 3 catalog, detail and download for ${slug}`, async ({ page, request }) => {
    await page.goto(`/templates/${categorySlug}`);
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

test("Chinese rhythm lesson keeps the locale through template selection", async ({ page }) => {
  const slug = "steady-beat-and-rest-music-lesson";
  await page.goto("/zh-CN/templates/education");
  await page.getByTestId(`template-${slug}-detail-link`).click();
  await expect(page).toHaveURL(`/zh-CN/templates/${slug}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("免费稳定节拍与休止音乐课 PowerPoint 模板");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await page.getByTestId(`template-${slug}-customize`).click();
  await expect(page).toHaveURL(`/zh-CN?template=${slug}#generator`);
  await expect(page.locator(".selected-template")).toContainText("稳定节拍与休止音乐课");
});
