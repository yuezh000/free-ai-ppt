export const expectedCategoryCounts: Record<string, number> = {
  "artificial-intelligence": 26,
  "business-plan": 28,
  "company-profile": 26,
  education: 31,
  marketing: 27,
  "pitch-deck": 27,
  "sales-report": 25,
  medical: 26,
  portfolio: 27,
  "product-roadmap": 26,
  "project-proposal": 29,
  "thesis-defense": 27,
};

// Fixed expectations stay independent of the catalog and the sitemap under test.
export const expectedInventory = {
  templates: 325,
  primaryResources: 342,
  indexedResources: 2729,
  templateDetailUrls: 2600,
  sitemapUrls: 2745,
};
