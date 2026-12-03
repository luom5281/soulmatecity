import fs from 'node:fs/promises';

const files = ['src/data/cities.cn-prefecture.json', 'src/data/cities.cn-county.json'];
const census = JSON.parse(await fs.readFile('scripts/census-features.json', 'utf8'));
const clamp = (value) => Math.max(0, Math.min(1, value));
const round = (value) => Math.round(value * 1000) / 1000;
function blend(current, target, weight) { return round(clamp(current * (1 - weight) + clamp(target) * weight)); }

for (const file of files) {
  const cities = JSON.parse(await fs.readFile(file, 'utf8'));
  let matched = 0;
  for (const city of cities) {
    const record = file.includes('county') ? census.counties[city.id] : census.cities[city.id];
    if (!record) continue;
    matched += 1;
    const growth = record.growthRate ?? 0;
    const growthScore = clamp((growth + 0.2) / 0.6);
    const declineScore = clamp(-growth / 0.2);
    const childScore = clamp(((record.childShare ?? 12) - 8) / 18);
    const olderScore = clamp(((record.olderShare ?? 15) - 8) / 25);
    const workingScore = clamp(((record.workingAgeShare ?? 65) - 50) / 25);
    const householdScore = clamp(((record.householdSize ?? 2.4) - 1.8) / 1.5);
    const urbanScore = clamp(record.urbanShare ?? city.features.urbanIntensity);
    const f = city.features;
    f.opportunity = blend(f.opportunity, growthScore * 0.45 + workingScore * 0.35 + f.opportunity * 0.2, 0.18);
    f.modernDistrict = blend(f.modernDistrict, growthScore * 0.6 + urbanScore * 0.4, 0.14);
    f.familyFriendly = blend(f.familyFriendly, childScore * 0.45 + householdScore * 0.3 + f.familyFriendly * 0.25, 0.14);
    f.communityLife = blend(f.communityLife, householdScore * 0.4 + olderScore * 0.3 + f.communityLife * 0.3, 0.12);
    f.slowPace = blend(f.slowPace, olderScore * 0.5 + declineScore * 0.3 + f.slowPace * 0.2, 0.1);
    f.quietness = blend(f.quietness, declineScore * 0.4 + olderScore * 0.3 + f.quietness * 0.3, 0.08);
    f.urbanIntensity = blend(f.urbanIntensity, urbanScore * 0.5 + growthScore * 0.3 + f.urbanIntensity * 0.2, 0.1);
    f.publicSpace = blend(f.publicSpace, urbanScore * 0.4 + f.publicSpace * 0.6, 0.06);
    f.marketCulture = blend(f.marketCulture, householdScore * 0.25 + f.marketCulture * 0.75, 0.04);
    f.regionalHub = blend(f.regionalHub, growthScore * 0.35 + workingScore * 0.25 + f.regionalHub * 0.4, 0.06);
    city.census = record;
    const growthText = growth >= 0 ? `2020 年人口较 2010 年增长约 ${(growth * 100).toFixed(1)}%` : `2020 年人口较 2010 年下降约 ${Math.abs(growth * 100).toFixed(1)}%`;
    const socialTag = olderScore > 0.55 ? '社会：老龄化明显、日常节奏偏稳' : childScore > 0.45 ? '社会：年轻家庭比例较高' : '社会：年龄结构相对均衡';
    const tags = [...(city.identityTags ?? [])];
    const socialIndex = tags.findIndex((tag) => tag.startsWith('社会：'));
    if (socialIndex >= 0) tags[socialIndex] = `${tags[socialIndex]}；${growthText}；${socialTag.replace('社会：', '')}`;
    city.identityTags = tags;
    if (!city.narrative?.includes('人口较 2010 年')) city.narrative = `${city.narrative ?? city.summary} 人口普查显示，${growthText}。`;
  }
  await fs.writeFile(file, `${JSON.stringify(cities, null, 2)}\n`, 'utf8');
  console.log(`${file} 普查匹配 ${matched}/${cities.length}`);
}
