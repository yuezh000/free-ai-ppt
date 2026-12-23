import seeds from "@/lib/template-seeds-2026-12-18.json";
import type { PptTemplate } from "@/lib/templates";

export const templates20261218: PptTemplate[] = seeds.map(({ slides, ...deck }) => ({
  ...deck,
  lastModified: "2026-12-18",
  included: slides.map(({ eyebrow }) => eyebrow),
  slides: slides.map(({ eyebrow, title, body }) => ({ eyebrow, title, body })),
}));
