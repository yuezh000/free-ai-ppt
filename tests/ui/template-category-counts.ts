export const expectedCategoryCounts: Record<string, number> = {
  "artificial-intelligence": 24,
  "business-plan": 26,
  "company-profile": 24,
  education: 29,
  marketing: 25,
  "pitch-deck": 25,
  "sales-report": 23,
  medical: 24,
  portfolio: 25,
  "product-roadmap": 24,
  "project-proposal": 27,
  "thesis-defense": 25,
};

// Fixed expectations stay independent of the catalog and the sitemap under test.
export const expectedInventory = {
  templates: 301,
  primaryResources: 318,
  indexedResources: 2537,
  templateDetailUrls: 2408,
  sitemapUrls: 2553,
};
