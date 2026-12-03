import type { FeatureKey, Question } from '../../types';

// 玩家实测后明确判为低质量、或前置条件过强的问题不再进入自适应题库。
export const excludedQuestionIds = new Set([
  'geography-hillside-home',
  'geography-river-commute',
  'geography-island-daily',
  'geography-island-size',
  'local-geo-slope-errand',
  'local-geo-wet-season-home',
  'high-geo-valley-basin',
  'high-geo-water-daily',
  'urban-form-density-daily',
  'urban-form-organic-street-life',
  'urban-form-transit-living',
  'urban-form-cycling-infrastructure',
  'urban-form-redevelopment-choice',
  'urban-form-transport-hub-form',
  'local-urban-home-old-new',
  'local-urban-market-day',
]);

// 这些题只有在前面已经识别出相关环境/生活条件后才允许出现，避免问“岛上生活”却根本不在海边。
export const questionRequirements: Record<string, FeatureKey[]> = {
  'geography-sea-air': ['coastal'],
  'geography-mountain-trail': ['mountain', 'hillTown'],
  'geography-mountain-view': ['mountain', 'hillTown'],
  'geography-river-commute': ['water', 'riverDelta'],
  'geography-lake-weekend': ['lake', 'water'],
  'geography-delta-bridges': ['riverDelta', 'water'],
  'geography-waterfront-daily': ['water', 'waterfrontLife', 'coastal', 'lake'],
  'geography-oasis-water': ['desert'],
  'local-geo-water-edge': ['water', 'waterfrontLife', 'lake'],
  'high-geo-island-advanced': ['coastal', 'island', 'waterfrontLife'],
  'local-geo-evening-wind': ['coastal', 'water', 'lake', 'mountain'],
  'local-geo-window-landform': ['mountain', 'water', 'lake', 'coastal'],
  'local-geo-stream-use': ['water'],
  'high-geo-edge-terrain': ['mountain', 'water', 'coastal'],
  'high-geo-water-daily': ['water', 'waterfrontLife', 'lake'],
  'local-climate-summer-downpour': ['water', 'urbanIntensity', 'planningCulture'],
  'local-urban-evening-public-space': ['publicSpace', 'water', 'natureAccess'],
  'local-arch-sacred-place': ['religiousHeritage', 'heritage'],
  'local-economy-morning-rhythm': ['marketCulture', 'manufacturingEconomy', 'breakfastCulture'],
  'local-networks-freight-link': ['transportHub', 'portEconomy', 'manufacturingEconomy'],
  'local-history-origin-route': ['heritage', 'oldTownFabric', 'museumScene'],
};

export function applyQuestionQuality(questions: Question[]): Question[] {
  return questions
    .filter((question) => !excludedQuestionIds.has(question.id))
    .map((question) => questionRequirements[question.id] ? { ...question, requires: questionRequirements[question.id] } : question);
}
