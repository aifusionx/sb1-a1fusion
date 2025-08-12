import { OnPageOptimization } from './types';

export const generateMetaTags = (
  title: string,
  description: string,
  keywords: string[]
): string => {
  return `
<title>${title}</title>
<meta name="description" content="${description}" />
<meta name="keywords" content="${keywords.join(', ')}" />
  `.trim();
};

export const optimizeImages = async (images: Array<{ src: string; alt: string }>) => {
  // In a real implementation, this would optimize images and update alt text
  return images.map(img => ({
    ...img,
    optimizedSrc: img.src, // In reality, would be an optimized version
    optimizedAlt: img.alt.toLowerCase().replace(/[^\w\s]/g, '')
  }));
};

export const validateOnPageSEO = (page: OnPageOptimization): string[] => {
  const issues: string[] = [];

  if (page.title.length > 60) {
    issues.push('Title tag exceeds 60 characters');
  }

  if (page.metaDescription.length > 160) {
    issues.push('Meta description exceeds 160 characters');
  }

  if (!page.headers.some(h => h.startsWith('h1'))) {
    issues.push('Missing H1 tag');
  }

  return issues;
};