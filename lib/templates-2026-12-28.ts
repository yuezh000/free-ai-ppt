import seeds from "@/lib/template-seeds-2026-12-28.json";
import type { PptTemplate } from "@/lib/templates";

export const templates20261228: PptTemplate[] = seeds.map(({ slides, ...deck }) => ({
  ...deck,
  previewSize: { width: 1920, height: 1080 },
  lastModified: "2026-12-28",
  included: slides.map(({ eyebrow }) => eyebrow),
  slides: slides.map(({ eyebrow, title, body }) => ({ eyebrow, title, body })),
}));
