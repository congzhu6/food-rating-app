import { 
  Additive, 
  Ingredient, 
  NutritionInfo, 
  ScoreBreakdown, 
  RiskFactor, 
  PositiveFactor,
  RiskLevel 
} from '../types';
import { findAdditiveByName, highRiskAdditives } from '../data/additives';

// 评分配置
const SCORING_CONFIG = {
  // 添加剂评分权重：40分
  additive: {
    maxScore: 40,
    noAdditiveBonus: 40,
    highRiskPenalty: 10,
    mediumRiskPenalty: 5,
    lowRiskPenalty: 0,
    bannedPenalty: 40, // 有禁用添加剂直接扣完
  },
  // 营养评分权重：30分
  nutrition: {
    maxScore: 30,
    lowSugar: 10,
    lowSodium: 10,
    highFiber: 10,
    highSugarPenalty: 15,
    transFatPenalty: 20,
    highSodiumPenalty: 10,
  },
  // 加工程度评分权重：20分
  processing: {
    maxScore: 20,
    natural: 20,
    light: 10,
    medium: 5,
    heavy: 0,
    ultraProcessed: -10,
  },
  // 其他因素权重：10分
  other: {
    maxScore: 10,
    organic: 5,
    nonGMO: 5,
  }
};

// 糖含量阈值 (g/100g)
const SUGAR_THRESHOLDS = {
  low: 5,
  high: 22.5,
};

// 钠含量阈值 (mg/100g)
const SODIUM_THRESHOLDS = {
  low: 120,
  high: 600,
};

// 纤维含量阈值 (g/100g)
const FIBER_THRESHOLDS = {
  high: 6,
};

const INGREDIENT_LABEL_PATTERNS = [
  /配料表?[:：]\s*/i,
  /配料[:：]\s*/i,
  /成分表[:：]\s*/i,
  /成分[:：]\s*/i,
];

const SECTION_BREAK_PATTERNS = [
  /\n\s*(营养成分表?|营养成分|营养信息|营养参考值|贮存条件|储存条件|食用方法|生产日期|保质期|过敏原|致敏物质|产品标准号|执行标准)[:：]?/i,
  /\s+(营养成分表?|营养成分|营养信息|营养参考值)[:：]/i,
];

const NOISE_PATTERNS = [
  /^食品添加剂$/i,
  /^配料表?$/i,
  /^配料$/i,
  /^成分表?$/i,
  /^营养成分表?$/i,
  /^每100[克g].*/i,
  /^[\d.\s/%]+$/,
];

function normalizeIngredientText(input: string): string {
  return input
    .replace(/\r/g, '\n')
    .replace(/[；;]/g, '，')
    .replace(/\u3000/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function extractIngredientSection(input: string): string {
  const normalized = normalizeIngredientText(input);

  for (const pattern of INGREDIENT_LABEL_PATTERNS) {
    const match = pattern.exec(normalized);
    if (!match || match.index === undefined) {
      continue;
    }

    let section = normalized.slice(match.index + match[0].length).trim();
    for (const breakPattern of SECTION_BREAK_PATTERNS) {
      const breakMatch = breakPattern.exec(section);
      if (breakMatch?.index !== undefined) {
        section = section.slice(0, breakMatch.index).trim();
      }
    }
    return section;
  }

  return normalized;
}

function splitIngredients(section: string): string[] {
  const tokens: string[] = [];
  let current = '';
  let depth = 0;

  for (const char of section) {
    if (char === '(' || char === '（' || char === '【') {
      depth += 1;
      current += char;
      continue;
    }

    if (char === ')' || char === '）' || char === '】') {
      depth = Math.max(0, depth - 1);
      current += char;
      continue;
    }

    const isDelimiter = char === ',' || char === '，' || char === '、' || char === '\n';
    if (isDelimiter && depth === 0) {
      const token = current.trim();
      if (token) {
        tokens.push(token);
      }
      current = '';
      continue;
    }

    current += char;
  }

  const tail = current.trim();
  if (tail) {
    tokens.push(tail);
  }

  return tokens;
}

function cleanIngredientToken(token: string): string {
  return token
    .replace(/^[-:：\s]+/, '')
    .replace(/^(配料表?|配料|成分表?|成分)[:：]?\s*/i, '')
    .replace(/\s*[（(【][^）)】]*$/g, (value) => (value.includes('%') ? value : ''))
    .replace(/[（(【][^）)】]*?\b(?:g|mg|kj|kcal|NRV)\b[^）)】]*[）)】]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isLikelyIngredient(token: string): boolean {
  if (!token) {
    return false;
  }

  if (NOISE_PATTERNS.some((pattern) => pattern.test(token))) {
    return false;
  }

  if (/^(营养|能量|蛋白质|脂肪|碳水化合物|糖|钠|膳食纤维)/.test(token)) {
    return false;
  }

  return true;
}

// 分析配料成分
export function analyzeIngredients(ingredientsText: string): Ingredient[] {
  const ingredients: Ingredient[] = [];
  const ingredientSection = extractIngredientSection(ingredientsText);
  const parts = splitIngredients(ingredientSection)
    .map(cleanIngredientToken)
    .filter(isLikelyIngredient);

  for (const part of parts) {
    // 尝试匹配添加剂
    const additive = findAdditiveByName(part);
    
    ingredients.push({
      name: part,
      isAdditive: !!additive,
      additiveInfo: additive,
    });
  }
  
  return ingredients;
}

// 计算添加剂评分
function calculateAdditiveScore(ingredients: Ingredient[]): { 
  score: number; 
  riskFactors: RiskFactor[];
  positiveFactors: PositiveFactor[];
  additives: Additive[];
} {
  const config = SCORING_CONFIG.additive;
  let score = config.maxScore;
  const riskFactors: RiskFactor[] = [];
  const positiveFactors: PositiveFactor[] = [];
  const additives: Additive[] = [];
  
  const additiveIngredients = ingredients.filter(i => i.isAdditive && i.additiveInfo);
  
  // 无添加剂奖励
  if (additiveIngredients.length === 0) {
    positiveFactors.push({
      type: 'additive',
      name: '无添加剂',
      description: '产品不含任何食品添加剂，更加天然安全',
    });
    return { score: config.noAdditiveBonus, riskFactors, positiveFactors, additives };
  }
  
  // 统计各风险等级添加剂
  let highRiskCount = 0;
  let mediumRiskCount = 0;
  let lowRiskCount = 0;
  
  for (const ingredient of additiveIngredients) {
    if (!ingredient.additiveInfo) continue;
    
    const additive = ingredient.additiveInfo;
    additives.push(additive);
    
    switch (additive.riskLevel) {
      case 'high':
        highRiskCount++;
        score -= config.highRiskPenalty;
        riskFactors.push({
          type: 'additive',
          name: additive.name,
          description: `含有高风险添加剂：${additive.description}`,
          riskLevel: 'high',
        });
        break;
      case 'medium':
        mediumRiskCount++;
        score -= config.mediumRiskPenalty;
        riskFactors.push({
          type: 'additive',
          name: additive.name,
          description: `含有中风险添加剂：${additive.description}`,
          riskLevel: 'medium',
        });
        break;
      case 'low':
      case 'safe':
        lowRiskCount++;
        // 低风险不扣分
        break;
    }
  }
  
  // 确保分数不为负
  score = Math.max(0, score);
  
  // 添加正面因素（如果添加剂都是低风险的）
  if (highRiskCount === 0 && mediumRiskCount === 0 && lowRiskCount > 0) {
    positiveFactors.push({
      type: 'additive',
      name: '添加剂较安全',
      description: `所含${lowRiskCount}种添加剂均为低风险等级`,
    });
  }
  
  return { score, riskFactors, positiveFactors, additives };
}

// 计算营养评分
function calculateNutritionScore(nutritionInfo?: NutritionInfo): {
  score: number;
  riskFactors: RiskFactor[];
  positiveFactors: PositiveFactor[];
} {
  const config = SCORING_CONFIG.nutrition;
  let score = config.maxScore;
  const riskFactors: RiskFactor[] = [];
  const positiveFactors: PositiveFactor[] = [];
  
  if (!nutritionInfo) {
    // 无营养信息时给基础分
    return { score: score / 2, riskFactors, positiveFactors };
  }
  
  // 糖分分析
  if (nutritionInfo.sugar !== undefined) {
    if (nutritionInfo.sugar <= SUGAR_THRESHOLDS.low) {
      score += config.lowSugar;
      positiveFactors.push({
        type: 'nutrition',
        name: '低糖',
        description: `含糖量低（${nutritionInfo.sugar}g/100g），有益健康`,
        value: nutritionInfo.sugar,
      });
    } else if (nutritionInfo.sugar >= SUGAR_THRESHOLDS.high) {
      score -= config.highSugarPenalty;
      riskFactors.push({
        type: 'sugar',
        name: '高糖',
        description: `含糖量过高（${nutritionInfo.sugar}g/100g），过量摄入增加肥胖和糖尿病风险`,
        riskLevel: 'high',
        value: nutritionInfo.sugar,
      });
    }
  }
  
  // 钠含量分析
  if (nutritionInfo.sodium !== undefined) {
    if (nutritionInfo.sodium <= SODIUM_THRESHOLDS.low) {
      score += config.lowSodium;
      positiveFactors.push({
        type: 'nutrition',
        name: '低钠',
        description: `含钠量低（${nutritionInfo.sodium}mg/100g），有益心血管健康`,
        value: nutritionInfo.sodium,
      });
    } else if (nutritionInfo.sodium >= SODIUM_THRESHOLDS.high) {
      score -= config.highSodiumPenalty;
      riskFactors.push({
        type: 'sodium',
        name: '高钠',
        description: `含钠量过高（${nutritionInfo.sodium}mg/100g），过量摄入增加高血压风险`,
        riskLevel: 'medium',
        value: nutritionInfo.sodium,
      });
    }
  }
  
  // 纤维分析
  if (nutritionInfo.fiber !== undefined && nutritionInfo.fiber >= FIBER_THRESHOLDS.high) {
    score += config.highFiber;
    positiveFactors.push({
      type: 'nutrition',
      name: '高纤维',
      description: `膳食纤维丰富（${nutritionInfo.fiber}g/100g），有益肠道健康`,
      value: nutritionInfo.fiber,
    });
  }
  
  // 反式脂肪分析
  if (nutritionInfo.transFat !== undefined && nutritionInfo.transFat > 0) {
    score -= config.transFatPenalty;
    riskFactors.push({
      type: 'fat',
      name: '含反式脂肪',
      description: '含有反式脂肪酸，增加心血管疾病风险',
      riskLevel: 'high',
      value: nutritionInfo.transFat,
    });
  }
  
  // 确保分数在合理范围内
  score = Math.max(0, Math.min(config.maxScore + 20, score));
  
  return { score, riskFactors, positiveFactors };
}

// 计算加工程度评分
function calculateProcessingScore(ingredients: Ingredient[]): {
  score: number;
  riskFactors: RiskFactor[];
  positiveFactors: PositiveFactor[];
  processingLevel: string;
} {
  const config = SCORING_CONFIG.processing;
  const riskFactors: RiskFactor[] = [];
  const positiveFactors: PositiveFactor[] = [];
  
  // 根据配料数量和类型判断加工程度
  const ingredientCount = ingredients.length;
  const additiveCount = ingredients.filter(i => i.isAdditive).length;
  const additiveRatio = ingredientCount > 0 ? additiveCount / ingredientCount : 0;
  
  let score: number;
  let processingLevel: string;
  
  if (ingredientCount <= 3 && additiveCount === 0) {
    // 天然/初加工
    score = config.natural;
    processingLevel = '天然/初加工';
    positiveFactors.push({
      type: 'processing',
      name: '加工程度低',
      description: '配料简单天然，营养价值保留较好',
    });
  } else if (ingredientCount <= 6 && additiveRatio < 0.2) {
    // 轻度加工
    score = config.light;
    processingLevel = '轻度加工';
    positiveFactors.push({
      type: 'processing',
      name: '轻度加工',
      description: '加工程度较低，营养损失较少',
    });
  } else if (ingredientCount <= 10 && additiveRatio < 0.4) {
    // 中度加工
    score = config.medium;
    processingLevel = '中度加工';
  } else if (additiveRatio < 0.6) {
    // 高度加工
    score = config.heavy;
    processingLevel = '高度加工';
    riskFactors.push({
      type: 'processing',
      name: '高度加工',
      description: '加工程度较高，营养损失较多，可能含有较多添加剂',
      riskLevel: 'medium',
    });
  } else {
    // 超加工
    score = config.ultraProcessed;
    processingLevel = '超加工食品';
    riskFactors.push({
      type: 'processing',
      name: '超加工食品',
      description: '高度工业化加工，营养价值低，添加剂较多，建议减少食用',
      riskLevel: 'high',
    });
  }
  
  // 确保分数不为负
  score = Math.max(0, score);
  
  return { score, riskFactors, positiveFactors, processingLevel };
}

// 计算其他因素评分
function calculateOtherScore(ingredients: Ingredient[]): {
  score: number;
  positiveFactors: PositiveFactor[];
} {
  const config = SCORING_CONFIG.other;
  let score = 0;
  const positiveFactors: PositiveFactor[] = [];
  
  // 检查是否含有有机/天然标识
  const ingredientNames = ingredients.map(i => i.name.toLowerCase());
  const fullText = ingredientNames.join(' ');
  
  // 有机认证检测
  if (fullText.includes('有机') || fullText.includes('organic')) {
    score += config.organic;
    positiveFactors.push({
      type: 'certification',
      name: '有机认证',
      description: '产品使用有机原料，农药残留风险较低',
    });
  }
  
  // 非转基因检测
  if (fullText.includes('非转基因') || fullText.includes('非基因改造') || fullText.includes('non-gmo')) {
    score += config.nonGMO;
    positiveFactors.push({
      type: 'certification',
      name: '非转基因',
      description: '产品不含转基因成分',
    });
  }
  
  return { score, positiveFactors };
}

// 主评分函数
export function calculateScore(
  ingredientsText: string,
  nutritionInfo?: NutritionInfo
): {
  scoreBreakdown: ScoreBreakdown;
  riskFactors: RiskFactor[];
  positiveFactors: PositiveFactor[];
  ingredients: Ingredient[];
  additives: Additive[];
  processingLevel: string;
} {
  // 分析配料
  const ingredients = analyzeIngredients(ingredientsText);
  
  // 计算各维度评分
  const additiveResult = calculateAdditiveScore(ingredients);
  const nutritionResult = calculateNutritionScore(nutritionInfo);
  const processingResult = calculateProcessingScore(ingredients);
  const otherResult = calculateOtherScore(ingredients);
  
  // 合并风险因素和正面因素
  const riskFactors = [
    ...additiveResult.riskFactors,
    ...nutritionResult.riskFactors,
    ...processingResult.riskFactors,
  ];
  
  const positiveFactors = [
    ...additiveResult.positiveFactors,
    ...nutritionResult.positiveFactors,
    ...processingResult.positiveFactors,
    ...otherResult.positiveFactors,
  ];
  
  // 计算总分
  const totalScore = Math.round(
    additiveResult.score + 
    nutritionResult.score + 
    processingResult.score + 
    otherResult.score
  );
  
  const scoreBreakdown: ScoreBreakdown = {
    additiveScore: Math.round(additiveResult.score),
    nutritionScore: Math.round(nutritionResult.score),
    processingScore: Math.round(processingResult.score),
    otherScore: Math.round(otherResult.score),
    totalScore: Math.max(0, Math.min(100, totalScore)),
  };
  
  return {
    scoreBreakdown,
    riskFactors,
    positiveFactors,
    ingredients,
    additives: additiveResult.additives,
    processingLevel: processingResult.processingLevel,
  };
}

// 获取评分等级
export function getScoreLevel(score: number): {
  level: string;
  color: string;
  description: string;
} {
  if (score >= 80) {
    return {
      level: '优秀',
      color: '#4CAF50',
      description: '非常健康的选择',
    };
  } else if (score >= 60) {
    return {
      level: '良好',
      color: '#8BC34A',
      description: '总体不错，有改进空间',
    };
  } else if (score >= 40) {
    return {
      level: '一般',
      color: '#FFC107',
      description: '需要注意一些问题',
    };
  } else if (score >= 20) {
    return {
      level: '较差',
      color: '#FF9800',
      description: '存在较多问题，建议谨慎选择',
    };
  } else {
    return {
      level: '差',
      color: '#F44336',
      description: '不建议食用',
    };
  }
}

// 获取风险等级颜色
export function getRiskLevelColor(riskLevel: RiskLevel): string {
  switch (riskLevel) {
    case 'high':
      return '#F44336'; // 红色
    case 'medium':
      return '#FF9800'; // 橙色
    case 'low':
      return '#FFC107'; // 黄色
    case 'safe':
      return '#4CAF50'; // 绿色
    default:
      return '#9E9E9E'; // 灰色
  }
}

// 获取风险等级文本
export function getRiskLevelText(riskLevel: RiskLevel): string {
  switch (riskLevel) {
    case 'high':
      return '高风险';
    case 'medium':
      return '中风险';
    case 'low':
      return '低风险';
    case 'safe':
      return '安全';
    default:
      return '未知';
  }
}
