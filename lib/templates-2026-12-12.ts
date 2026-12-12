import seeds from "@/lib/template-seeds-2026-12-12.json";
import type { PptTemplate } from "@/lib/templates";

export const templates20261212: PptTemplate[] = seeds.map(({ slides, ...deck }) => ({
  ...deck,
  lastModified: "2026-12-12",
  fonts: "Liberation Sans and Liberation Serif",
  included: slides.map(({ eyebrow }) => eyebrow),
  slides: slides.map(({ eyebrow, title, body }) => ({ eyebrow, title, body })),
}));
