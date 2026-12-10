import seeds from "@/lib/template-seeds-2026-12-10.json";
import type { PptTemplate } from "@/lib/templates";

export const templates20261210: PptTemplate[] = seeds.map(({ slides, ...deck }) => ({
  ...deck,
  fonts: "Liberation Sans and Liberation Serif",
  included: slides.map(({ eyebrow }) => eyebrow),
  slides: slides.map(({ eyebrow, title, body }) => ({ eyebrow, title, body })),
}));
