import { KeywordData } from './types';

export const analyzeKeywords = async (seedKeywords: string[]): Promise<KeywordData[]> => {
  // In a real implementation, this would connect to a keyword research API
  // For demonstration, returning mock data
  return seedKeywords.map(term => ({
    term,
    searchVolume: Math.floor(Math.random() * 10000),
    competition: Math.random(),
    difficulty: Math.floor(Math.random() * 100),
    intent: ['informational', 'navigational', 'commercial', 'transactional'][
      Math.floor(Math.random() * 4)
    ] as KeywordData['intent']
  }));
};

export const prioritizeKeywords = (keywords: KeywordData[]): KeywordData[] => {
  return keywords.sort((a, b) => {
    const aScore = (a.searchVolume * (1 - a.competition)) / a.difficulty;
    const bScore = (b.searchVolume * (1 - b.competition)) / b.difficulty;
    return bScore - aScore;
  });
};