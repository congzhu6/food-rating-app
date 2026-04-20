import test from 'node:test';
import assert from 'node:assert/strict';

import { analyzeIngredients, calculateScore } from '../src/utils/scoring';

test('analyzeIngredients extracts only ingredient tokens from full packaging text', () => {
  const ingredients = analyzeIngredients(`某品牌饼干
配料：小麦粉、白砂糖、植物油、全脂乳粉、食品添加剂（碳酸氢钠、碳酸氢铵、焦亚硫酸钠、食用香精、柠檬黄、日落黄）
营养成分表：糖 25g、钠 100mg`);

  assert.deepEqual(
    ingredients.map((item) => item.name),
    [
      '小麦粉',
      '白砂糖',
      '植物油',
      '全脂乳粉',
      '食品添加剂（碳酸氢钠、碳酸氢铵、焦亚硫酸钠、食用香精、柠檬黄、日落黄）',
    ]
  );
});

test('calculateScore ignores product name and nutrition lines when scoring simple foods', () => {
  const result = calculateScore(`有机燕麦片
配料：有机燕麦（100%）
营养成分表：蛋白质 12g`);

  assert.equal(result.ingredients.length, 1);
  assert.equal(result.ingredients[0]?.name, '有机燕麦（100%）');
  assert.equal(result.additives.length, 0);
  assert.equal(result.scoreBreakdown.additiveScore, 40);
  assert.ok(result.positiveFactors.some((factor) => factor.name === '无添加剂'));
});

test('calculateScore preserves high-risk additive detection from ingredient lists', () => {
  const result = calculateScore('配料：水、白砂糖、柠檬黄、日落黄');

  assert.deepEqual(
    result.additives.map((additive) => additive.name),
    ['柠檬黄', '日落黄']
  );
  assert.ok(result.riskFactors.some((factor) => factor.name === '柠檬黄'));
  assert.ok(result.riskFactors.some((factor) => factor.name === '日落黄'));
  assert.ok(result.scoreBreakdown.totalScore < 60);
});
