import { describe, expect, it } from 'vitest';
import { questions } from '../src/data/questions';
import globalCities from '../src/data/cities.global.json';
import provinceCities from '../src/data/cities.cn-province.json';
import prefectureCities from '../src/data/cities.cn-prefecture.json';
import countyUnits from '../src/data/cities.cn-county.json';

const allowedNaturalWords = new Set([
  '小店', '资源', '城区', '新建', '方正', '望城', '港口', '矿区', '大城',
]);
const cities = [...globalCities, ...provinceCities, ...prefectureCities, ...countyUnits];
const banned = new Set<string>();
for (const city of cities) {
  if (city.name.length >= 2) banned.add(city.name);
  const base = city.name.replace(/(特别行政区|维吾尔自治区|壮族自治区|回族自治区|自治区|省|市|区|县|旗|地区|盟)$/u, '');
  if (base.length >= 2) banned.add(base);
  if (city.country.length >= 2) banned.add(city.country);
}

describe('题干预览禁词', () => {
  it('题干与选项不直接出现候选城市或国家名', () => {
    const found = new Set<string>();
    for (const question of questions) {
      const text = [question.prompt, ...question.options.flatMap((option) => [option.label, option.description ?? ''])].join(' ');
      for (const name of banned) {
        if (text.includes(name)) found.add(name);
      }
    }
    const unexpected = [...found].filter((word) => !allowedNaturalWords.has(word));
    expect(unexpected).toEqual([]);
  });

  it('所有题目的 D 选项完全一致且不携带信号', () => {
    for (const question of questions) {
      const answer = question.options[3];
      expect(answer.label, question.id).toBe('我不太确定');
      expect(answer.signals, question.id).toEqual([]);
    }
  });
});
