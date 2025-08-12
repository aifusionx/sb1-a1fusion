export interface SEOMetrics {
  bounceRate: number;
  timeOnSite: number;
  conversionRate: number;
  organicTraffic: number;
  rankings: { [keyword: string]: number };
}

export interface KeywordData {
  term: string;
  searchVolume: number;
  competition: number;
  difficulty: number;
  intent: 'informational' | 'navigational' | 'commercial' | 'transactional';
}

export interface OnPageOptimization {
  title: string;
  metaDescription: string;
  headers: string[];
  url: string;
  images: Array<{
    src: string;
    alt: string;
  }>;
  internalLinks: Array<{
    text: string;
    url: string;
  }>;
}

export interface TechnicalSEO {
  siteSpeed: {
    desktop: number;
    mobile: number;
  };
  mobileResponsive: boolean;
  sitemapStatus: boolean;
  robotsTxtStatus: boolean;
}

export interface BacklinkProfile {
  url: string;
  authority: number;
  relevance: number;
  type: 'guest-post' | 'resource-link' | 'broken-link';
  status: 'pending' | 'active';
}