import { Additive } from '../types';

// 中国食品添加剂数据库（基于 GB 2760 标准）
export const additivesDatabase: Additive[] = [
  // 高风险添加剂 - 色素类
  {
    id: 'tartrazine',
    name: '柠檬黄',
    names: ['柠檬黄', '酒石黄', 'Tartrazine', 'E102', 'FD&C Yellow 5'],
    eNumber: 'E102',
    category: '色素',
    riskLevel: 'high',
    description: '一种合成黄色色素，常用于饮料、糖果、糕点等食品中。',
    healthEffects: [
      '可能引起儿童多动症和注意力缺陷',
      '部分人群可能出现过敏反应，如哮喘、荨麻疹',
      '长期大量摄入可能影响肝脏和肾脏功能',
      '可能诱发食物不耐受反应'
    ],
    usageLimits: 'GB 2760 规定在饮料、糖果等食品中限量使用',
    sources: ['EFSA', 'FDA', '中国 GB 2760']
  },
  {
    id: 'sunset-yellow',
    name: '日落黄',
    names: ['日落黄', '日落黄FCF', 'Sunset Yellow FCF', 'E110'],
    eNumber: 'E110',
    category: '色素',
    riskLevel: 'high',
    description: '合成橙黄色色素，广泛用于饮料、糖果、膨化食品等。',
    healthEffects: [
      '与儿童多动症存在关联性',
      '可能引起过敏反应',
      '长期摄入可能影响肝脏代谢',
      '在部分国家已被限制使用'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'ponceau-4r',
    name: '胭脂红',
    names: ['胭脂红', '丽春红4R', 'Ponceau 4R', 'E124', 'Cochineal Red A'],
    eNumber: 'E124',
    category: '色素',
    riskLevel: 'high',
    description: '合成红色色素，常用于饮料、糖果、果酱等。',
    healthEffects: [
      '可能引起过敏反应',
      '与儿童行为问题有关联',
      '长期摄入存在潜在致癌风险争议',
      '可能影响肠道菌群'
    ],
    usageLimits: 'GB 2760 严格限量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'azorubine',
    name: '偶氮玉红',
    names: ['偶氮玉红', 'Azorubine', 'E122', 'Carmoisine'],
    eNumber: 'E122',
    category: '色素',
    riskLevel: 'high',
    description: '合成红色色素，用于糖果、饮料、甜点等。',
    healthEffects: [
      '可能引起过敏反应和哮喘',
      '与儿童多动症有关联',
      '可能诱发阿司匹林敏感人群的反应'
    ],
    usageLimits: '部分国家已禁用或严格限制',
    sources: ['EFSA']
  },
  {
    id: 'amaranth',
    name: '苋菜红',
    names: ['苋菜红', 'Amaranth', 'E123'],
    eNumber: 'E123',
    category: '色素',
    riskLevel: 'high',
    description: '合成红紫色色素。',
    healthEffects: [
      '在美国已被禁用',
      '可能存在致癌风险',
      '可能引起过敏反应'
    ],
    usageLimits: '中国限量使用，美国禁用',
    sources: ['FDA', '中国 GB 2760']
  },
  {
    id: 'brilliant-blue',
    name: '亮蓝',
    names: ['亮蓝', 'Brilliant Blue FCF', 'E133', 'FD&C Blue 1'],
    eNumber: 'E133',
    category: '色素',
    riskLevel: 'medium',
    description: '合成蓝色色素，常用于糖果、饮料、冰淇淋等。',
    healthEffects: [
      '可能引起轻微过敏反应',
      '高剂量可能影响细胞代谢',
      '长期安全性数据有限'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'indigo-carmine',
    name: '靛蓝',
    names: ['靛蓝', 'Indigo Carmine', 'E132', 'FD&C Blue 2'],
    eNumber: 'E132',
    category: '色素',
    riskLevel: 'medium',
    description: '合成蓝色色素。',
    healthEffects: [
      '可能引起过敏反应',
      '高剂量可能影响神经系统',
      '在部分动物实验中显示潜在风险'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA']
  },

  // 防腐剂类
  {
    id: 'sodium-benzoate',
    name: '苯甲酸钠',
    names: ['苯甲酸钠', 'Sodium Benzoate', 'E211', '苯甲酸'],
    eNumber: 'E211',
    category: '防腐剂',
    riskLevel: 'medium',
    description: '广谱抗菌防腐剂，常用于饮料、酱料、果酱等酸性食品。',
    healthEffects: [
      '与维生素C共存时可能生成微量苯（致癌物）',
      '可能引起过敏反应',
      '高剂量可能影响肝脏',
      '儿童应限制摄入'
    ],
    usageLimits: 'GB 2760 限量使用，饮料中最大使用量 0.2g/kg',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'potassium-sorbate',
    name: '山梨酸钾',
    names: ['山梨酸钾', 'Potassium Sorbate', 'E202', '山梨酸'],
    eNumber: 'E202',
    category: '防腐剂',
    riskLevel: 'low',
    description: '安全有效的防腐剂，广泛用于各类食品。',
    healthEffects: [
      '相对安全的防腐剂',
      '极少数人可能出现过敏反应',
      '正常使用量下无明显健康风险'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA', 'FDA', '中国 GB 2760']
  },
  {
    id: 'sodium-nitrite',
    name: '亚硝酸钠',
    names: ['亚硝酸钠', 'Sodium Nitrite', 'E250', '亚硝酸'],
    eNumber: 'E250',
    category: '防腐剂',
    riskLevel: 'high',
    description: '主要用于肉制品防腐和护色。',
    healthEffects: [
      '过量摄入可能导致急性中毒',
      '在体内可能转化为亚硝胺（强致癌物）',
      '婴幼儿尤其敏感',
      '应严格控制摄入量'
    ],
    usageLimits: 'GB 2760 严格限量，肉制品中最大残留量 30mg/kg',
    sources: ['IARC', 'WHO', '中国 GB 2760']
  },
  {
    id: 'sodium-nitrate',
    name: '硝酸钠',
    names: ['硝酸钠', 'Sodium Nitrate', 'E251'],
    eNumber: 'E251',
    category: '防腐剂',
    riskLevel: 'high',
    description: '用于肉制品防腐。',
    healthEffects: [
      '可能转化为亚硝胺',
      '存在致癌风险',
      '应限制摄入'
    ],
    usageLimits: 'GB 2760 严格限量',
    sources: ['IARC', '中国 GB 2760']
  },
  {
    id: 'sulfur-dioxide',
    name: '二氧化硫',
    names: ['二氧化硫', '亚硫酸盐', 'Sulfur Dioxide', 'E220', '焦亚硫酸钠'],
    eNumber: 'E220',
    category: '防腐剂',
    riskLevel: 'medium',
    description: '用于干果、葡萄酒等食品的防腐和漂白。',
    healthEffects: [
      '可能引起哮喘患者发作',
      '部分人可能出现过敏反应',
      '高剂量可能影响维生素B1吸收',
      '敏感人群应避免'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'propionic-acid',
    name: '丙酸钙/钠',
    names: ['丙酸钙', '丙酸钠', 'Propionic Acid', 'E280', 'E281', 'E282', 'E283'],
    eNumber: 'E280',
    category: '防腐剂',
    riskLevel: 'low',
    description: '用于面包、糕点等烘焙食品防霉。',
    healthEffects: [
      '相对安全',
      '可能影响肠道菌群',
      '儿童长期大量摄入需谨慎'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA', '中国 GB 2760']
  },

  // 甜味剂类
  {
    id: 'aspartame',
    name: '阿斯巴甜',
    names: ['阿斯巴甜', 'Aspartame', 'E951', '甜味素'],
    eNumber: 'E951',
    category: '甜味剂',
    riskLevel: 'medium',
    description: '人工合成甜味剂，甜度约为蔗糖的200倍。',
    healthEffects: [
      '苯丙酮尿症患者禁用',
      '高温下可能分解产生有害物质',
      '长期大量摄入存在争议',
      '可能影响肠道菌群'
    ],
    usageLimits: 'GB 2760 限量使用，苯丙酮尿症患者禁用',
    sources: ['IARC', 'EFSA', 'WHO', '中国 GB 2760']
  },
  {
    id: 'acesulfame-k',
    name: '安赛蜜',
    names: ['安赛蜜', '乙酰磺胺酸钾', 'Acesulfame K', 'E950', 'AK糖'],
    eNumber: 'E950',
    category: '甜味剂',
    riskLevel: 'low',
    description: '人工合成甜味剂，甜度约为蔗糖的200倍。',
    healthEffects: [
      '正常使用量下相对安全',
      '长期高剂量安全性数据有限',
      '可能影响肠道菌群平衡'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'sucralose',
    name: '三氯蔗糖',
    names: ['三氯蔗糖', 'Sucralose', 'E955', '蔗糖素'],
    eNumber: 'E955',
    category: '甜味剂',
    riskLevel: 'low',
    description: '人工合成甜味剂，由蔗糖改性而来。',
    healthEffects: [
      '正常使用量下相对安全',
      '高温烹饪可能产生有害物质',
      '可能影响肠道菌群',
      '长期大量摄入需谨慎'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'saccharin',
    name: '糖精钠',
    names: ['糖精钠', '糖精', 'Saccharin', 'E954'],
    eNumber: 'E954',
    category: '甜味剂',
    riskLevel: 'medium',
    description: '最早的人工甜味剂，甜度约为蔗糖的300倍。',
    healthEffects: [
      '高剂量可能致癌（动物实验）',
      '可能影响肠道菌群',
      '有轻微苦味',
      '孕妇和儿童应限制使用'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['IARC', '中国 GB 2760']
  },
  {
    id: 'neotame',
    name: '纽甜',
    names: ['纽甜', 'Neotame', 'E961'],
    eNumber: 'E961',
    category: '甜味剂',
    riskLevel: 'low',
    description: '新型人工甜味剂，甜度极高。',
    healthEffects: [
      '正常使用量下相对安全',
      '长期安全性数据有限'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA', '中国 GB 2760']
  },

  // 抗氧化剂
  {
    id: 'bha',
    name: 'BHA',
    names: ['丁基羟基茴香醚', 'BHA', 'E320'],
    eNumber: 'E320',
    category: '抗氧化剂',
    riskLevel: 'medium',
    description: '油脂抗氧化剂。',
    healthEffects: [
      '高剂量可能影响肝脏',
      '部分研究提示潜在致癌风险',
      '欧盟部分国家已限制使用'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['IARC', '中国 GB 2760']
  },
  {
    id: 'bht',
    name: 'BHT',
    names: ['二丁基羟基甲苯', 'BHT', 'E321'],
    eNumber: 'E321',
    category: '抗氧化剂',
    riskLevel: 'medium',
    description: '油脂抗氧化剂。',
    healthEffects: [
      '高剂量可能影响肝脏和肺部',
      '长期安全性存在争议',
      '部分国家已限制使用'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['中国 GB 2760']
  },
  {
    id: 'tbhq',
    name: 'TBHQ',
    names: ['特丁基对苯二酚', 'TBHQ', 'E319'],
    eNumber: 'E319',
    category: '抗氧化剂',
    riskLevel: 'medium',
    description: '高效油脂抗氧化剂，广泛用于油炸食品。',
    healthEffects: [
      '高剂量可能影响肝脏',
      '长期大量摄入需谨慎',
      '正常用量下相对安全'
    ],
    usageLimits: 'GB 2760 限量使用，油脂中最大使用量 0.2g/kg',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'vitamin-e',
    name: '维生素E',
    names: ['维生素E', '生育酚', 'Vitamin E', 'E306', 'E307', 'E308', 'E309'],
    eNumber: 'E306',
    category: '抗氧化剂',
    riskLevel: 'safe',
    description: '天然抗氧化剂，安全性高。',
    healthEffects: [
      '安全性高',
      '具有营养价值',
      '有益健康'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'vitamin-c',
    name: '维生素C',
    names: ['维生素C', '抗坏血酸', 'Vitamin C', 'Ascorbic Acid', 'E300', 'E301', 'E302', 'E304'],
    eNumber: 'E300',
    category: '抗氧化剂',
    riskLevel: 'safe',
    description: '天然抗氧化剂和营养素。',
    healthEffects: [
      '安全性高',
      '具有营养价值',
      '有益健康'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },

  // 增稠剂/稳定剂
  {
    id: 'carrageenan',
    name: '卡拉胶',
    names: ['卡拉胶', '角叉菜胶', 'Carrageenan', 'E407'],
    eNumber: 'E407',
    category: '增稠剂',
    riskLevel: 'low',
    description: '从红藻中提取的天然增稠剂。',
    healthEffects: [
      '食品级相对安全',
      '降解型卡拉胶可能存在炎症风险',
      '正常使用量下安全'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'xanthan-gum',
    name: '黄原胶',
    names: ['黄原胶', '黄胶', 'Xanthan Gum', 'E415'],
    eNumber: 'E415',
    category: '增稠剂',
    riskLevel: 'safe',
    description: '微生物发酵产生的多糖增稠剂。',
    healthEffects: [
      '安全性高',
      '可能被肠道菌群发酵',
      '正常使用量下安全'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'guar-gum',
    name: '瓜尔胶',
    names: ['瓜尔胶', '瓜尔豆胶', 'Guar Gum', 'E412'],
    eNumber: 'E412',
    category: '增稠剂',
    riskLevel: 'safe',
    description: '从瓜尔豆中提取的天然增稠剂。',
    healthEffects: [
      '安全性高',
      '可能有助于血糖控制',
      '正常使用量下安全'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'arabic-gum',
    name: '阿拉伯胶',
    names: ['阿拉伯胶', '金合欢胶', 'Arabic Gum', 'E414'],
    eNumber: 'E414',
    category: '增稠剂',
    riskLevel: 'safe',
    description: '从金合欢树中提取的天然树胶。',
    healthEffects: [
      '安全性高',
      '可作为膳食纤维',
      '有益肠道健康'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },

  // 乳化剂
  {
    id: 'soy-lecithin',
    name: '大豆磷脂',
    names: ['大豆磷脂', '卵磷脂', 'Soy Lecithin', 'E322'],
    eNumber: 'E322',
    category: '乳化剂',
    riskLevel: 'safe',
    description: '从大豆中提取的天然乳化剂。',
    healthEffects: [
      '安全性高',
      '具有营养价值',
      '含有胆碱有益大脑健康',
      '大豆过敏者需注意'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'mono-diglycerides',
    name: '单双甘油脂肪酸酯',
    names: ['单甘酯', '双甘酯', '单双甘油脂肪酸酯', 'Mono- and Diglycerides', 'E471'],
    eNumber: 'E471',
    category: '乳化剂',
    riskLevel: 'low',
    description: '常用乳化剂，用于改善食品质地。',
    healthEffects: [
      '正常使用量下相对安全',
      '可能含有微量反式脂肪',
      '长期大量摄入需谨慎'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'polysorbate-80',
    name: '聚山梨酯80',
    names: ['聚山梨酯80', '吐温80', 'Polysorbate 80', 'E433'],
    eNumber: 'E433',
    category: '乳化剂',
    riskLevel: 'low',
    description: '合成乳化剂，用于冰淇淋、巧克力等。',
    healthEffects: [
      '正常使用量下相对安全',
      '可能影响肠道菌群',
      '高剂量可能影响免疫系统'
    ],
    usageLimits: 'GB 2760 限量使用',
    sources: ['EFSA', '中国 GB 2760']
  },

  // 酸度调节剂
  {
    id: 'citric-acid',
    name: '柠檬酸',
    names: ['柠檬酸', 'Citric Acid', 'E330'],
    eNumber: 'E330',
    category: '酸度调节剂',
    riskLevel: 'safe',
    description: '天然存在于柑橘类水果中的有机酸。',
    healthEffects: [
      '安全性高',
      '天然成分',
      '有助于矿物质吸收',
      '过量可能影响牙齿珐琅质'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'lactic-acid',
    name: '乳酸',
    names: ['乳酸', 'Lactic Acid', 'E270'],
    eNumber: 'E270',
    category: '酸度调节剂',
    riskLevel: 'safe',
    description: '天然存在于发酵食品中的有机酸。',
    healthEffects: [
      '安全性高',
      '天然成分',
      '有益肠道健康'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'malic-acid',
    name: '苹果酸',
    names: ['苹果酸', 'Malic Acid', 'E296'],
    eNumber: 'E296',
    category: '酸度调节剂',
    riskLevel: 'safe',
    description: '天然存在于苹果等水果中的有机酸。',
    healthEffects: [
      '安全性高',
      '天然成分',
      '参与能量代谢'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },

  // 膨松剂
  {
    id: 'baking-soda',
    name: '碳酸氢钠',
    names: ['碳酸氢钠', '小苏打', 'Baking Soda', 'Sodium Bicarbonate', 'E500'],
    eNumber: 'E500',
    category: '膨松剂',
    riskLevel: 'safe',
    description: '常用膨松剂，用于烘焙食品。',
    healthEffects: [
      '安全性高',
      '正常使用量下无害',
      '过量可能影响胃酸平衡'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'aluminum-phosphate',
    name: '含铝膨松剂',
    names: ['硫酸铝钾', '硫酸铝铵', '钾明矾', '铵明矾', 'Aluminum Phosphate', 'E541'],
    eNumber: 'E541',
    category: '膨松剂',
    riskLevel: 'medium',
    description: '含铝膨松剂，用于油条、粉丝等。',
    healthEffects: [
      '铝摄入过多可能影响神经系统',
      '可能与阿尔茨海默病有关联',
      '儿童应限制摄入',
      '建议选择无铝膨松剂'
    ],
    usageLimits: 'GB 2760 限量使用，建议减少使用',
    sources: ['EFSA', 'WHO', '中国 GB 2760']
  },

  // 香精香料
  {
    id: 'vanillin',
    name: '香兰素',
    names: ['香兰素', 'Vanillin', 'E104'],
    eNumber: 'E104',
    category: '香精',
    riskLevel: 'low',
    description: '香草味香精，天然或合成。',
    healthEffects: [
      '正常使用量下相对安全',
      '天然香兰素更安全',
      '高剂量可能引起头痛'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['EFSA', '中国 GB 2760']
  },
  {
    id: 'artificial-flavors',
    name: '人工香精',
    names: ['食用香精', '人工香精', 'Artificial Flavors', '香精'],
    category: '香精',
    riskLevel: 'medium',
    description: '合成香精，用于增强食品香味。',
    healthEffects: [
      '成分复杂，具体风险取决于具体化合物',
      '部分可能引起过敏反应',
      '长期大量摄入需谨慎',
      '儿童应限制摄入'
    ],
    usageLimits: '按生产需要适量使用',
    sources: ['中国 GB 2760']
  }
];

// 按名称查找添加剂
export function findAdditiveByName(name: string): Additive | undefined {
  const normalizedName = name.toLowerCase().trim();
  return additivesDatabase.find(additive => 
    additive.name === name ||
    additive.names.some(n => 
      n.toLowerCase() === normalizedName ||
      normalizedName.includes(n.toLowerCase()) ||
      n.toLowerCase().includes(normalizedName)
    )
  );
}

// 按风险等级获取添加剂
export function getAdditivesByRiskLevel(riskLevel: string): Additive[] {
  return additivesDatabase.filter(additive => additive.riskLevel === riskLevel);
}

// 按类别获取添加剂
export function getAdditivesByCategory(category: string): Additive[] {
  return additivesDatabase.filter(additive => 
    additive.category.includes(category)
  );
}

// 高风险添加剂列表
export const highRiskAdditives = getAdditivesByRiskLevel('high');

// 中风险添加剂列表
export const mediumRiskAdditives = getAdditivesByRiskLevel('medium');
