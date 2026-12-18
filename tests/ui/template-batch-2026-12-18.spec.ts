import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";
import JSZip from "jszip";
import batch from "../../lib/template-seeds-2026-12-18.json";
import { expectedCategoryCounts, expectedInventory } from "./template-category-counts";

const origin = "https://freeaippt.space";
const prefixes = ["", "/zh-CN", "/zh-TW", "/ja", "/ko", "/fr", "/es", "/ru"];

// Check every canonical so an old address left in the head fails the test.
async function assertCanonical(page: Page, url: string) {
  await expect.poll(() => page.locator('link[rel="canonical"]').evaluateAll(
    links => links.map(link => link.getAttribute("href"))
  )).toEqual([url]);
}

for (const { slug, name, description, categorySlug, slides } of batch) {
  test("December 18 · open, preview and download " + slug, async ({ page }) => {
    const id = "template-" + slug;
    const route = "/templates/" + slug;
    const previews = "/templates/previews/" + slug + "/";
    const file = "/templates/files/" + slug + ".pptx";
    const select = "/?template=" + slug + "#generator";
    await page.goto("/templates/" + categorySlug);
    await expect(page.locator(".template-card")).toHaveCount(expectedCategoryCounts[categorySlug]);
    await expect(page.getByTestId(id + "-detail-link")).toHaveText(name);
    await expect(page.getByTestId(id + "-use")).toHaveAttribute("href", select);
    const cover = page.getByTestId(id + "-cover-link");
    await expect(cover).toHaveAttribute("href", route);
    await expect(cover.locator("img")).toHaveAttribute("src", previews + "01.jpg");
    await Promise.all([page.waitForURL(route), cover.click()]);
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await assertCanonical(page, origin + route);
    await expect(page.locator(".included-section > div > span")).toHaveText(
      slides.map((slide, i) => String(i + 1).padStart(2, "0") + slide.eyebrow)
    );

    await expect(page.locator(".template-gallery button")).toHaveCount(8);
    await page.getByTestId(id + "-slide-1").click();
    const preview = page.locator(".preview-modal img");
    await expect(preview).toHaveAttribute("src", previews + "01.jpg");
    await page.getByTestId("template-preview-previous").click();
    await expect(preview).toHaveAttribute("src", previews + "08.jpg");
    await page.getByTestId("template-preview-next").click();
    await expect(preview).toHaveAttribute("src", previews + "01.jpg");
    await page.getByTestId("template-preview-close").click();
    for (const suffix of ["", "-footer"]) {
      await expect(page.getByTestId(id + "-download" + suffix)).toHaveAttribute("href", file);
      await expect(page.getByTestId(id + "-customize" + suffix)).toHaveAttribute("href", select);
    }

    const pending = page.waitForEvent("download");
    await page.getByTestId(id + "-download").click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe(slug + ".pptx");
    const bytes = await readFile(await download.path());
    expect(bytes.equals(await readFile("public" + file))).toBe(true);
    const pptx = await JSZip.loadAsync(bytes, { checkCRC32: true });
    expect(pptx.file(/^ppt\/slides\/slide\d+\.xml$/)).toHaveLength(8);
    expect(pptx.file(/^ppt\/(?:media|fonts|embeddings)\/.+/)).toHaveLength(0);
    for (const [i, { title }] of slides.entries()) {
      const xml = await pptx.file("ppt/slides/slide" + (i + 1) + ".xml")!.async("string");
      expect(xml).not.toContain("<p:pic>");
      expect(xml).toContain("<p:sp>");
      const text = [...xml.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map(m => m[1]).join(" ");
      expect(text.replace(/\s+/g, " ")).toContain(title);
    }
  });
}

test("Gallery waits for interactivity while the PPTX link works without scripts", async ({ page }) => {
  const { slug } = batch[0];
  let resume!: () => void;
  const scriptsReady = new Promise<void>(resolve => { resume = resolve; });
  await page.route("**/_next/static/**/*.js*", async route => {
    await scriptsReady;
    await route.continue();
  });
  const first = page.getByTestId("template-" + slug + "-slide-1");
  try {
    await page.goto("/templates/" + slug, { waitUntil: "commit" });
    await expect(first).toBeDisabled();
    await expect(page.getByTestId("template-" + slug + "-download")).toHaveAttribute(
      "href", "/templates/files/" + slug + ".pptx"
    );
  } finally {
    resume();
  }
  await expect(first).toBeEnabled();
  await first.click();
  await expect(page.locator(".preview-modal img")).toHaveAttribute("src", "/templates/previews/" + slug + "/01.jpg");
});

test("Fast directory and card clicks load only the destination metadata", async ({ page }) => {
  const { categorySlug, slug, description } = batch[0];
  const documents: string[] = [];
  page.on("response", response => {
    if (response.request().resourceType() === "document" && response.status() === 200) {
      documents.push(new URL(response.url()).pathname);
    }
  });
  await page.goto("/templates", { waitUntil: "domcontentloaded" });
  for (const [testId, path] of [
    ["template-category-" + categorySlug, "/templates/" + categorySlug],
    ["template-" + slug + "-detail-link", "/templates/" + slug],
  ]) {
    await Promise.all([page.waitForURL(path), page.getByTestId(testId).click()]);
    await assertCanonical(page, origin + path);
    // Next can stream metadata into the body in development. Count the entire document.
    await expect(page.locator("title")).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(prefixes.length + 1);
  }
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
  expect(documents).toEqual(["/templates", "/templates/" + categorySlug, "/templates/" + slug]);
});

test("Mobile readers can choose the new Chinese roadmap without changing locale", async ({ page }) => {
  const slug = "reader-dark-mode-product-roadmap";
  const id = "template-" + slug;
  const root = "/zh-CN/templates/";
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/zh-CN/templates");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await assertCanonical(page, origin + "/zh-CN/templates");
  await expect(page.locator(".template-category-card")).toHaveCount(12);
  await Promise.all([page.waitForURL(root + "product-roadmap"), page.getByTestId("template-category-product-roadmap").click()]);
  await assertCanonical(page, origin + root + "product-roadmap");
  await Promise.all([page.waitForURL(root + slug), page.getByTestId(id + "-detail-link").click()]);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator("h1")).toHaveText("免费阅读应用深色模式产品路线图 PowerPoint 模板");
  await assertCanonical(page, origin + root + slug);
  await page.getByTestId(id + "-slide-6").click();
  await expect(page.locator(".preview-modal img")).toHaveAttribute("src", "/templates/previews/" + slug + "/06.jpg");
  await page.getByTestId("template-preview-close").click();
  await assertCanonical(page, origin + root + slug);
  await page.getByTestId(id + "-customize-footer").click();
  await expect(page).toHaveURL("/zh-CN?template=" + slug + "#generator");
  await expect(page.locator(".selected-template")).toContainText("阅读应用深色模式产品路线图");
  await expect(page.locator(".home-template-grid article")).toHaveCount(3);
});

test("December 18 · unique detail URLs in all eight languages", async ({ request }) => {
  expect(batch.map(d => d.categorySlug).sort()).toEqual(Object.keys(expectedCategoryCounts).sort());
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  const dates = new Map(entries.map(([, url, date]) => [url, date]));
  expect(entries).toHaveLength(expectedInventory.sitemapUrls);
  expect(dates.size).toBe(entries.length);
  for (const prefix of prefixes) {
    const root = origin + prefix + "/templates/";
    for (const { categorySlug, slug } of batch) {
      expect(dates.has(root + categorySlug)).toBe(true);
      expect(dates.get(root + slug)).toMatch(/^2026-12-18T/);
    }
  }
});
