import fs from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DATA_DIR = join(ROOT, 'src', 'data');
const WORK_DIR = join(ROOT, 'work', 'wiki-fallback');
const OUTPUT_GLOBAL = join(ROOT, 'scripts', 'wiki-extracts-global.json');
const OUTPUT_CHINA = join(ROOT, 'scripts', 'wiki-extracts-china.json');
const BATCH_SIZE = 45;
const RETRY_COUNT = 2;
const ENABLE_DUMP_FALLBACK = process.env.WIKI_DUMP_FALLBACK === '1';
const REQUEST_TIMEOUT_MS = 12_000;
const USER_AGENT = 'SoulmateCity/2.0 (personal static site; city data enrichment)';
const ZH_API = 'https://zh.wikipedia.org/w/api.php';
const EN_API = 'https://en.wikipedia.org/w/api.php';
const WIKIDATA_API = 'https://www.wikidata.org/w/api.php';
const DUMP_BASE = 'https://dumps.wikimedia.org';
const DUMP_FILES = {
  zh: {
    index: 'zhwiki-latest-pages-articles-multistream-index.txt.bz2',
    xml: 'zhwiki-latest-pages-articles-multistream.xml.bz2',
  },
  en: {
    index: 'enwiki-latest-pages-articles-multistream-index.txt.bz2',
    xml: 'enwiki-latest-pages-articles-multistream.xml.bz2',
  },
};

const sleep = (ms) => new Promise((resolvePromise) => setTimeout(resolvePromise, ms));

function pageUrl(language, title) {
  return `https://${language}.wikipedia.org/wiki/${encodeURIComponent(String(title).replaceAll(' ', '_'))}`;
}

function dedupe(values) {
  return [...new Set(values.filter(Boolean))];
}

function extractDescription(entity) {
  const descriptions = entity?.descriptions ?? {};
  for (const language of ['zh-hans', 'zh-cn', 'zh', 'en']) {
    const value = descriptions[language]?.value?.trim();
    if (value) return { description: value, language };
  }
  return { description: '', language: '' };
}

async function requestJson(url, label, timeoutMs = REQUEST_TIMEOUT_MS) {
  let lastError;
  for (let attempt = 0; attempt <= RETRY_COUNT; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);
      return await response.json();
    } catch (error) {
      lastError = error;
      if (attempt < RETRY_COUNT) {
        console.warn(`${label}失败，准备第 ${attempt + 1} 次重试：${error.message}`);
        await sleep(1200 * (attempt + 1));
      }
    }
  }
  console.warn(`${label}已重试两次，记录缺失：${lastError?.message ?? '未知错误'}`);
  return null;
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function run() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length || 1) }, run));
  return results;
}

function cityTitleCandidates(city) {
  const names = [city.name, city.nameEn].filter(Boolean);
  const variants = [...names];
  for (const name of names) {
    if (/市$/u.test(name)) variants.push(name.replace(/市$/u, ''));
    else if (/^[\u3400-\u9fff]/u.test(name)) variants.push(`${name}市`);
  }
  if (city.scope === 'cn-county' && city.admin) {
    const parent = city.admin.split(' / ').at(-1);
    if (parent) variants.push(`${city.name} (${parent})`);
  }
  if (city.scope === 'global' && city.country) variants.push(`${city.name} (${city.country})`);
  return dedupe(variants).slice(0, 4);
}

async function fetchWikidataMetadata(cities) {
  const qids = dedupe(cities.map((city) => city.wikidataId));
  if (qids.length === 0) return { metadata: new Map(), reason: '没有可用的 Wikidata QID' };

  const chunks = [];
  for (let start = 0; start < qids.length; start += 50) chunks.push(qids.slice(start, start + 50));
  const metadata = new Map();
  let failedBatches = 0;
  let consecutiveFailures = 0;
  let circuitOpen = false;

  await mapLimit(chunks, 1, async (batch, batchIndex) => {
    if (batchIndex > 0) await sleep(800);
    if (circuitOpen) {
      failedBatches += 1;
      return;
    }
    const url = `${WIKIDATA_API}?action=wbgetentities&format=json&formatversion=2&props=descriptions%7Csitelinks&languages=zh%7Czh-hans%7Czh-cn%7Cen&sitefilter=zhwiki%7Cenwiki&ids=${encodeURIComponent(batch.join('|'))}`;
    const payload = await requestJson(url, `Wikidata 元数据批次 ${batchIndex + 1}/${chunks.length}`, 6_000);
    if (!payload?.entities) {
      failedBatches += 1;
      consecutiveFailures += 1;
      if (consecutiveFailures >= 4) {
        circuitOpen = true;
        console.warn('Wikidata 连续 4 批失败，停止后续元数据请求并记录缺失');
      }
      return;
    }
    consecutiveFailures = 0;
    for (const [qid, entity] of Object.entries(payload.entities)) {
      const description = extractDescription(entity);
      metadata.set(qid, {
        qid,
        description: description.description,
        descriptionLanguage: description.language,
        zhTitle: entity.sitelinks?.zhwiki?.title ?? '',
        enTitle: entity.sitelinks?.enwiki?.title ?? '',
      });
    }
  });

  if (failedBatches === chunks.length) return { metadata, reason: 'Wikidata 元数据全部抓取失败' };
  return { metadata, reason: failedBatches ? `Wikidata 元数据有 ${failedBatches}/${chunks.length} 批缺失` : '' };
}

function createEntry(city, metadata) {
  const zhTitle = metadata?.zhTitle || city.name;
  const enTitle = metadata?.enTitle || city.nameEn || city.name;
  const englishOnly = city.scope === 'global' && !metadata?.zhTitle && Boolean(metadata?.enTitle);
  const title = englishOnly ? enTitle : zhTitle;
  const language = englishOnly ? 'en' : 'zh';
  return {
    cityId: city.id,
    name: city.name,
    qid: city.wikidataId ?? '',
    title,
    zhTitle,
    enTitle,
    language,
    extract: null,
    url: title ? pageUrl(language, title) : '',
    status: 'missing',
    extractSource: '',
    titleSource: metadata?.zhTitle ? 'wikidata-sitelink' : englishOnly ? 'wikidata-en-sitelink' : 'city-name',
    description: metadata?.description ?? '',
    descriptionLanguage: metadata?.descriptionLanguage ?? '',
    error: '',
  };
}

async function fetchWikipediaExtracts(entries, language) {
  const titleGroups = new Map();
  for (const entry of entries) {
    const title = language === 'zh' ? entry.zhTitle : entry.enTitle;
    if (!title) continue;
    const current = titleGroups.get(title) ?? [];
    current.push(entry);
    titleGroups.set(title, current);
  }
  const titleRecords = [...titleGroups.entries()].map(([title, owners]) => ({ title, owners }));
  const chunks = [];
  for (let start = 0; start < titleRecords.length; start += BATCH_SIZE) {
    chunks.push(titleRecords.slice(start, start + BATCH_SIZE));
  }

  const api = language === 'zh' ? ZH_API : EN_API;
  const probeTitle = titleRecords[0]?.title;
  if (probeTitle) {
    const probeUrl = `${api}?action=query&format=json&formatversion=2&prop=extracts&exintro=1&explaintext=1&redirects=1&titles=${encodeURIComponent(probeTitle)}`;
    const probe = await requestJson(probeUrl, `${language} Wikipedia 接口探测`);
    if (!probe) {
      for (const record of titleRecords) {
        for (const entry of record.owners) entry.error = 'Wikipedia API 不可达，未取得维基摘要';
      }
      return { apiAvailable: false, failedBatches: chunks.length };
    }
  }

  let failedBatches = 0;
  await mapLimit(chunks, 2, async (chunk, chunkIndex) => {
    const titles = chunk.map((record) => record.title).join('|');
    const url = `${api}?action=query&format=json&formatversion=2&prop=extracts&exintro=1&explaintext=1&redirects=1&maxlag=5&titles=${encodeURIComponent(titles)}`;
    const payload = await requestJson(url, `${language} Wikipedia 摘要批次 ${chunkIndex + 1}/${chunks.length}`);
    if (!payload?.query) {
      failedBatches += 1;
      for (const record of chunk) {
        for (const entry of record.owners) entry.error = '摘要批次失败，记录缺失';
      }
      return;
    }

    const normalized = new Map((payload.query.normalized ?? []).map((item) => [item.from, item.to]));
    const redirects = new Map((payload.query.redirects ?? []).map((item) => [item.from, item.to]));
    const resolveTitle = (title) => {
      let current = normalized.get(title) ?? title;
      for (let step = 0; step < 6; step += 1) {
        const next = redirects.get(current);
        if (!next || next === current) break;
        current = next;
      }
      return current;
    };
    const pages = new Map((payload.query.pages ?? []).map((page) => [page.title, page]));

    for (const record of chunk) {
      const finalTitle = resolveTitle(record.title);
      const page = pages.get(finalTitle) ?? pages.get(record.title);
      const extract = page?.extract?.trim();
      for (const entry of record.owners) {
        if (extract) {
          entry.title = page.title;
          entry.language = language;
          entry.extract = extract;
          entry.url = pageUrl(language, page.title);
          entry.status = 'ok';
          entry.extractSource = `wikipedia-api-${language}`;
          entry.error = '';
        } else {
          entry.error = page?.missing ? '页面不存在' : '页面没有可用摘要';
        }
      }
    }
  });
  return { apiAvailable: true, failedBatches };
}

async function downloadFile(url, destination, minimumBytes) {
  try {
    const stat = await fs.stat(destination);
    if (stat.size >= minimumBytes) return;
  } catch {}

  await fs.mkdir(dirname(destination), { recursive: true });
  const temporary = `${destination}.tmp`;
  let lastError;
  for (let attempt = 0; attempt <= RETRY_COUNT; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(180_000),
      });
      if (!response.ok || !response.body) throw new Error(`HTTP ${response.status} ${response.statusText}`);
      await pipeline(Readable.fromWeb(response.body), createWriteStream(temporary));
      const stat = await fs.stat(temporary);
      if (stat.size < minimumBytes) throw new Error(`文件过小：${stat.size} 字节`);
      await fs.rename(temporary, destination);
      return;
    } catch (error) {
      lastError = error;
      await fs.rm(temporary, { force: true });
      if (attempt < RETRY_COUNT) {
        console.warn(`下载 ${url} 失败，准备重试：${error.message}`);
        await sleep(1500 * (attempt + 1));
      }
    }
  }
  throw new Error(`下载失败，已重试两次：${lastError?.message ?? '未知错误'}`);
}

const PYTHON_FALLBACK = String.raw`
import bz2
import html
import json
import os
import re
import sys
import time
import urllib.request

input_path, output_path, index_path, xml_url, language = sys.argv[1:6]
with open(input_path, 'r', encoding='utf-8') as handle:
    payload = json.load(handle)
entries = payload.get('entries', [])
title_to_entries = {}
for entry in entries:
    for rank, title in enumerate(entry.get('titles', [])[:4]):
        title_to_entries.setdefault(title, []).append((entry['cityId'], rank))

matched = {}
all_offsets = []
last_offset = None
with bz2.open(index_path, 'rt', encoding='utf-8', errors='replace') as handle:
    for line in handle:
        parts = line.rstrip('\n').split(':', 2)
        if len(parts) != 3:
            continue
        offset = int(parts[0])
        if offset != last_offset:
            all_offsets.append(offset)
            last_offset = offset
        title = parts[2]
        if title in title_to_entries:
            for city_id, rank in title_to_entries[title]:
                matched.setdefault(offset, []).append({
                    'cityId': city_id,
                    'rank': rank,
                    'pageId': parts[1],
                    'title': title,
                })

offsets = sorted(matched)
offset_positions = {offset: index for index, offset in enumerate(all_offsets)}
result = {}

def remove_balanced_templates(text):
    output = []
    depth = 0
    index = 0
    while index < len(text):
        if text.startswith('{{', index):
            depth += 1
            index += 2
            continue
        if text.startswith('}}', index) and depth:
            depth -= 1
            index += 2
            continue
        if depth == 0:
            output.append(text[index])
        index += 1
    return ''.join(output)

def clean_wikitext(text):
    text = html.unescape(text)
    text = re.sub(r'<!--.*?-->', '', text, flags=re.S)
    text = re.sub(r'<ref[^>]*>.*?</ref>', '', text, flags=re.S | re.I)
    text = re.sub(r'<ref[^>]*/\s*>', '', text, flags=re.I)
    text = re.sub(r'<(gallery|math|score|timeline|mapframe).*?</\1>', '', text, flags=re.S | re.I)
    text = re.sub(r'\{\|.*?\|\}', '', text, flags=re.S)
    text = remove_balanced_templates(text)
    text = re.sub(r'\[\[(?:File|Image|文件|图像|分類|分类):[^\]]*\]\]', '', text, flags=re.I)
    text = re.sub(r'\[\[(?:[^|\]]+\|)?([^\]]+)\]\]', r'\1', text)
    text = re.sub(r'\[https?://[^\s\]]+\s*([^\]]*)\]', r'\1', text)
    text = re.sub(r"'{2,5}", '', text)
    text = re.sub(r'^=+\s*(.*?)\s*=+\s*$', r'\1', text, flags=re.M)
    text = re.sub(r'<[^>]+>', '', text)
    text = re.sub(r'^[|!].*$', '', text, flags=re.M)
    text = re.sub(r'\n{2,}', '\n', text)
    text = re.sub(r'[ \t]{2,}', ' ', text)
    return text.strip()

def lead_summary(wikitext):
    text = clean_wikitext(wikitext)
    heading = re.search(r'\n==[^=]', text)
    if heading:
        text = text[:heading.start()]
    text = re.sub(r'\s+', ' ', text).strip()
    if len(text) < 35:
        return ''
    pieces = re.split(r'(?<=[。！？.!?])\s*', text)
    summary = ''
    for piece in pieces:
        if not piece:
            continue
        if len(summary) + len(piece) > 520 and summary:
            break
        summary += piece
        if len(summary) >= 220:
            break
    return summary[:600].strip()

def download_range(offset, end):
    request = urllib.request.Request(
        xml_url,
        headers={
            'Range': f'bytes={offset}-{end}',
            'User-Agent': 'SoulmateCity/2.0 (personal static site; city data enrichment)',
        },
    )
    last_error = None
    for attempt in range(3):
        try:
            with urllib.request.urlopen(request, timeout=120) as response:
                return response.read()
        except Exception as error:
            last_error = error
            if attempt < 2:
                time.sleep(1.5 * (attempt + 1))
    raise last_error

print(f'{language} 转储回退：匹配 {len(offsets)} 个压缩块，目标 {len(entries)} 条', flush=True)
for number, offset in enumerate(offsets, 1):
    position = offset_positions[offset]
    end = all_offsets[position + 1] - 1 if position + 1 < len(all_offsets) else offset
    try:
        compressed = download_range(offset, end)
        decompressor = bz2.BZ2Decompressor()
        raw = decompressor.decompress(compressed)
        xml = raw.decode('utf-8', errors='replace')
    except Exception as error:
        print(f'{language} 块 {offset} 读取失败：{error}', flush=True)
        continue

    for target in matched[offset]:
        pattern = re.compile(r'<page>\s*<title>' + re.escape(target['title']) + r'</title>(.*?)</page>', re.S)
        page = pattern.search(xml)
        if not page:
            continue
        text_match = re.search(r'<text[^>]*>(.*?)</text>', page.group(1), re.S)
        if not text_match:
            continue
        extract = lead_summary(text_match.group(1))
        if not extract:
            continue
        current = result.get(target['cityId'])
        if current is None or target['rank'] < current['rank']:
            result[target['cityId']] = {
                'rank': target['rank'],
                'title': target['title'],
                'pageId': target['pageId'],
                'extract': extract,
                'language': language,
            }
    if number % 20 == 0 or number == len(offsets):
        print(f'{language} 转储回退进度 {number}/{len(offsets)}', flush=True)

with open(output_path, 'w', encoding='utf-8') as handle:
    json.dump(result, handle, ensure_ascii=False, indent=2)
print(f'{language} 转储回退命中 {len(result)}/{len(entries)}', flush=True)
`;

async function runDumpFallback(entries, language) {
  if (entries.length === 0) return { hit: 0, reason: '' };
  const dump = DUMP_FILES[language];
  await fs.mkdir(WORK_DIR, { recursive: true });
  const indexPath = join(WORK_DIR, dump.index);
  const xmlUrl = `${DUMP_BASE}/${language}wiki/latest/${dump.xml}`;
  try {
    await downloadFile(`${DUMP_BASE}/${language}wiki/latest/${dump.index}`, indexPath, language === 'zh' ? 1_000_000 : 20_000_000);
  } catch (error) {
    return { hit: 0, reason: error.message };
  }

  const targets = entries.map((entry) => {
    const preferred = language === 'zh' ? [entry.zhTitle] : [entry.enTitle];
    const candidates = dedupe([...preferred, ...(entry.fallbackTitles ?? [])]);
    return { cityId: entry.cityId, titles: candidates };
  }).filter((entry) => entry.titles.length > 0);
  const inputPath = join(WORK_DIR, `${language}-targets.json`);
  const outputPath = join(WORK_DIR, `${language}-extracts.json`);
  await fs.writeFile(inputPath, JSON.stringify({ entries: targets }, null, 2), 'utf8');

  try {
    execFileSync('python', ['-c', PYTHON_FALLBACK, inputPath, outputPath, indexPath, xmlUrl, language], {
      stdio: 'inherit',
      maxBuffer: 20 * 1024 * 1024,
    });
  } catch (error) {
    return { hit: 0, reason: `Python 转储解析失败：${error.message}` };
  }

  const extracted = JSON.parse(await fs.readFile(outputPath, 'utf8'));
  let hit = 0;
  for (const entry of entries) {
    const item = extracted[entry.cityId];
    if (!item) continue;
    entry.title = item.title;
    entry.language = language;
    entry.extract = item.extract;
    entry.url = pageUrl(language, item.title);
    entry.status = 'ok';
    entry.extractSource = `wikipedia-dump-${language}`;
    entry.pageId = item.pageId;
    entry.error = '';
    hit += 1;
  }
  return { hit, reason: '' };
}

function buildCache(scope, entries, details) {
  const withExtract = entries.filter((entry) => entry.status === 'ok');
  const chinese = withExtract.filter((entry) => entry.language === 'zh');
  const english = withExtract.filter((entry) => entry.language === 'en');
  const descriptions = entries.filter((entry) => entry.description);
  const usable = entries.filter((entry) => entry.status === 'ok' || entry.description);
  return {
    generatedAt: new Date().toISOString(),
    scope,
    api: {
      wikidata: `${WIKIDATA_API}?action=wbgetentities&props=descriptions|sitelinks`,
      wikipedia: {
        zh: `${ZH_API}?action=query&prop=extracts&exintro=1&explaintext=1&redirects=1`,
        en: `${EN_API}?action=query&prop=extracts&exintro=1&explaintext=1&redirects=1`,
      },
      batchSize: BATCH_SIZE,
      maxRetries: RETRY_COUNT,
    },
    stats: {
      cities: entries.length,
      withExtract: withExtract.length,
      chineseExtracts: chinese.length,
      englishExtracts: english.length,
      withDescription: descriptions.length,
      withUsableContent: usable.length,
      contentCoverage: entries.length ? Number((usable.length / entries.length).toFixed(4)) : 0,
      missing: entries.length - withExtract.length,
      coverage: entries.length ? Number((withExtract.length / entries.length).toFixed(4)) : 0,
    },
    details,
    entries: Object.fromEntries(entries.map((entry) => [entry.cityId, entry])),
    missing: entries.filter((entry) => entry.status !== 'ok').map((entry) => ({
      cityId: entry.cityId,
      qid: entry.qid,
      title: entry.title,
      language: entry.language,
      url: entry.url,
      reason: entry.error || '未取得摘要',
    })),
  };
}

async function processGroup(label, cities, outputPath) {
  console.log(`开始处理 ${label}：${cities.length} 个候选`);
  const metadataResult = await fetchWikidataMetadata(cities);
  const entries = cities.map((city) => createEntry(city, metadataResult.metadata.get(city.wikidataId)));
  for (const entry of entries) entry.fallbackTitles = cityTitleCandidates(cities.find((city) => city.id === entry.cityId));

  const zhApi = await fetchWikipediaExtracts(entries, 'zh');
  const zhDump = ENABLE_DUMP_FALLBACK
    ? await runDumpFallback(entries.filter((entry) => entry.status !== 'ok'), 'zh')
    : { hit: 0, reason: '未启用（避免大规模转储下载）' };

  let enApi = { apiAvailable: false, failedBatches: 0 };
  let enDump = { hit: 0, reason: '无需英文回退' };
  if (label === '全球城市') {
    const globalMissing = entries.filter((entry) => entry.status !== 'ok');
    const englishEntries = globalMissing.map((entry) => {
      entry.fallbackTitles = dedupe([entry.enTitle, entry.name, ...(entry.fallbackTitles ?? [])]).slice(0, 4);
      return entry;
    });
    enApi = await fetchWikipediaExtracts(englishEntries, 'en');
    const englishDumpEntries = englishEntries.filter((entry) => entry.status !== 'ok');
    enDump = ENABLE_DUMP_FALLBACK ? await runDumpFallback(englishDumpEntries, 'en') : { hit: 0, reason: '未启用（避免大规模转储下载）' };
  }

  const details = {
    wikidata: metadataResult.reason || '完成',
    wikipediaZhApi: zhApi.apiAvailable ? '完成' : '不可用，已记录缺失',
    wikipediaEnApi: label === '全球城市' ? (enApi.apiAvailable ? '完成' : '不可用，已记录缺失') : '不适用',
    zhDumpFallback: zhDump.reason || `命中 ${zhDump.hit} 条`,
    enDumpFallback: label === '全球城市' ? (enDump.reason || `命中 ${enDump.hit} 条`) : '不适用',
  };
  let previous = null;
  try {
    previous = JSON.parse(await fs.readFile(outputPath, 'utf8'));
  } catch {}
  if (previous?.entries) {
    let reused = 0;
    for (const entry of entries) {
      const old = previous.entries[entry.cityId];
      if (!old) continue;
      if (!entry.description && old.description) {
        entry.description = old.description;
        entry.descriptionLanguage = old.descriptionLanguage ?? '';
      }
      if (!entry.extract && old.extract) {
        entry.title = old.title;
        entry.zhTitle = old.zhTitle || entry.zhTitle;
        entry.enTitle = old.enTitle || entry.enTitle;
        entry.language = old.language;
        entry.extract = old.extract;
        entry.url = old.url;
        entry.status = 'ok';
        entry.extractSource = old.extractSource;
        entry.error = '';
        reused += 1;
      } else if (!entry.status || entry.status !== 'ok') {
        entry.title = old.title || entry.title;
        entry.zhTitle = old.zhTitle || entry.zhTitle;
        entry.enTitle = old.enTitle || entry.enTitle;
        entry.language = old.language || entry.language;
        entry.url = old.url || entry.url;
        entry.titleSource = old.titleSource || entry.titleSource;
      }
    }
    if (reused > 0) details.previousCache = `复用上次摘要 ${reused} 条`;
    if (previous.stats?.withDescription > 0 && metadataResult.reason) details.wikidata = `${metadataResult.reason}；沿用历史缓存描述 ${previous.stats.withDescription} 条`;
  }

  const cache = buildCache(label === '全球城市' ? 'global' : 'china-three-levels', entries, details);
  await fs.writeFile(outputPath, `${JSON.stringify(cache, null, 2)}\n`, 'utf8');
  console.log(`${label}摘要缓存完成：${cache.stats.withExtract}/${cache.stats.cities}`);
  return cache;
}

async function main() {
  const [globalCities, provinceCities, prefectureCities, countyCities] = await Promise.all([
    fs.readFile(join(DATA_DIR, 'cities.global.json'), 'utf8').then(JSON.parse),
    fs.readFile(join(DATA_DIR, 'cities.cn-province.json'), 'utf8').then(JSON.parse),
    fs.readFile(join(DATA_DIR, 'cities.cn-prefecture.json'), 'utf8').then(JSON.parse),
    fs.readFile(join(DATA_DIR, 'cities.cn-county.json'), 'utf8').then(JSON.parse),
  ]);
  const globalCache = await processGroup('全球城市', globalCities, OUTPUT_GLOBAL);
  const chinaCache = await processGroup('中国三级城市', [...provinceCities, ...prefectureCities, ...countyCities], OUTPUT_CHINA);
  console.log(`全球摘要覆盖：${globalCache.stats.withExtract}/${globalCache.stats.cities}`);
  console.log(`中国摘要覆盖：${chinaCache.stats.withExtract}/${chinaCache.stats.cities}`);
}

main().catch((error) => {
  console.error(`维基摘要抓取失败：${error.stack || error.message}`);
  process.exitCode = 1;
});











