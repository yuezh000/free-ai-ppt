import seeds from "@/lib/template-seeds-2026-12-02.json";
import type { PptTemplate } from "@/lib/templates";

export const templates20261202: PptTemplate[] = seeds.map(({
  slug, name, shortName, category, categorySlug, description, longDescription,
  accent, dark, soft, tags, bestFor, included, cover, story,
}) => ({
  slug, name, shortName, category, categorySlug, description, longDescription,
  accent, dark, soft, tags, bestFor, included,
  fonts: "Liberation Sans",
  slides: [
    { eyebrow: cover[0], title: cover[1], body: cover[2] },
    ...story.map(({ eyebrow, title, body, stat }) => ({ eyebrow, title, body, stat })),
  ],
}));
