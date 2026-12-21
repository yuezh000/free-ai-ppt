import type { PptTemplate } from "@/lib/templates";

export function templatePreviewSize(template?: PptTemplate) {
  return template?.previewSize ?? { width: 1600, height: 900 };
}
