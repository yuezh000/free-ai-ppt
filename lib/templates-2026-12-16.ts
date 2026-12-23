import seeds from "@/lib/template-seeds-2026-12-16.json";
import type { PptTemplate } from "@/lib/templates";

export const templates20261216: PptTemplate[] = seeds.map(({ slides, ...deck }) => ({
  ...deck,
  lastModified: "2026-12-16",
  included: slides.map(({ eyebrow }) => eyebrow),
  slides: slides.map(({ eyebrow, title, body }) => ({ eyebrow, title, body })),
}));
