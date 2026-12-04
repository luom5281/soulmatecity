import fs from 'node:fs/promises';
import path from 'node:path';

const BASE = 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@master/geojson';
const TARGET = 'work/data/raw';
const FILES = [
  'ne_50m_land.geojson',
  'ne_50m_lakes.geojson',
  'ne_50m_rivers_lake_centerlines.geojson',
];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

await fs.mkdir(TARGET, { recursive: true });
for (const file of FILES) {
  const output = path.join(TARGET, file);
  try {
    await fs.access(output);
    console.log(`已存在 ${file}`);
    continue;
  } catch {}
  let payload;
  let lastError;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await fetch(`${BASE}/${file}`, { signal: AbortSignal.timeout(120_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      payload = Buffer.from(await response.arrayBuffer());
      break;
    } catch (error) {
      lastError = error;
      if (attempt < 2) await sleep(800);
    }
  }
  if (!payload) throw new Error(`${file} 下载失败：${lastError?.message ?? '未知错误'}`);
  await fs.writeFile(output, payload);
  console.log(`已下载 ${file} (${payload.length} bytes)`);
}
