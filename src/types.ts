// 城市画像维度：前 24 项是基础偏好，后 45 项补足城市基因、空间肌理、产业与社会生活。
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
  'island',
  'desert',
  'plateau',
  'lake',
  'riverDelta',
  'waterfrontLife',
  'hillTown',
  'compactUrban',
  'gridStreet',
  'organicStreet',
  'oldTownFabric',
  'modernDistrict',
  'publicSpace',
  'traditionalArchitecture',
  'arcadeArchitecture',
  'industrialHeritage',
  'adaptiveReuse',
  'religiousHeritage',
  'museumScene',
  'performingArts',
  'indieCulture',
  'festivalCulture',
  'portEconomy',
  'manufacturingEconomy',
  'resourceEconomy',
  'techEconomy',
  'financialEconomy',
  'tourismEconomy',
  'agricultureEconomy',
  'universityCity',
  'cafeCulture',
  'teaCulture',
  'breakfastCulture',
  'nightMarketCulture',
  'cyclingCulture',
  'marketCulture',
  'communityLife',
  'regionalHub',
  'transportHub',
  'internationalLinks',
  'sportsCulture',
  'strongIdentity',
  'planningCulture',
  'greenGovernance',
  'preservationPolicy',
] as const;

export type FeatureKey = (typeof FEATURE_KEYS)[number];
export type CityScope = 'global' | 'cn-province' | 'cn-prefecture' | 'cn-county';
export type QuestionCategory =
  | 'climate'
  | 'geography'
  | 'urbanForm'
  | 'architecture'
  | 'history'
  | 'culture'
  | 'economy'
  | 'dailyLife'
  | 'society'
  | 'governance'
  | 'symbols'
  | 'networks'
  | 'lifeStage';
export type FeatureGroup =
  | 'climate'
  | 'geography'
  | 'urbanForm'
  | 'architecture'
  | 'historyCulture'
  | 'economy'
  | 'dailyLife'
  | 'society'
  | 'governance'
  | 'symbols'
  | 'networks';
export type ProfileLevel = 'curated' | 'derived';

export const FEATURE_GROUPS: Record<FeatureGroup, FeatureKey[]> = {
  climate: ['warmth', 'seasonality', 'sunshine', 'humidity'],
  geography: ['coastal', 'mountain', 'water', 'green', 'island', 'desert', 'plateau', 'lake', 'riverDelta', 'natureAccess', 'waterfrontLife', 'hillTown'],
  urbanForm: ['urbanIntensity', 'walkability', 'compactUrban', 'gridStreet', 'organicStreet', 'oldTownFabric', 'modernDistrict', 'publicSpace', 'transit', 'cyclingCulture'],
  architecture: ['traditionalArchitecture', 'arcadeArchitecture', 'industrialHeritage', 'adaptiveReuse'],
  historyCulture: ['heritage', 'creativity', 'religiousHeritage', 'museumScene', 'performingArts', 'indieCulture', 'festivalCulture', 'sportsCulture'],
  economy: ['opportunity', 'affordability', 'portEconomy', 'manufacturingEconomy', 'resourceEconomy', 'techEconomy', 'financialEconomy', 'tourismEconomy', 'agricultureEconomy', 'universityCity', 'marketCulture'],
  dailyLife: ['slowPace', 'nightlife', 'food', 'cafeCulture', 'teaCulture', 'breakfastCulture', 'nightMarketCulture', 'quietness', 'familyFriendly'],
  society: ['openness', 'diversity', 'safety', 'communityLife'],
  governance: ['planningCulture', 'greenGovernance', 'preservationPolicy'],
  symbols: ['strongIdentity'],
  networks: ['regionalHub', 'transportHub', 'internationalLinks'],
};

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
  identityTags?: string[];
  narrative?: string;
  localProfile?: Partial<Record<FeatureKey, number>> & { uniqueness?: number };
  census?: {
    population2020?: number;
    population2010?: number;
    growthRate?: number;
    householdSize?: number;
    childShare?: number;
    workingAgeShare?: number;
    olderShare?: number;
    maleFemaleRatio?: number;
    urbanShare?: number;
  };
  climate?: {
    meanTemp: number;
    tempSeasonality: number;
    maxMonthTemp: number;
    minMonthTemp: number;
    annualPrecip: number;
    wettestMonthPrecip: number;
    driestMonthPrecip: number;
    precipSeasonality: number;
    solarRadiation: number;
    vaporPressure: number;
    windSpeed: number;
    elevation: number;
    period: string;
    source: string;
  };
  boundary?: {
    shapeId: string;
    shapeName: string;
    matchMode: 'contained' | 'nearest';
    distanceKm: number;
    bounds: number[];
  };
  geography?: {
    coastDistanceDegrees: number;
    lakeDistanceDegrees: number;
    riverDistanceDegrees: number;
    coastScore: number;
    lakeScore: number;
    riverScore: number;
    waterScore: number;
    isCoastal: boolean;
    isRiverCity: boolean;
    isLakeCity: boolean;
  };
  derivedProfile?: string;
  osmEvidence?: {
    counts?: Record<string, number>;
    lengthsKm?: Record<string, number>;
    populationDensity?: number;
    objectCount: number;
  };
  dataQuality?: {
    boundary: boolean;
    climate: boolean;
    census: boolean;
    officialProfile: boolean;
    osmObjects: number;
    score: number;
  };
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
  facet: string;
  prompt: string;
  options: Answer[];
  requires?: FeatureKey[];
  scopes?: CityScope[];
  requiresAnswers?: string[];
  anchor?: boolean;
  contextOnly?: boolean;
}

export interface RankedCity {
  city: City;
  probability: number;
  rank: number;
}

export interface AnswerRecord {
  questionId: string;
  answerIds: string[];
  informative: boolean;
  features: FeatureKey[];
  preferenceBefore: PreferenceState;
  confidenceBefore: number;
  posterior: Float64Array;
}

export interface FeatureStat {
  mean: number;
  std: number;
  weight: number;
}

export interface PreferenceState {
  sum: Partial<Record<FeatureKey, number>>;
  weight: Partial<Record<FeatureKey, number>>;
}

export interface MatchState {
  posterior: Float64Array;
  preference: PreferenceState;
  featureStats: Record<FeatureKey, FeatureStat>;
  confidence: number;
  answeredIds: string[];
  evidenceCount: number;
  evidenceFeatures: FeatureKey[];
  history: AnswerRecord[];
}

export const FEATURE_LABELS: Record<FeatureKey, string> = {
  warmth: '温暖', seasonality: '四季', sunshine: '日照', humidity: '湿润',
  coastal: '海岸', mountain: '山地', water: '水系', green: '绿意',
  urbanIntensity: '城市能量', slowPace: '慢节奏', walkability: '步行', transit: '公共交通',
  nightlife: '夜生活', heritage: '历史肌理', creativity: '当代创意', food: '饮食文化',
  openness: '开放感', diversity: '多元', affordability: '成本友好', safety: '安全秩序',
  opportunity: '事业机会', natureAccess: '自然可达', quietness: '安静', familyFriendly: '家庭友好',
  island: '岛屿感', desert: '干旱景观', plateau: '高原感', lake: '湖泊生活',
  riverDelta: '河口三角洲', waterfrontLife: '滨水日常', hillTown: '山城地形',
  compactUrban: '紧凑街区', gridStreet: '棋盘路网', organicStreet: '有机路网',
  oldTownFabric: '旧城肌理', modernDistrict: '现代新区', publicSpace: '公共空间',
  traditionalArchitecture: '传统建筑', arcadeArchitecture: '骑楼建筑',
  industrialHeritage: '工业遗产', adaptiveReuse: '旧建筑再生',
  religiousHeritage: '宗教遗产', museumScene: '博物馆场景', performingArts: '表演艺术',
  indieCulture: '独立文化', festivalCulture: '节庆文化', portEconomy: '港口经济',
  manufacturingEconomy: '制造业', resourceEconomy: '资源型经济', techEconomy: '科技产业',
  financialEconomy: '金融业', tourismEconomy: '旅游经济', agricultureEconomy: '农业底色',
  universityCity: '大学城', cafeCulture: '咖啡文化', teaCulture: '茶文化',
  breakfastCulture: '早餐文化', nightMarketCulture: '夜市文化', cyclingCulture: '骑行文化',
  marketCulture: '市集文化', communityLife: '社区生活', regionalHub: '区域枢纽',
  transportHub: '交通枢纽', internationalLinks: '国际连接', sportsCulture: '体育文化',
  strongIdentity: '城市辨识度', planningCulture: '规划传统', greenGovernance: '绿色治理',
  preservationPolicy: '历史保护',
};
