# 城市数据来源与生成说明

**更新时间：** 2026-12-03  
**生成入口：** `pnpm data:build`

输出文件：

- `src/data/cities.global.json`
- `src/data/cities.cn-province.json`
- `src/data/cities.cn-prefecture.json`
- `src/data/cities.cn-county.json`
- `scripts/wikidata-county.json`
- `scripts/global-name-zh.json`

这些数据用于偏好匹配和城市介绍，不是官方统计排名。`features` 中的 24 个维度是产品画像；人口、面积、坐标、官网、图片等字段来自公开资料，能核验的写实，不能核验的不伪造。

## 1. 当前快照

| 候选集 | 数量 | 精选画像 | 派生画像 | 说明 |
|---|---:|---:|---:|---|
| 全球 | 500 | 169 | 331 | 国家首都、人口枢纽与生活方式城市 |
| 中国省级 | 34 | 34 | 0 | 31 个大陆省级节点，加台湾、香港、澳门 |
| 中国地级 | 337 | 165 | 172 | 333 个有效地级节点加 4 个直辖市 |
| 中国县级单位 | 2,974 | 152 | 2,822 | 市辖区、县、自治县、旗、县级市等完整第三级单位 |
| 中国合计 | 3,345 | 351 | 2,994 | 所有 ID 唯一 |
| 全部候选 | 3,845 | — | — | 全球与三组中国候选不混排 |

县级单位 Wikidata 覆盖率：

- 2,894 / 2,974 个县级单位匹配到 Wikidata 条目。
- 2,886 个有公开人口字段。
- 2,853 个有面积字段。
- 2,858 个有坐标。
- 2,344 个有 Wikimedia Commons 图片。
- 2,788 个有官网。
- 未匹配或字段缺失的候选明确保留为空，不使用虚构值填补。

全球城市中文名：

- 486 / 500 个城市从 Wikidata 中文标签取得中文名。
- 14 个没有可靠中文标签的候选保留英文名。
- 426 / 500 个全球城市有 Wikimedia Commons 图片，498 个有人口，397 个有面积，350 个有官网。
- 城市介绍会同时展示中文名和原始 `nameEn`，便于搜索。

## 2. 原始数据与固定来源

### 2.1 GeoNames

- 城市数据：<https://download.geonames.org/export/dump/cities15000.zip>
- 国家信息：<https://download.geonames.org/export/dump/countryInfo.txt>
- 许可：Creative Commons Attribution 4.0。
- 使用字段：GeoNames ID、名称、别名、经纬度、feature code、国家代码、人口、海拔、时区。

### 2.2 modood/Administrative-divisions-of-China

仓库：<https://github.com/modood/Administrative-divisions-of-China>  
固定提交：`c49d495b40ac73eb1a66f6eeae5f8fd10696f035`

固定文件：

- `provinces.json`
- `cities.json`
- `areas.json`

使用方式：省级、地级、县级三级节点完整转换；县级不再只筛“市”，而是纳入区、县、自治县、旗、县级市及其他县级单位。

### 2.3 Wikidata 县级结构化资料

- 查询入口：<https://query.wikidata.org/sparql>
- 匹配属性：`P442` 中华人民共和国统计用区划代码，代码写为 `11 01 01` 格式。
- 获取字段：中文标签、人口 `P1082`、面积 `P2046`、坐标 `P625`、上级 `P131`、Commons 图片 `P18`、官网 `P856`。
- 缓存文件：`scripts/wikidata-county.json`。
- 刷新脚本：`node scripts/fetch-wikidata-counties.mjs`。
- 许可：Wikidata 数据按 CC0 提供；Wikimedia Commons 图片按各自文件页许可使用。站内结果页提供原图与许可入口。

### 2.4 全球中文城市名与结构化资料

- 来源：Wikidata 中文标签。
- 缓存文件：`scripts/global-name-zh.json`。
- 固定文件：`scripts/apply-localized-names.mjs` 在每次数据构建时应用中文名，并合并 `scripts/wikidata-global.json` 中的人口、面积、图片、官网与 Wikidata 实体。
- 全球结构化资料缓存：`scripts/wikidata-global.json`，刷新脚本：`node scripts/fetch-wikidata-global.mjs`。

### 2.5 Open-Meteo（未纳入当前快照）

尝试使用 <https://archive-api.open-meteo.com/v1/archive> 批量补全气候。免费接口在连续多坐标请求时触发分钟级限流，先返回 429，再返回 502。按失败重试约束停止，未把只覆盖 25 个城市的不完整结果混入正式数据。

当前气候维度仍由纬度、经度、海拔、沿海/内陆和区域规则派生。若未来补全，应分批、限速请求，并把聚合结果固化为单独缓存文件后再纳入构建。

## 3. 候选选取规则

### 3.1 全球 500 城

1. 纳入 GeoNames `cities15000` 中的国家首都。
2. 纳入按生活方式主题维护的城市种子：历史、创意、夜生活、慢节奏、山海自然、海岸、公共交通、机会等。
3. 其余按城市人口补齐，并限制单个国家首轮最多 20 个，避免少数国家占满候选池。
4. 排除 `PPLX` 城市分区记录，最终去重并严格截取 500 条。
5. 入选的生活方式城市标为 `curated`，人口补齐城市标为 `derived`。

### 3.2 中国省级 34 个

- 31 个大陆省级节点来自 modood 数据。
- 补入台湾省、香港特别行政区、澳门特别行政区。
- 每个省级候选绑定代表城市坐标，用于气候与区域画像。
- 省级画像是产品聚合画像，不是省级统计均值。

### 3.3 中国地级 337 个

- 保留名称以“市”“地区”“自治州”“盟”结尾的地级节点。
- 排除“市辖区”“省直辖县级行政区划”“自治区直辖县级行政区划”等占位节点。
- 北京、天津、上海、重庆四个直辖市补建为地级候选。

### 3.4 中国县级单位 2,974 个

- 从 `areas.json` 纳入全部第三级行政单位。
- 覆盖市辖区、县、自治县、旗、自治旗、县级市、林区、新区、管理区等实际节点。
- 每个单位使用行政区划代码生成唯一 ID。
- 优先使用 Wikidata 坐标、人口、面积和所属上级；没有 Wikidata 记录时，以父级坐标为锚点，用确定性小偏移生成位置。
- 县级画像以父级地级画像为基础，与自身坐标、人口密度、面积、名称地理线索和公开标签混合，不直接复制父级模板。

## 4. 24 维画像生成方法

所有 `features` 写入 `0..1`，保留三位小数。

1. **公开字段基础值**：纬度、经度、海拔、GeoNames 人口、Wikidata 人口/面积/密度、首都身份、行政层级、所属省份。
2. **地理启发式**：沿海省份、山地省份、自治区域、江河湖海关键词、岛屿、寒冷或干燥区域。
3. **人工标签**：高辨识度城市使用历史、饮食、海岸、山地、创意、公共交通、成本、家庭友好等主题标签。
4. **确定性扰动**：使用城市 ID 的 SHA-256 哈希产生固定小扰动，保证派生城市画像不会完全相同，同输入重跑结果一致。

维度映射：

- `warmth`、`seasonality`、`sunshine`、`humidity`：纬度、南北位置、沿海/内陆、干燥区域。
- `coastal`、`water`、`mountain`、`natureAccess`：沿海省份、地理关键词、地形主题；避免把“青海”等名称误判成海岸。
- `urbanIntensity`、`transit`、`walkability`、`nightlife`、`opportunity`：人口、人口密度、行政层级、人工大都市标签。
- `heritage`、`creativity`、`food`、`diversity`、`openness`：主题标签、自治区域、省会/首都身份。
- `affordability`、`slowPace`、`quietness`、`familyFriendly`：人口规模、行政层级、自然可达、安全与成本标签的合成。
- `safety`：基础秩序假设加城市规模和层级校正，不对应官方治安统计。

## 5. 字段来源

| 字段 | 来源或生成方式 |
|---|---|
| `id` / `scope` | 数据生成时固定写入 |
| `name` / `nameEn` | GeoNames、行政区划数据、Wikidata 中文标签 |
| `country` / `countryCode` | GeoNames 国家信息；中国候选固定为“中国”/`CN` |
| `admin` | 中国候选使用省级或地级父级路径 |
| `latitude` / `longitude` | Wikidata 坐标优先；否则 GeoNames 或父级确定性偏移 |
| `population` | Wikidata 人口优先；全球候选使用 GeoNames；缺失时留空 |
| `area` | Wikidata 面积；缺失时留空 |
| `elevation` | GeoNames 或 Wikidata；缺失时留空 |
| `imageUrl` / `imageSourceUrl` | Wikidata `P18` 对应 Wikimedia Commons 图片与原文件页 |
| `website` | Wikidata `P856` 官网 |
| `wikidataId` | Wikidata 实体 ID |
| `profileLevel` | 有人工标签或省级规则为 `curated`，其余为 `derived` |
| `summary` / `highlights` | 名称、父级、公开字段、画像高值维度和画像层级生成 |
| `features` | 基础值、地理规则、人工标签与确定性扰动合成 |
| `sources` | GeoNames、modood、Wikidata、官网等可核验链接 |

## 6. 可重复生成与校验

```powershell
pnpm data:build
pnpm exec vitest run tests/data.sources.test.ts
```

构建顺序：

1. `node scripts/build-data.mjs`
2. `node scripts/apply-localized-names.mjs`
3. `node scripts/build-china-data.mjs`

`wikidata-county.json` 和 `global-name-zh.json` 是固定快照。需要更新时再运行对应抓取脚本，并重新跑完整数据测试。

当前生成文件 SHA-256：

- `cities.global.json`：`2196AF8E4D3A78D2FB898FB0F38675EA9AC0668BBD13FFA5CE9FB9700EE919C3`
- `cities.cn-province.json`：`BF99008657B2995658BC809590CC25961EC7672E4F5AE0EF2163A381327BFA9E`
- `cities.cn-prefecture.json`：`D14AB762B782B81276D331DFE574AB00706F61996FC602FF7997B658DB9900DE`
- `cities.cn-county.json`：`00F8B71BD4BFD81075FE60B0660119ADE0B2FB4B85D81FD3ABF33EC9DDB3C8E9`

## 7. 已知局限

- 24 维特征是匹配用画像，不是官方统计，也不能解释为城市优劣排名。
- 人口字段可能来自不同年份；Wikidata 同一实体存在多个人口值时当前选择最大值，仅用于相对规模参考。
- 县级单位数量大、同名多，部分小单位没有 Wikidata 记录、官方人口或图片，这些字段会如实留空。
- 全球 14 个城市没有可靠中文标签，保留英文名。
- Open-Meteo 气候补全因接口限流未纳入当前快照。
- 海岸、山地、水系等规则仍是启发式，不等同于精确 GIS 距离计算。
- 省、地、县三组独立维护，同一地名可能以不同 scope 和画像出现，这是产品粒度设计。


