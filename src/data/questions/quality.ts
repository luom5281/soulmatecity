import type { CityScope, FeatureKey, Question } from '../../types';

// 玩家实测后明确判为低质量、或前置条件过强的问题不再进入自适应题库。
const userRejectedQuestionIds = [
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
  'climate-storm-frequency',
  'climate-outdoor-contact-routine',
];

// 城市内部的单店、单栋建筑、局部设施或同义细节不能稳定区分城市，统一退出正式题库。
const lowInformationQuestionIds = [
  'architecture-traditional-use',
  'architecture-traditional-facade',
  'architecture-arcade-weather',
  'architecture-arcade-form',
  'architecture-arcade-shade',
  'architecture-industrial-reuse',
  'architecture-industrial-structure',
  'architecture-old-neighborhood-renewal',
  'architecture-historic-street-control',
  'architecture-modern-home-windows',
  'architecture-material-touch',
  'architecture-facade-texture',
  'architecture-street-signage',
  'architecture-building-age-mix',
  'architecture-adaptive-reuse-type',
  'architecture-old-building-comfort',
  'architecture-public-building-material',
  'architecture-renewal-tradeoff',
  'architecture-covered-walkway',
  'urban-form-old-new-living',
  'urban-form-modern-district-form',
  'local-urban-central-crossroads',
  'local-governance-old-district-order',
  'local-governance-service-layout',
  'local-life-school-route',
  ...Array.from({ length: 30 }, (_, index) => `cul-${String(index + 1).padStart(3, '0')}`),
  ...Array.from({ length: 32 }, (_, index) => `hst-${String(index + 1).padStart(3, '0')}`),
  ...Array.from({ length: 30 }, (_, index) => `sym-${String(index + 1).padStart(3, '0')}`),
];

export const excludedQuestionIds = new Set([...userRejectedQuestionIds, ...lowInformationQuestionIds]);

// 这些题只有在前面已经识别出相关环境、产业或生活条件后才允许出现。
export const questionRequirements: Record<string, FeatureKey[]> = {
  'geography-coast-walk': ['coastal'],
  'geography-sea-air': ['coastal'],
  'geography-mountain-trail': ['mountain', 'hillTown'],
  'geography-mountain-view': ['mountain', 'hillTown'],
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
  'local-arch-industrial-memory': ['industrialHeritage', 'manufacturingEconomy', 'resourceEconomy', 'portEconomy'],
  'local-arch-water-building': ['water', 'waterfrontLife', 'lake', 'coastal'],
  'local-history-waterfront-layers': ['water', 'waterfrontLife', 'riverDelta'],
  'local-history-sacred-route': ['religiousHeritage', 'heritage'],
  'local-history-defense-trace': ['heritage', 'oldTownFabric'],
  'local-economy-morning-rhythm': ['marketCulture', 'manufacturingEconomy', 'breakfastCulture'],
  'local-economy-resource-landscape': ['resourceEconomy'],
  'local-economy-docks-work': ['portEconomy', 'water', 'coastal'],
  'local-economy-university-edge': ['universityCity'],
  'local-economy-tourist-season': ['tourismEconomy'],
  'local-economy-industrial-edge': ['manufacturingEconomy', 'industrialHeritage'],
  'local-daily-family-sunday': ['water', 'lake', 'waterfrontLife', 'natureAccess'],
  'local-society-religious-neighbor': ['religiousHeritage', 'festivalCulture'],
  'local-society-migrant-dorm': ['manufacturingEconomy', 'resourceEconomy', 'portEconomy', 'internationalLinks'],
  'local-governance-flood-control': ['water', 'planningCulture'],
  'curated-governance-water-adaptation': ['water', 'coastal', 'riverDelta', 'lake'],
  'local-networks-freight-link': ['transportHub', 'portEconomy', 'manufacturingEconomy'],
  'local-history-origin-route': ['heritage', 'oldTownFabric', 'museumScene'],
};

// 县级专项题只在县级单位模式出现，避免全球或地级市玩家抽到“县城文化馆”等错位问题。
const countyOnlyScopes: CityScope[] = ['cn-county'];

export function applyQuestionQuality(questions: Question[]): Question[] {
  return questions
    .filter((question) => !excludedQuestionIds.has(question.id))
    .map((question) => {
      const requires = questionRequirements[question.id];
      const scopes = question.id.startsWith('local-') ? countyOnlyScopes : undefined;
      return {
        ...question,
        ...(requires ? { requires } : {}),
        ...(scopes ? { scopes } : {}),
      };
    });
}
