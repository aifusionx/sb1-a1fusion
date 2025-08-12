interface MetaTag {
  name?: string;
  property?: string;
  content: string;
}

export const generateMetaTags = (
  title: string,
  description: string,
  additionalTags: MetaTag[] = []
): string => {
  const baseTags = [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'twitter:title', content: title },
    { property: 'twitter:description', content: description },
  ];

  const allTags = [...baseTags, ...additionalTags];

  return `
    <title>${title}</title>
    ${allTags
      .map(tag => {
        const attribute = tag.name ? `name="${tag.name}"` : `property="${tag.property}"`;
        return `<meta ${attribute} content="${tag.content}" />`;
      })
      .join('\n    ')}
  `.trim();
};

export const getDefaultMetaTags = (): { title: string; description: string } => {
  return {
    title: "AI Fusion | Modern Web Design & SEO Services That Drive Growth",
    description: "Transform your online presence with AI-powered web design and SEO services. Get a free mockup in 24hrs and start driving more traffic. Expert solutions, affordable prices.",
  };
};