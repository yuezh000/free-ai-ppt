export const expectedCategoryCounts: Record<string, number> = {
  "artificial-intelligence": 25,
  "business-plan": 27,
  "company-profile": 25,
  education: 30,
  marketing: 26,
  "pitch-deck": 26,
  "sales-report": 24,
  medical: 25,
  portfolio: 26,
  "product-roadmap": 25,
  "project-proposal": 28,
  "thesis-defense": 26,
};

// Fixed expectations stay independent of the catalog and the sitemap under test.
export const expectedInventory = {
  templates: 313,
  primaryResources: 330,
  indexedResources: 2633,
  templateDetailUrls: 2504,
  sitemapUrls: 2649,
};
