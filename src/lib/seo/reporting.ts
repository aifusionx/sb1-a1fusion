import { SEOMetrics, KeywordData, BacklinkProfile } from './types';

export interface SEOReport {
  date: string;
  metrics: SEOMetrics;
  keywordPerformance: Array<KeywordData & { ranking: number }>;
  backlinks: BacklinkProfile[];
  technicalIssues: string[];
}

export const generateMonthlyReport = async (
  metrics: SEOMetrics,
  keywords: KeywordData[],
  backlinks: BacklinkProfile[],
  technicalIssues: string[]
): Promise<SEOReport> => {
  return {
    date: new Date().toISOString(),
    metrics,
    keywordPerformance: keywords.map(keyword => ({
      ...keyword,
      ranking: metrics.rankings[keyword.term] || 0
    })),
    backlinks,
    technicalIssues
  };
};

export const formatReport = (report: SEOReport): string => {
  return `
Monthly SEO Report - ${new Date(report.date).toLocaleDateString()}
================================================

Performance Metrics
-----------------
Organic Traffic: ${report.metrics.organicTraffic.toLocaleString()}
Bounce Rate: ${report.metrics.bounceRate}%
Avg. Time on Site: ${Math.floor(report.metrics.timeOnSite / 60)}m ${
    report.metrics.timeOnSite % 60
  }s
Conversion Rate: ${report.metrics.conversionRate}%

Keyword Performance
-----------------
${report.keywordPerformance
  .map(
    kw =>
      `${kw.term}: Rank ${kw.ranking} (Volume: ${kw.searchVolume}, Difficulty: ${kw.difficulty})`
  )
  .join('\n')}

Backlink Profile
--------------
Total Active Backlinks: ${report.backlinks.filter(b => b.status === 'active').length}
Average Domain Authority: ${
    Math.round(
      report.backlinks.reduce((sum, b) => sum + b.authority, 0) / report.backlinks.length
    )
  }

Technical Issues
--------------
${report.technicalIssues.length ? report.technicalIssues.join('\n') : 'No major technical issues found.'}
  `.trim();
};