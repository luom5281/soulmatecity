export const FEATURE_KEYS = [
  'warmth',
  'seasonality',
  'sunshine',
  'humidity',
  'coastal',
  'mountain',
  'water',
  'green',
  'urbanIntensity',
  'slowPace',
  'walkability',
  'transit',
  'nightlife',
  'heritage',
  'creativity',
  'food',
  'openness',
  'diversity',
  'affordability',
  'safety',
  'opportunity',
  'natureAccess',
  'quietness',
  'familyFriendly',
] as const;

export type FeatureKey = (typeof FEATURE_KEYS)[number];
export type CityScope = 'global' | 'cn-province' | 'cn-prefecture' | 'cn-county';
export type QuestionCategory = 'climate' | 'geography' | 'pace' | 'culture' | 'social' | 'life';
export type ProfileLevel = 'curated' | 'derived';

export type CityFeatures = Record<FeatureKey, number>;

export interface City {
  id: string;
  name: string;
  nameEn?: string;
  country: string;
  countryCode: string;
  admin?: string;
  scope: CityScope;
  latitude: number;
  longitude: number;
  population?: number;
  area?: number;
  elevation?: number;
  imageUrl?: string;
  imageSourceUrl?: string;
  website?: string;
  wikidataId?: string;
  profileLevel: ProfileLevel;
  summary: string;
  highlights: string[];
  features: CityFeatures;
  sources: string[];
}

export interface Signal {
  feature: FeatureKey;
  target: number;
  weight: number;
}

export interface Answer {
  id: string;
  label: string;
  description?: string;
  signals: Signal[];
}

export interface Question {
  id: string;
  type: 'choice';
  category: QuestionCategory;
  prompt: string;
  options: Answer[];
}

export interface RankedCity {
  city: City;
  probability: number;
  rank: number;
}

export interface AnswerRecord {
  questionId: string;
  answerId: string;
  informative: boolean;
  posterior: Float64Array;
}

export interface MatchState {
  posterior: Float64Array;
  confidence: number;
  answeredIds: string[];
  evidenceCount: number;
  history: AnswerRecord[];
}

export const FEATURE_LABELS: Record<FeatureKey, string> = {
  warmth: '温暖',
  seasonality: '四季',
  sunshine: '日照',
  humidity: '湿润',
  coastal: '海岸',
  mountain: '山地',
  water: '水系',
  green: '绿意',
  urbanIntensity: '城市能量',
  slowPace: '慢节奏',
  walkability: '步行',
  transit: '公共交通',
  nightlife: '夜生活',
  heritage: '历史肌理',
  creativity: '当代创意',
  food: '饮食文化',
  openness: '开放感',
  diversity: '多元',
  affordability: '成本友好',
  safety: '安全秩序',
  opportunity: '事业机会',
  natureAccess: '自然可达',
  quietness: '安静',
  familyFriendly: '家庭友好',
};

