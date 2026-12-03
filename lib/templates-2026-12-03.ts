import seeds from "@/lib/template-seeds-2026-12-03.json";
import type { PptTemplate } from "@/lib/templates";

export const templates20261203: PptTemplate[] = seeds.map(({ slides, ...deck }) => ({
  ...deck,
  fonts: "Liberation Sans",
  included: slides.map((slide) => slide.eyebrow),
  slides: slides.map(({ eyebrow, title, body }) => ({ eyebrow, title, body })),
}));
