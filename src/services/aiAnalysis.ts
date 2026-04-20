import { AnalysisResult, NutritionInfo } from '../types';
import { calculateScore } from '../utils/scoring';

// 模拟 AI 分析服务（实际使用时需要接入真实 AI API）
export interface AIAnalysisOptions {
  apiKey?: string;
  useMock?: boolean;
}

function shouldUseMock(options: AIAnalysisOptions): boolean {
  return options.useMock !== false;
}

function getValidatedApiKey(options: AIAnalysisOptions): string {
  const apiKey = options.apiKey?.trim();
  if (!apiKey) {
    throw new Error('已开启云端分析，但尚未配置 API Key');
  }
  return apiKey;
}

// 模拟从图片中提取配料文本
export async function extractIngredientsFromImage(
  imageUri: string,
  options: AIAnalysisOptions = {}
): Promise<string> {
  // 实际实现应该调用 OCR 服务或 AI API
  // 这里返回模拟数据用于演示
  
  if (shouldUseMock(options)) {
    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 返回模拟配料表
    return mockIngredients[Math.floor(Math.random() * mockIngredients.length)];
  }
  
  // TODO: 实现真实的 OCR 或 AI 图像识别
  getValidatedApiKey(options);
  throw new Error('真实 AI 分析需要配置 API Key');
}

// 使用 AI 分析配料表
export async function analyzeIngredientsWithAI(
  ingredientsText: string,
  options: AIAnalysisOptions = {}
): Promise<Partial<AnalysisResult>> {
  if (shouldUseMock(options)) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 尝试提取产品名称
    const productName = extractProductName(ingredientsText);
    
    // 尝试提取营养信息
    const nutritionInfo = extractNutritionInfo(ingredientsText);
    
    return {
      productName,
      nutritionInfo,
    };
  }
  
  // TODO: 实现真实的 AI API 调用
  getValidatedApiKey(options);
  throw new Error('真实 AI 分析需要配置 API Key');
}

// 完整分析流程
export async function analyzeProduct(
  imageUri: string,
  ingredientsText?: string,
  options: AIAnalysisOptions = {}
): Promise<AnalysisResult> {
  // 1. 如果没有提供配料文本，从图片提取
  let extractedIngredients = ingredientsText;
  if (!extractedIngredients) {
    extractedIngredients = await extractIngredientsFromImage(imageUri, options);
  }
  
  // 2. AI 辅助分析
  const aiResult = await analyzeIngredientsWithAI(extractedIngredients, options);
  
  // 3. 计算评分
  const scoreResult = calculateScore(extractedIngredients, aiResult.nutritionInfo);
  
  // 4. 生成完整结果
  const result: AnalysisResult = {
    id: generateId(),
    productName: aiResult.productName || '未知产品',
    imageUri,
    score: scoreResult.scoreBreakdown,
    riskFactors: scoreResult.riskFactors,
    positiveFactors: scoreResult.positiveFactors,
    ingredients: scoreResult.ingredients,
    nutritionInfo: aiResult.nutritionInfo,
    additives: scoreResult.additives,
    scanDate: new Date(),
  };
  
  return result;
}

// 生成唯一 ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 从产品描述中提取产品名称
function extractProductName(text: string): string {
  // 简单的启发式提取
  const lines = text.split(/\n/);
  
  // 通常产品名称在第一行或包含"配料"之前的文本
  for (const line of lines.slice(0, 3)) {
    const trimmed = line.trim();
    if (trimmed && trimmed.length > 2 && trimmed.length < 50 && !trimmed.includes('配料')) {
      return trimmed;
    }
  }
  
  return '未知产品';
}

// 从文本中提取营养信息
function extractNutritionInfo(text: string): NutritionInfo | undefined {
  const nutrition: NutritionInfo = {};
  
  // 提取能量/卡路里
  const energyMatch = text.match(/能量[:\s]*(\d+(?:\.\d+)?)\s*(?:千焦|kJ|kj)/i);
  if (energyMatch) {
    nutrition.calories = parseFloat(energyMatch[1]) / 4.184; // 千焦转千卡
  }
  
  // 提取蛋白质
  const proteinMatch = text.match(/蛋白质[:\s]*(\d+(?:\.\d+)?)\s*g/i);
  if (proteinMatch) {
    nutrition.protein = parseFloat(proteinMatch[1]);
  }
  
  // 提取脂肪
  const fatMatch = text.match(/脂肪[:\s]*(\d+(?:\.\d+)?)\s*g/i);
  if (fatMatch) {
    nutrition.fat = parseFloat(fatMatch[1]);
  }
  
  // 提取饱和脂肪
  const satFatMatch = text.match(/饱和脂肪[:\s]*(\d+(?:\.\d+)?)\s*g/i);
  if (satFatMatch) {
    nutrition.saturatedFat = parseFloat(satFatMatch[1]);
  }
  
  // 提取反式脂肪
  const transFatMatch = text.match(/反式脂肪[:\s]*(\d+(?:\.\d+)?)\s*g/i);
  if (transFatMatch) {
    nutrition.transFat = parseFloat(transFatMatch[1]);
  }
  
  // 提取碳水化合物
  const carbMatch = text.match(/碳水化合物[:\s]*(\d+(?:\.\d+)?)\s*g/i);
  if (carbMatch) {
    nutrition.carbohydrates = parseFloat(carbMatch[1]);
  }
  
  // 提取糖
  const sugarMatch = text.match(/糖[:\s]*(\d+(?:\.\d+)?)\s*g/i);
  if (sugarMatch) {
    nutrition.sugar = parseFloat(sugarMatch[1]);
  }
  
  // 提取钠
  const sodiumMatch = text.match(/钠[:\s]*(\d+(?:\.\d+)?)\s*mg/i);
  if (sodiumMatch) {
    nutrition.sodium = parseFloat(sodiumMatch[1]);
  }
  
  // 提取膳食纤维
  const fiberMatch = text.match(/(?:膳食)?纤维[:\s]*(\d+(?:\.\d+)?)\s*g/i);
  if (fiberMatch) {
    nutrition.fiber = parseFloat(fiberMatch[1]);
  }
  
  return Object.keys(nutrition).length > 0 ? nutrition : undefined;
}

// 模拟配料数据
const mockIngredients = [
  // 健康产品 - 会有正面因素
  `有机纯牛奶
配料：有机生牛乳
营养成分：蛋白质 3.2g、脂肪 3.8g、碳水化合物 4.8g、钠 60mg`,
  
  // 超健康产品 - 无添加剂
  `有机燕麦片
配料：有机燕麦（100%）`,
  
  // 中等健康 - 低糖低钠
  `全麦面包
配料：全麦粉、水、酵母、食用盐、食品添加剂（丙酸钙、山梨酸钾）
营养成分：糖 2g、钠 100mg、膳食纤维 8g`,
  
  // 不健康产品 - 多种添加剂
  `某品牌饼干
配料：小麦粉、白砂糖、植物油、全脂乳粉、食品添加剂（碳酸氢钠、碳酸氢铵、焦亚硫酸钠、食用香精、柠檬黄、日落黄）`,
  
  // 高糖产品
  `可口可乐
配料：水、果葡糖浆、白砂糖、食品添加剂（二氧化碳、焦糖色、磷酸、咖啡因、食用香精）
营养成分：糖 10.6g、钠 4mg`,
  
  // 加工肉制品
  `某品牌火腿肠
配料：猪肉、鸡肉、水、淀粉、食品添加剂（亚硝酸钠、卡拉胶、三聚磷酸钠、焦磷酸钠、D-异抗坏血酸钠、红曲红、诱惑红、食用香精）`,
  
  // 含反式脂肪
  `某品牌奶油饼干
配料：小麦粉、人造奶油、白砂糖、食品添加剂（食用香精、抗氧化剂（TBHQ））
营养成分：反式脂肪 0.5g、糖 25g`,
  
  // 轻度加工
  `原味坚果
配料：巴旦木、食用盐`,
];

// 导出模拟数据供测试使用
export { mockIngredients };
