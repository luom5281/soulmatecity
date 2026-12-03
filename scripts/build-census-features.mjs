import { readFile, writeFile } from 'node:fs/promises';

function parseCsvLine(line) {
  const values = [];
  let value = '';
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (char === '"') {
      if (quoted && line[index + 1] === '"') {
        value += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === ',' && !quoted) {
      values.push(value);
      value = '';
    } else {
      value += char;
    }
  }
  values.push(value);
  return values;
}

async function parseCsv(path) {
  const text = await readFile(path, 'utf8');
  const lines = text.split(/\r?\n/).filter(Boolean);
  const header = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return Object.fromEntries(header.map((key, index) => [key, values[index] ?? '']));
  });
}

const num = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

const countyRows = await parseCsv('work/census_county.csv');
const cityRows = await parseCsv('work/census_city.csv');
const output = { source: 'leiii/census census_county_2010-2020_v1.csv + census_city_2010-2020_v1.csv', counties: {}, cities: {} };

for (const row of countyRows) {
  const population2020 = num(row.popu_2020);
  const population2010 = num(row.popu_2010);
  if (!row.county_code || !population2020) continue;
  output.counties[`cn-county-${row.county_code}`] = {
    population2020,
    population2010,
    growthRate: population2010 ? population2020 / population2010 - 1 : undefined,
    householdSize: num(row.household_2020),
    childShare: num(row.age_0_14_2020),
    workingAgeShare: num(row.age_15_59_2020),
    olderShare: num(row.age_60_2020),
    maleFemaleRatio: num(row.male_female_2020),
  };
}
for (const row of cityRows) {
  const population2020 = num(row.popu_2020);
  const population2010 = num(row.popu_2010);
  if (!row.city_code || !population2020) continue;
  const urban = num(row.popu_urban_2020);
  output.cities[`cn-prefecture-${row.city_code.slice(0, 4)}`] = {
    population2020,
    population2010,
    growthRate: population2010 ? population2020 / population2010 - 1 : undefined,
    householdSize: num(row.household_2020),
    childShare: num(row.age_0_14_2020),
    workingAgeShare: num(row.age_15_59_2020),
    olderShare: num(row.age_60_2020),
    maleFemaleRatio: num(row.male_female_2020),
    urbanShare: urban ? urban / population2020 : undefined,
  };
}
await writeFile('scripts/census-features.json', `${JSON.stringify(output, null, 2)}\n`, 'utf8');
console.log(`county=${Object.keys(output.counties).length} city=${Object.keys(output.cities).length}`);
