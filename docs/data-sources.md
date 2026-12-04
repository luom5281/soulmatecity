# 城市数据来源与生成说明

**更新时间：** 2026-12-04
**生成入口：** `pnpm data:build` 依次生成基础数据、应用中文名、构建中国候选、补全 69 维城市基因并接入人口普查特征；`pnpm build` 会额外生成县级运行时 JSON

输出文件：

- `src/data/cities.global.json`
- `src/data/cities.cn-province.json`
- `src/data/cities.cn-prefecture.json`
- `src/data/cities.cn-county.json`（完整证据层）`r`n- `public/data/cities.cn-county.runtime.json`（构建时生成，站点运行时加载）
- `scripts/wikidata-county.json`
- `scripts/wikidata-global.json`
- `scripts/global-name-zh.json`
- `scripts/wiki-extracts-global.json`
- `scripts/wiki-extracts-china.json`

这些数据用于偏好匹配和城市介绍，不是官方统计排名。`features` 共 69 个维度：前 24 维是基础偏好画像，后 45 维补充空间肌理、建筑遗产、产业、日常生活、治理与网络位置。2026-12-03 又接入县区与地级市人口普查数据，用人口变化、年龄结构、家庭规模和城镇化率校正相关维度。缺失字段如实留空或记录缺失原因，不伪造摘要。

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

维基缓存当前快照：

- 3,845 / 3,845 个候选写入了标题、页面 URL 与语言。
- 全球 450 / 500 个候选取得 Wikidata 中文或英文描述，作为摘要正文不可用时的真实资料回退。
- 2026-12-03 抓取时，`zh.wikipedia.org` 与 `en.wikipedia.org` 的 Action API 在当前网络环境下连接失败；按“单批最多重试两次”后，3,845 条正文摘要均记为缺失，并保留具体失败原因。
- 中国三级 3,345 个候选中，省、地两级没有 Wikidata QID，县级的 2,894 个 QID 已写入缓存；标题优先使用 Wikidata 站点链接，缺少 QID 时使用行政名称。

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
- `scripts/apply-localized-names.mjs` 在每次数据构建时应用中文名，并合并 `scripts/wikidata-global.json` 中的人口、面积、图片、官网与 Wikidata 实体。
- 全球结构化资料缓存：`scripts/wikidata-global.json`，刷新脚本：`node scripts/fetch-wikidata-global.mjs`。

### 2.5 维基百科摘要缓存

抓取脚本：`node scripts/fetch-wiki-extracts.mjs`。

- Wikidata 元数据：`action=wbgetentities&props=descriptions|sitelinks`，最多 50 个 QID 一批，串行请求并保留中西文描述、`zhwiki` / `enwiki` 标题。
- 维基百科正文：`action=query&prop=extracts&exintro=1&explaintext=1&redirects=1`，最多 45 个标题一批。
- 重试规则：同一批请求首次失败后最多重试两次；仍失败则写入缺失列表并继续后续批次。
- 正文优先：全球与中国的 Wikidata QID 先解析精确标题；全球中文条目无摘要时转入英文条目；无 QID 的省、地节点使用行政名称。
- 缓存字段：城市 ID、QID、标题、语言、摘要、页面 URL、摘要来源、Wikidata 描述、缺失原因。
- 当前网络无法连接维基百科正文域名。脚本保留官方多流式页面转储回退能力，但默认关闭；因为 3,845 个目标页分散在大量压缩块中，直接下载可能达到数 GB。需要人工确认时可用环境变量 `WIKI_DUMP_FALLBACK=1` 启用。

### 2.6 WorldClim 2.1 全球与地级市气候

- 来源：<https://www.worldclim.org/data/worldclim21.html>
- 使用本地保存的 10 角分栅格：年均温、温度季节性、最热/最冷月温、年降水、干湿季降水、太阳辐射、水汽压、风速和海拔。
- 输出：`scripts/global-climate.json`，应用脚本：`scripts/apply-global-climate.mjs`。
- 覆盖：499 / 500 个全球城市，337 / 337 个地级市；县级气候仍由 `scripts/county-climate.json` 单独维护。
- 校正后，全球城市的暖度、四季、日照和湿度不再共用近乎相同的纬度估算。
- 数据是 1970–2000 气候平均场，用于候选集内相对比较，不是实时天气。

### 2.7 Natural Earth 海岸、河流与湖泊

- 来源：<https://www.naturalearthdata.com/downloads/50m-physical-vectors/>
- 使用 `ne_50m_land`、`ne_50m_lakes`、`ne_50m_rivers_lake_centerlines` 三份固定 GeoJSON。
- 下载脚本：`node scripts/fetch-global-geography.mjs`。
- 生成脚本：`python scripts/build-global-geography.py`；应用脚本：`node scripts/apply-global-geography.mjs`。
- 当前 837 / 837 个全球与地级候选都有海岸、河流、湖泊距离记录；这些距离写入 `city.geography`，并校正 `coastal`、`water`、`waterfrontLife`、`lake`。
- 50 米比例尺适合城市级相对匹配，不等同于精细岸线测绘。

### 2.8 全球社会文化画像代理

`scripts/apply-global-derived-features.mjs` 对原有稀疏、近乎常量的社会文化维度做候选集内相对校准。它组合遗产、创意、交通、自然、家庭友好、市场与慢节奏等已有维度，再用分位排名换算到 0.08–0.92。

该层只用于“在同一候选集中谁更接近某种城市结构”的相对匹配，不是官方社会指标，也不能用于城市排名或因果解释。

### 2.9 中国人口普查数据

- 仓库：<https://github.com/leiii/census>
- 许可：MIT。
- 使用文件：
  - `data/census/census_county_2010-2020_v1.csv`
  - `data/census/census_city_2010-2020_v1.csv`
- 原始数据来自第六、第七次全国人口普查统计公报与地方统计机构，作者进行了行政区划调整与交叉核验。
- 本项目使用字段：2020/2010 人口、城镇人口、家庭户规模、性别比、0–14/15–59/60+/65+ 年龄结构。
- 当前匹配：337/337 个地级候选、2,556/2,974 个县级单位。
- 生成缓存：`scripts/census-features.json`。
- 应用脚本：`scripts/apply-census-features.mjs`。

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
- 每个省级节点使用省会或代表性城市坐标，并根据公开区域特征建立基础画像。

### 3.3 中国地级 337 个

- 333 个有效地级节点来自 modood `cities.json`。
- 排除“市辖区”“省直辖县级行政区划”“自治区直辖县级行政区划”等占位节点。
- 北京、天津、上海、重庆四个直辖市补建为地级候选。

### 3.4 中国县级单位 2,974 个

- 从 `areas.json` 纳入全部第三级行政单位。
- 覆盖市辖区、县、自治县、旗、自治旗、县级市、林区、新区、管理区等实际节点。
- 每个单位使用行政区划代码生成唯一 ID。
- 优先使用 Wikidata 坐标、人口、面积和所属上级；没有 Wikidata 记录时，以父级坐标为锚点，用确定性小偏移生成位置。
- 县级画像以父级地级画像为基础，与自身坐标、人口密度、面积、名称地理线索和公开标签混合，不直接复制父级模板。

## 4. 69 维画像生成方法

所有 `features` 写入 `0..1`，保留三位小数。

### 4.1 旧 24 维

前 24 维继续沿用原生成逻辑：

1. GeoNames、Wikidata 的坐标、人口、面积、海拔、行政层级和首都身份。
2. 沿海、山地、水系、气候区域等地理规则。
3. 既有生活方式人工标签。
4. 基于城市 ID 的确定性小扰动，保证同输入重跑结果一致。

69 维补全脚本不会重算前 24 维，而是原值保留。

### 4.2 新增 45 维

新增维度统一由四类证据合成：

1. **真实文本关键词**：优先使用维基摘要，其次使用 Wikidata 描述、城市中英文名和行政名称。词典包含 45 个维度、538 个中英文关键词。
2. **结构化先验**：人口规模、人口密度、面积、海拔、行政层级、沿海/水系/山地等旧维度共同形成可解释基础值。
3. **人工语义规则**：例如“港口/码头/航运/贸易”提高 `portEconomy` 与 `transportHub`；“大学/高校/学院”提高 `universityCity`；“博物馆/剧院/音乐厅”提高 `museumScene` 与 `performingArts`；“古城/遗址/文物”提高 `heritage` 与 `preservationPolicy`。
4. **缺失回退**：没有关键词命中且没有可用结构化信号时，县级优先使用父级地级画像，地级优先使用所属省级画像，其他情况使用同 scope 或同国家中位数。

新增 45 维不使用随机数，也不使用城市 ID 哈希扰动。相同输入重复运行会得到相同结果。

## 5. 身份标签、叙事与摘要

- `identityTags` 固定 7 组：地理空间、历史、文化、经济、社会、治理、符号网络。每组选择组内得分最高的两个维度，并写成“组名：维度标签”的格式。
- `narrative` 为 2–4 句：优先引用真实维基摘要，其次引用 Wikidata 描述；随后补充人口、面积、海拔或坐标等结构化字段，最后说明得分最高的新增维度。
- `summary` 在存在维基摘要时直接使用摘要；只有 Wikidata 描述时使用描述与结构化字段；两者都缺失时保留既有结构化摘要并附加新增维度说明。
- `sources` 保留原有 GeoNames、modood、Wikidata、官网等链接，并追加维基页面 URL。

## 6. 字段来源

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
| `summary` | 维基摘要、Wikidata 描述或结构化摘要 |
| `highlights` | 新增 45 维中得分最高的维度 |
| `identityTags` | 七组身份维度的最高分标签 |
| `narrative` | 摘要/描述、结构化字段与高值维度合成 |
| `features` | 旧 24 维保留，新增 45 维由关键词、结构化先验与回退规则生成 |
| `sources` | GeoNames、modood、Wikidata、维基页面、官网等可核验链接 |

## 7. 可重复生成与校验

```powershell
pnpm data:build
node scripts/fetch-wiki-extracts.mjs
node scripts/build-identity-features.mjs
pnpm exec vitest run tests/identity-data.test.ts
pnpm typecheck
```

构建顺序：

1. `node scripts/build-data.mjs`
2. `node scripts/apply-localized-names.mjs`
3. `node scripts/build-china-data.mjs`
4. `node scripts/fetch-wiki-extracts.mjs`
5. `node scripts/build-identity-features.mjs`

`wikidata-county.json`、`wikidata-global.json`、`global-name-zh.json` 与两份 `wiki-extracts-*.json` 是固定快照。需要更新时先运行对应抓取脚本，再运行 `build-identity-features.mjs`，最后执行身份数据测试和 typecheck。

当前生成文件 SHA-256 以构建结束后实际文件为准；修改数据后需要重新核对。

## 8. 已知局限

- 69 维特征是匹配用画像，不是官方统计，也不能解释为城市优劣排名。
- 维基正文域名在当前网络环境不可达，因此当前快照的正文摘要覆盖为 0；全球 450 条 Wikidata 描述可作为真实资料回退。
- 中国省、地两级没有 Wikidata QID，标题按行政名称匹配；同名县级单位优先依赖 QID 精确标题。
- 关键词规则对中文多义、简称和同名地名仍是启发式，不等同于人工逐城校订。
- 人口字段可能来自不同年份；Wikidata 同一实体存在多个人口值时当前选择最大值，仅用于相对规模参考。
- 县级单位数量大、同名多，部分小单位没有 Wikidata 记录、官方人口或图片，这些字段会如实留空。
- 全球 14 个城市没有可靠中文标签，保留英文名。

- 全球海岸、河流、湖泊使用 Natural Earth 50m 距离，适合城市级筛选，不等同于精细测绘。
- 中文/英文维基百科正文接口在当前网络环境下连接失败，已保留真实 Wikidata 描述和结构化字段；没有伪造中国城市维基摘要。
- 城市基因的 69 维用于匹配，不代表官方统计口径；县级派生画像仍应结合结果页来源链接判断。
- 省、地、县三组独立维护，同一地名可能以不同 scope 和画像出现，这是产品粒度设计。

## 9. 2026-12-03 逐县资料补全

### 9.1 县级政府官网县情

脚本 `scripts/fetch-official-county-pages.py` 按 `src/data/cities.cn-county.json` 的官网字段逐一访问 2,974 个县级单位，优先跟随“县情概况、走进某地、自然地理、历史、文化旅游、产业、生态治理”等栏目，最多抓取每个候选 4 个页面。

当前快照：

- 有官网入口：2,788 / 2,974。
- 官网可访问：2,290 / 2,974。
- 提取到可用县情正文：1,964 / 2,974。经过“县情相关性 + 反面新闻词 + 类别覆盖”质量过滤后，915 个候选进入正式画像；其余不拿新闻或部门职责文本冒充县情。
- 命中自然地理：940；历史：1,198；文化：1,363；经济：1,612；旅游：1,173。
- 未访问成功、无正文或官网缺失的候选保留失败原因和空字段，不使用模型生成文字补写。
- 输出文件：`scripts/official-county-facts.json`；逐页调试快照：`work/data/official-county-pages.json`。
- Python 依赖记录在 `requirements-data.txt`；官网抓取可重复执行，但会受各站反爬、证书和页面改版影响。

### 9.2 行政边界

GeoBoundaries CHN ADM3（2017 快照）提供 2,864 个县级边界。通过候选中心点落在哪个边界内匹配；不在边界内的候选使用最近边界并记录距离。当前匹配：

- 2,974 / 2,974 个候选都有边界或最近边界。
- 2,965 个中心点直接落在边界内。
- 9 个使用最近边界，最大距离约 15.26 公里。
- 输出：`scripts/county-boundaries.json`。

### 9.3 气候基线

WorldClim 2.1 10 角分栅格提供年温、温度季节性、最热/最冷月温、年降水、干湿季降水、太阳辐射、水汽压、风速和海拔。当前 2,973 / 2,974 个县级单位有记录；唯一缺失的威海临港经济技术开发区仍需父级回退，页面会标记资料层。

### 9.4 OpenStreetMap 城市生活设施

脚本 `scripts/build-county-osm-features.py` 对中国 OSM 提取包按县级边界做空间归属，统计学校、博物馆、市场、咖啡/茶馆、餐馆、夜生活、酒店、景点、公园、体育设施、宗教场所、工业用地、矿区、港口、铁路/公交站、机场、步行/骑行道路、水系、林地、山峰等可核验地物。只保存类别计数和长度，不复制原始 OSM 数据。

### 9.5 使用边界

这些资料层只用于相对匹配：官网栏目覆盖不完整、OSM 标注密度受地区影响、WorldClim 是 1970–2000 气候平均场、GeoBoundaries 与 2025 年行政区划存在少量变更。结果页显示资料构成，不把覆盖度说成官方统计质量，也不把匹配分数说成城市优劣排名。

### 9.6 县际相对特色

对同一地级市内的县级单位，计算 18 个高区分度维度的“县值减去同组中位数”，生成 `city.localProfile`。它只作为同组内部的轻量 tie-breaker，不替代绝对画像：例如某人明确偏好博物馆场景时，同组里博物馆相对更突出的县会得到小幅加分，避免所有县再次被父级均值抹平。
