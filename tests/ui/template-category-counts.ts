export const expectedCategoryCounts: Record<string, number> = {
  "artificial-intelligence": 23,
  "business-plan": 25,
  "company-profile": 23,
  education: 28,
  marketing: 24,
  "pitch-deck": 24,
  "sales-report": 22,
  medical: 23,
  portfolio: 24,
  "product-roadmap": 23,
  "project-proposal": 26,
  "thesis-defense": 24,
};

// Fixed expectations stay independent of the catalog and the sitemap under test.
export const expectedInventory = {
  templates: 289,
  primaryResources: 306,
  indexedResources: 2441,
  templateDetailUrls: 2312,
  sitemapUrls: 2457,
};
