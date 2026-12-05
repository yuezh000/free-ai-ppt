import seeds from "@/lib/template-seeds-2026-12-05.json";
import type { PptTemplate } from "@/lib/templates";

export const templates20261205: PptTemplate[] = seeds.map(({ slides, ...deck }) => ({
  ...deck,
  fonts: "Liberation Sans",
  included: slides.map((slide) => slide.eyebrow),
  slides: slides.map(({ eyebrow, title, body }) => ({ eyebrow, title, body })),
}));
