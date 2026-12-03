import fs from 'node:fs/promises';

const FILE='src/data/cities.cn-county.json';
const KEYS=['heritage','museumScene','performingArts','traditionalArchitecture','marketCulture','cafeCulture','nightMarketCulture','manufacturingEconomy','agricultureEconomy','resourceEconomy','portEconomy','natureAccess','water','hillTown','mountain','coastal','modernDistrict','walkability'];
const cities=JSON.parse(await fs.readFile(FILE,'utf8'));
const median=(values)=>{const sorted=[...values].sort((a,b)=>a-b);const middle=Math.floor(sorted.length/2);return sorted.length%2?sorted[middle]:(sorted[middle-1]+sorted[middle])/2};
const groups=new Map();
for(const city of cities){const parent=String(city.admin||'').split(' / ').at(-1);const list=groups.get(parent)||[];list.push(city);groups.set(parent,list)}
for(const city of cities){const parent=String(city.admin||'').split(' / ').at(-1);const siblings=groups.get(parent)||[city];const profile={};let uniqueness=0;for(const key of KEYS){const localMedian=median(siblings.map((item)=>item.features[key]));const residual=Number((city.features[key]-localMedian).toFixed(3));profile[key]=residual;uniqueness+=Math.abs(residual)}profile.uniqueness=Number((uniqueness/KEYS.length).toFixed(3));city.localProfile=profile}
await fs.writeFile(FILE,`${JSON.stringify(cities,null,2)}\n`,'utf8');
console.log(JSON.stringify({cities:cities.length,groups:groups.size,averageUniqueness:Number((cities.reduce((sum,city)=>sum+city.localProfile.uniqueness,0)/cities.length).toFixed(3)),output:FILE},null,2));
