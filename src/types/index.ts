// 风险等级
export type RiskLevel = 'high' | 'medium' | 'low' | 'safe';

// 添加剂信息
export interface Additive {
  id: string;
  name: string;
  names: string[]; // 可能的别名
  eNumber?: string; // E编码
  insNumber?: string; // INS编码
  category: string; // 功能类别
  riskLevel: RiskLevel;
  description: string;
  healthEffects: string[];
  usageLimits: string;
  sources: string[];
}

// 营养成分
export interface NutritionInfo {
  calories?: number;
  protein?: number;
  fat?: number;
  saturatedFat?: number;
  transFat?: number;
  carbohydrates?: number;
  sugar?: number;
  sodium?: number;
  fiber?: number;
}

// 配料成分
export interface Ingredient {
  name: string;
  isAdditive: boolean;
  additiveInfo?: Additive;
  amount?: string;
}

// 评分维度
export interface ScoreBreakdown {
  additiveScore: number;
  nutritionScore: number;
  processingScore: number;
  otherScore: number;
  totalScore: number;
}

// 风险因素
export interface RiskFactor {
  type: 'additive' | 'sugar' | 'sodium' | 'fat' | 'processing' | 'other';
  name: string;
  description: string;
  riskLevel: RiskLevel;
  value?: string | number;
}

// 正面因素
export interface PositiveFactor {
  type: 'additive' | 'nutrition' | 'processing' | 'certification' | 'other';
  name: string;
  description: string;
  value?: string | number;
}

// 分析结果
export interface AnalysisResult {
  id: string;
  productName: string;
  brand?: string;
  imageUri?: string;
  score: ScoreBreakdown;
  riskFactors: RiskFactor[];
  positiveFactors: PositiveFactor[];
  ingredients: Ingredient[];
  nutritionInfo?: NutritionInfo;
  additives: Additive[];
  scanDate: Date;
}

// 扫描历史记录
export interface ScanHistoryItem {
  id: string;
  result: AnalysisResult;
  isFavorite: boolean;
}

// 用户设置
export interface UserSettings {
  hasAcceptedTerms: boolean;
  apiKey?: string;
  useCloudAnalysis: boolean;
}
