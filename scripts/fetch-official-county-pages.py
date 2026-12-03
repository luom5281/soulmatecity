#!/usr/bin/env python3
"""抓取县级政府官网的县情、历史、产业与文旅公开页面。

只在本地生成研究快照；网站只展示短摘要、提取后的特征和来源链接，
不复制整篇政府文章。脚本支持断点续跑、限速重试和覆盖统计。
"""

from __future__ import annotations

import argparse
import concurrent.futures
import hashlib
import json
import re
import ssl
import sys
import threading
import time
import urllib.parse
import warnings
from pathlib import Path

import requests
from bs4 import BeautifulSoup

warnings.filterwarnings("ignore", category=requests.packages.urllib3.exceptions.InsecureRequestWarning)

ROOT = Path(__file__).resolve().parents[1]
CITY_FILE = ROOT / "src" / "data" / "cities.cn-county.json"
RAW_OUTPUT = ROOT / "work" / "data" / "official-county-pages.json"
FACT_OUTPUT = ROOT / "scripts" / "official-county-facts.json"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9",
}

# 县情页面链接通常集中在这些栏目。先找稳定栏目，再避开新闻和办事页面。
HIGH_LINK_TERMS = (
    "县情概况", "市情概况", "区情概况", "基本县情", "基本市情", "基本区情",
    "走进", "概况", "城市概况", "自然地理", "历史沿革", "历史文化",
    "文化旅游", "经济发展", "产业概况", "资源禀赋",
)
MID_LINK_TERMS = (
    "地理", "历史", "文化", "经济", "产业", "旅游", "资源", "名城", "名片",
)
LOW_LINK_TERMS = ("魅力", "印象", "宜居", "投资", "招商")
NEGATIVE_LINK_TERMS = (
    "招聘", "招标", "采购", "公告", "公示", "新闻", "动态", "会议", "领导",
    "政策", "解读", "政务服务", "办事", "互动", "专题", "视频", "微博",
)

CATEGORY_TERMS = {
    "nature": (
        "山地", "丘陵", "平原", "高原", "盆地", "河谷", "峡谷", "海岸", "沿海",
        "岛屿", "湖泊", "河流", "水系", "森林", "湿地", "草原", "沙漠", "气候",
        "季风", "降水", "气温", "日照", "海拔", "矿产", "温泉", "溶洞",
    ),
    "history": (
        "历史", "建县", "置县", "古城", "遗址", "文物", "城墙", "古镇", "古村",
        "名人", "故居", "革命", "红色", "非遗", "非物质文化遗产", "千年",
    ),
    "culture": (
        "文化", "民俗", "节庆", "戏曲", "民歌", "方言", "饮食", "美食", "民族",
        "客家", "侨乡", "宗教", "寺", "庙", "书院", "传统村落",
    ),
    "economy": (
        "产业", "工业", "制造业", "农业", "粮食", "茶叶", "水果", "矿产", "能源",
        "煤炭", "石油", "化工", "纺织", "电子", "装备制造", "开发区", "高新区",
        "产业园", "电商", "物流", "港口", "口岸", "外贸", "旅游收入",
    ),
    "urban": (
        "城区", "建成区", "城市", "新区", "交通", "铁路", "高铁", "高速", "机场",
        "港口", "公园", "绿地", "广场", "步行", "公交", "轨道", "桥梁",
    ),
    "governance": (
        "生态", "环保", "规划", "保护", "文明城市", "森林城市", "卫生城市",
        "绿色发展", "低碳", "治理", "宜居", "海绵城市", "河长制",
    ),
    "tourism": (
        "景区", "A级", "旅游", "名胜", "古镇", "古城", "温泉", "度假", "民宿",
        "游客", "观光", "打卡", "文化遗产", "世界遗产", "国家级",
    ),
}

CATEGORY_LABELS = {
    "nature": "自然地理",
    "history": "历史沿革",
    "culture": "人文风俗",
    "economy": "产业经济",
    "urban": "城市与交通",
    "governance": "生态治理",
    "tourism": "文旅资源",
}

BASE_HOST_SUFFIXES = (".gov.cn", ".gov", ".cn")


def clean_text(value: str) -> str:
    value = value.replace("\u200b", "").replace("\xa0", " ")
    value = re.sub(r"\s+", " ", value)
    return value.strip()


def host_allowed(candidate_url: str, base_url: str) -> bool:
    try:
        candidate = urllib.parse.urlparse(candidate_url)
        base = urllib.parse.urlparse(base_url)
    except ValueError:
        return False
    if candidate.scheme not in ("http", "https") or not candidate.hostname:
        return False
    candidate_host = candidate.hostname.lower()
    base_host = (base.hostname or "").lower()
    if candidate_host == base_host:
        return True
    # 允许同一政府主站的不同子域，拒绝跳到微信、商业媒体等外站。
    for suffix in BASE_HOST_SUFFIXES:
        if base_host.endswith(suffix) and candidate_host.endswith(suffix):
            base_root = base_host.split(".")[-3:] if suffix == ".gov.cn" else base_host.split(".")[-2:]
            candidate_root = candidate_host.split(".")[-3:] if suffix == ".gov.cn" else candidate_host.split(".")[-2:]
            return base_root == candidate_root
    return False


def link_score(label: str, href: str) -> int:
    text = f"{label} {urllib.parse.unquote(href)}"
    if any(term in text for term in NEGATIVE_LINK_TERMS):
        return 0
    score = 0
    # 县情栏目通常是短标题和目录页；带完整新闻标题、年份日期的链接需要降权。
    if len(label) > 28 or any(term in label for term in ("关于", "通知", "公告", "批复", "实施方案", "解读")):
        score -= 90
    if re.search(r"/20\d{2}[-/]?\d{2}", href):
        score -= 75
    if re.search(r"/t20\d{6}_", href):
        score -= 35
    for term in HIGH_LINK_TERMS:
        if term in text:
            score = max(score, 100 + len(term))
    for term in MID_LINK_TERMS:
        if term in text:
            score = max(score, 60 + len(term))
    for term in LOW_LINK_TERMS:
        if term in text:
            score = max(score, 35 + len(term))
    if re.search(r"/(?:xqgk|sqgk|zjjz|zjdz|zjly|zjsy|zjxs|about|overview|intro|gaikuang)", text, re.I):
        score += 35
    if href.rstrip("/").split("/")[-1].lower() in ("index.html", "index.shtml", "index.htm", ""):
        score += 20
    return score


def extract_main_text(soup: BeautifulSoup) -> str:
    for tag in soup(["script", "style", "noscript", "svg", "nav", "footer", "header", "form"]):
        tag.decompose()
    selectors = (
        "article", ".TRS_Editor", ".article-content", ".article_content", ".content",
        "#content", "#zoom", ".view", ".main-content", ".main_content", ".detail",
        ".news_content", ".text", "main",
    )
    blocks: list[str] = []
    for selector in selectors:
        for node in soup.select(selector):
            for paragraph in node.select("p, div, span"):
                text = clean_text(paragraph.get_text(" ", strip=True))
                if 25 <= len(text) <= 800 and not re.fullmatch(r"[\d\s./%-]+", text):
                    blocks.append(text)
            if len(" ".join(blocks)) > 5000:
                break
        if len(" ".join(blocks)) >= 180:
            break
    if len(" ".join(blocks)) < 180:
        for paragraph in soup.select("p"):
            text = clean_text(paragraph.get_text(" ", strip=True))
            if 25 <= len(text) <= 800:
                blocks.append(text)
    unique: list[str] = []
    seen: set[str] = set()
    for block in blocks:
        key = re.sub(r"[\W_]+", "", block)
        if key in seen:
            continue
        seen.add(key)
        unique.append(block)
    return " ".join(unique)[:7000]


def split_sentences(text: str) -> list[str]:
    parts = re.split(r"(?<=[。！？；])", text)
    return [clean_text(part) for part in parts if 20 <= len(clean_text(part)) <= 450]


def extract_category_snippets(text: str, city_name: str) -> dict[str, list[str]]:
    sentences = split_sentences(text)
    output: dict[str, list[str]] = {}
    for category, terms in CATEGORY_TERMS.items():
        ranked: list[tuple[int, int, str]] = []
        for index, sentence in enumerate(sentences):
            hits = sum(1 for term in terms if term in sentence)
            city_bonus = 2 if city_name and city_name in sentence else 0
            if hits:
                ranked.append((hits + city_bonus, -index, sentence))
        ranked.sort(reverse=True)
        snippets: list[str] = []
        seen: set[str] = set()
        for _, _, sentence in ranked:
            key = sentence[:48]
            if key in seen:
                continue
            seen.add(key)
            snippets.append(sentence[:360])
            if len(snippets) >= 3:
                break
        if snippets:
            output[category] = snippets
    return output


def fetch_html(session: requests.Session, url: str) -> tuple[str | None, str, int | None, str]:
    schemes = [url]
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme == "https":
        schemes.append(urllib.parse.urlunparse(parsed._replace(scheme="http")))
    elif parsed.scheme == "http":
        schemes.append(urllib.parse.urlunparse(parsed._replace(scheme="https")))
    last_error = ""
    for attempt in range(2):
        for candidate in schemes:
            try:
                response = session.get(candidate, headers=HEADERS, timeout=(8, 18), allow_redirects=True, verify=False)
                if response.status_code >= 400:
                    last_error = f"HTTP {response.status_code}"
                    continue
                content_type = response.headers.get("content-type", "")
                if "html" not in content_type.lower() and "<html" not in response.text[:500].lower():
                    last_error = f"非 HTML：{content_type}"
                    continue
                if response.apparent_encoding:
                    response.encoding = response.apparent_encoding
                return response.text, response.url, response.status_code, ""
            except Exception as error:  # noqa: BLE001
                last_error = str(error)[:180]
        if attempt == 0:
            time.sleep(0.25)
    return None, url, None, last_error or "页面不可达"


def extract_links(html: str, final_url: str) -> list[tuple[int, str, str]]:
    soup = BeautifulSoup(html, "lxml")
    found: dict[str, tuple[int, str, str]] = {}
    for anchor in soup.select("a[href]"):
        href = anchor.get("href", "").strip()
        label = clean_text(anchor.get_text(" ", strip=True))
        if not href or href.startswith(("javascript:", "mailto:", "tel:", "#")):
            continue
        absolute = urllib.parse.urljoin(final_url, href)
        absolute, _ = urllib.parse.urldefrag(absolute)
        if not host_allowed(absolute, final_url):
            continue
        score = link_score(label, absolute)
        if score <= 0:
            continue
        old = found.get(absolute)
        if old is None or score > old[0]:
            found[absolute] = (score, label, absolute)
    return sorted(found.values(), reverse=True)


def summarize_page(html: str, final_url: str, city_name: str) -> dict:
    soup = BeautifulSoup(html, "lxml")
    title_node = soup.select_one("title")
    title = clean_text(title_node.get_text(" ", strip=True)) if title_node else ""
    meta_node = soup.select_one('meta[name="description"], meta[name="Description"], meta[property="og:description"]')
    meta = clean_text(meta_node.get("content", "")) if meta_node else ""
    body = extract_main_text(soup)
    text = clean_text(f"{meta} {body}")
    snippets = extract_category_snippets(text, city_name)
    matched_terms = sorted({term for terms in CATEGORY_TERMS.values() for term in terms if term in text})
    excerpt = ""
    for category in ("nature", "history", "culture", "economy", "tourism", "urban", "governance"):
        if snippets.get(category):
            excerpt = snippets[category][0]
            break
    return {
        "url": final_url,
        "title": title[:180],
        "excerpt": excerpt[:420],
        "categorySnippets": snippets,
        "matchedTerms": matched_terms[:80],
        "charCount": len(text),
        "textHash": hashlib.sha1(text.encode("utf-8")).hexdigest() if text else "",
        "_text": text,
    }


def fetch_city(city: dict) -> dict:
    base = {"cityId": city["id"], "name": city["name"], "website": city.get("website", "")}
    if not city.get("website"):
        return {**base, "status": "missing-website", "pages": [], "error": "Wikidata 未提供官网"}
    session = requests.Session()
    session.trust_env = False
    html, final_url, status, error = fetch_html(session, city["website"])
    if not html:
        return {**base, "status": "unreachable", "pages": [], "error": error}
    homepage = summarize_page(html, final_url, city["name"])
    pages = [homepage]
    links = extract_links(html, final_url)
    fetched_urls = {homepage["url"]}
    for _, label, link in links:
        if len(pages) >= 4:
            break
        if link in fetched_urls:
            continue
        linked_html, linked_final, _, _ = fetch_html(session, link)
        if not linked_html:
            continue
        fetched_urls.add(linked_final)
        page = summarize_page(linked_html, linked_final, city["name"])
        page["anchorLabel"] = label
        pages.append(page)
        if sum(len(page.get("_text", "")) for page in pages) >= 5000:
            break
    usable = [page for page in pages if page["charCount"] >= 180]
    return {
        **base,
        "status": "ok" if usable else "no-usable-text",
        "httpStatus": status,
        "pages": pages,
        "error": "" if usable else "页面可访问，但未提取到可用县情正文",
    }


def public_record(record: dict) -> dict:
    pages = []
    for page in record.get("pages", []):
        page = dict(page)
        page.pop("_text", None)
        pages.append(page)
    return {**record, "pages": pages}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int, default=0, help="仅处理前 N 个县级单位，用于快速验证")
    parser.add_argument("--workers", type=int, default=10, help="并发数")
    parser.add_argument("--reset", action="store_true", help="忽略断点重新抓取")
    args = parser.parse_args()

    cities = json.loads(CITY_FILE.read_text(encoding="utf-8"))
    if args.limit:
        cities = cities[: args.limit]
    RAW_OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    existing: dict[str, dict] = {}
    if RAW_OUTPUT.exists() and not args.reset:
        previous = json.loads(RAW_OUTPUT.read_text(encoding="utf-8"))
        existing = {record["cityId"]: record for record in previous.get("records", [])}
    records: list[dict] = []
    lock = threading.Lock()
    completed = 0
    started = time.time()

    print(f"开始抓取 {len(cities)} 个县级单位，并发 {args.workers}", flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as executor:
        future_map = {}
        for city in cities:
            old = existing.get(city["id"])
            if old and old.get("status") in ("ok", "no-usable-text", "missing-website"):
                records.append(old)
                completed += 1
                continue
            future_map[executor.submit(fetch_city, city)] = city
        for future in concurrent.futures.as_completed(future_map):
            city = future_map[future]
            try:
                record = future.result()
            except Exception as error:  # noqa: BLE001
                record = {
                    "cityId": city["id"], "name": city["name"], "website": city.get("website", ""),
                    "status": "error", "pages": [], "error": str(error)[:200],
                }
            records.append(record)
            completed += 1
            if completed % 25 == 0 or completed == len(cities):
                records_by_id = {item["cityId"]: item for item in records + list(existing.values())}
                ordered = [records_by_id[city["id"]] for city in cities if city["id"] in records_by_id]
                snapshot = {
                    "generatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                    "source": "县级人民政府官网公开县情、历史、文旅、产业与地理栏目",
                    "records": [public_record(item) for item in ordered],
                }
                RAW_OUTPUT.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2), encoding="utf-8")
                elapsed = time.time() - started
                print(f"进度 {completed}/{len(cities)}，用时 {elapsed:.0f}s", flush=True)

    records_by_id = {item["cityId"]: item for item in records + list(existing.values())}
    ordered = [records_by_id[city["id"]] for city in cities if city["id"] in records_by_id]
    public_records = [public_record(item) for item in ordered]
    stats = {
        "cities": len(ordered),
        "officialWebsite": sum(bool(item.get("website")) for item in ordered),
        "reachable": sum(item.get("status") in ("ok", "no-usable-text") for item in ordered),
        "usable": sum(
            any(page.get("charCount", 0) >= 180 and page.get("matchedTerms") for page in item.get("pages", []))
            for item in ordered
        ),
        "withNature": sum(any(page.get("categorySnippets", {}).get("nature") for page in item.get("pages", [])) for item in ordered),
        "withHistory": sum(any(page.get("categorySnippets", {}).get("history") for page in item.get("pages", [])) for item in ordered),
        "withCulture": sum(any(page.get("categorySnippets", {}).get("culture") for page in item.get("pages", [])) for item in ordered),
        "withEconomy": sum(any(page.get("categorySnippets", {}).get("economy") for page in item.get("pages", [])) for item in ordered),
        "withTourism": sum(any(page.get("categorySnippets", {}).get("tourism") for page in item.get("pages", [])) for item in ordered),
    }
    snapshot = {
        "generatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "source": "县级人民政府官网公开县情、历史、文旅、产业与地理栏目",
        "stats": stats,
        "records": public_records,
    }
    RAW_OUTPUT.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2), encoding="utf-8")
    FACT_OUTPUT.write_text(json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(json.dumps(stats, ensure_ascii=False, indent=2), flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
