import fs from 'node:fs/promises';

const path = 'src/data/cities.global.json';
const names = JSON.parse(await fs.readFile('scripts/global-name-zh.json', 'utf8'));
const wikidata = JSON.parse(await fs.readFile('scripts/wikidata-global.json', 'utf8'));
const cities = JSON.parse(await fs.readFile(path, 'utf8'));
const labels = {
  warmth: '温暖气候', seasonality: '分明四季', sunshine: '充足日照', humidity: '湿润空气',
  coastal: '海岸生活', mountain: '山地地形', water: '江河湖泊', green: '城市绿意',
  urbanIntensity: '城市能量', slowPace: '慢节奏', walkability: '步行友好', transit: '公共交通',
  nightlife: '夜间活力', heritage: '历史肌理', creativity: '当代创意', food: '饮食文化',
  openness: '开放氛围', diversity: '文化多元', affordability: '成本友好', safety: '日常秩序',
  opportunity: '事业机会', natureAccess: '自然可达', quietness: '安静私密', familyFriendly: '家庭友好',
};

function trimAdminSuffix(name) {
  if (name.endsWith('都')) return name.slice(0, -1);
  if (name.endsWith('广域市')) return name.slice(0, -3);
  if (name.endsWith('特别市')) return name.slice(0, -3);
  if (name.endsWith('市') && name.length <= 4) return name.slice(0, -1);
  if (name.endsWith('区') && name.length >= 4) return name.slice(0, -1);
  return name;
}

for (const city of cities) {
  const localized = names[city.id];
  const wiki = wikidata[city.id];
  if (wiki?.image) {
    city.imageUrl = String(wiki.image).replace(/^http:/, 'https:');
    city.imageSourceUrl = city.imageUrl.replace('/wiki/Special:FilePath/', '/wiki/File:');
  }
  if (Number(wiki?.population) > 0) city.population = Number(wiki.population);
  const wikiArea = Number(wiki?.area);
  if (wikiArea > 0) city.area = wikiArea > 1_000_000 ? wikiArea / 1_000_000 : wikiArea;
  if (wiki?.website) city.website = String(wiki.website);
  if (wiki?.qid) city.wikidataId = `Q${wiki.qid}`;
  if (wiki?.qid && !city.sources.includes(`https://www.wikidata.org/wiki/Q${wiki.qid}`)) city.sources.push(`https://www.wikidata.org/wiki/Q${wiki.qid}`);
  if (wiki?.website && !city.sources.includes(String(wiki.website))) city.sources.push(String(wiki.website));
  if (localized) {
    const original = city.nameEn ?? city.name;
    city.name = trimAdminSuffix(localized);
    city.nameEn = original;
    const top = Object.entries(city.features)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([key]) => labels[key])
      .filter(Boolean);
    city.summary = `${city.name}的城市气质更偏向${top.slice(0, 3).join('、')}。这份画像把气候、地理、城市节奏与文化密度放在同一张坐标纸上，适合愿意从日常而不是景点认识一座城的人。`;
    city.highlights = top.map((label) => `${label}在这座城市的画像中较为突出`);
    if (!city.sources.includes('https://www.wikidata.org/')) city.sources.push('https://www.wikidata.org/');
  }
}

await fs.writeFile(path, JSON.stringify(cities, null, 2), 'utf8');
console.log(`已本地化 ${cities.filter((city) => names[city.id]).length} 个全球城市名`);
