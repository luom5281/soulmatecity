# 本命城市 · Soulmate City Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建并发布一个纯前端“本命城市”匹配网站，支持全球 500 城与中国省级/地级市/县级单位三种粒度，通过自适应问答在 90% 候选集置信度后给出城市。

**Architecture:** Vite + React + TypeScript 单页应用。城市数据由可重复运行的 Node 数据脚本从公开源生成，匹配引擎以城市 24 维画像为基础计算贝叶斯后验，自适应选题按期望信息增益选择下一题。无后端、无追踪，构建产物由 GitHub Actions 发布到项目 Pages。

**Tech Stack:** React 19、TypeScript、Vite、Vitest、Testing Library、Playwright、pnpm。

**Spec:** `docs/superpowers/specs/2026-12-02-soulmate-city-design.md`

## Global Constraints

- 目标公开地址固定为 `https://luom5281.github.io/soulmatecity/`。
- 不读取、不修改、不复用 `tank-rome-site` 仓库。
- 全球候选必须恰好 500 个；中国省级候选必须 34 个；中国地级市至少 300 个、县级单位至少 2800 个。
- 所有对话、文档、代码注释和界面文案使用中文。
- 题干预览中不得直接出现候选城市名或候选国家名。
- 90% 是候选集内后验置信度，任何界面文案不得写成科学命运预测。
- 不使用第三方图片、字体 CDN、地图瓦片或分析脚本。
- 所有新增功能必须有对应自动测试；先让目标测试失败，再实现。
- 桌面和 375px 手机宽度必须可完整操作。

---

### Task 1: 项目骨架与质量工具

**Files:**
- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `vite.config.ts`
- Create: `vitest.setup.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/vite-env.d.ts`
- Create: `.gitignore`
- Create: `tests/smoke.test.tsx`

**Interfaces:**
- Consumes: 无。
- Produces: `pnpm dev`、`pnpm test`、`pnpm build`、`pnpm typecheck` 四个命令；Vite `base` 为 `/soulmatecity/`。

- [ ] **Step 1: 写第一个失败测试**

```tsx
// tests/smoke.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';

describe('应用骨架', () => {
  it('显示产品名', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: '本命城市' })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: 安装依赖并运行测试确认失败**

Run: `pnpm install`  
Run: `pnpm test -- --run`  
Expected: FAIL，提示 `src/App` 不存在。

- [ ] **Step 3: 创建最小应用和配置**

`package.json` 至少包含以下脚本与依赖：

```json
{
  "name": "soulmatecity",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "typecheck": "tsc -b --pretty false",
    "test:e2e": "playwright test"
  }
}
```

`vite.config.ts`：

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/soulmatecity/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    css: true,
  },
});
```

`src/App.tsx` 起始只渲染：

```tsx
export function App() {
  return <main><h1>本命城市</h1></main>;
}
```

- [ ] **Step 4: 运行测试、类型检查和构建**

Run: `pnpm test -- --run`  
Expected: PASS。  
Run: `pnpm typecheck`  
Expected: 0 errors。  
Run: `pnpm build`  
Expected: 生成 `dist/index.html`。

- [ ] **Step 5: 提交骨架**

```bash
git add package.json pnpm-lock.yaml tsconfig*.json vite.config.ts vitest.setup.ts index.html src/main.tsx src/vite-env.d.ts src/App.tsx tests/smoke.test.tsx .gitignore
git commit -m "chore: 初始化本命城市项目"
```

---

### Task 2: 数据源与全球 500 城基础数据

**Files:**
- Create: `scripts/sources.mjs`
- Create: `scripts/fetch-data.mjs`
- Create: `scripts/build-data.mjs`
- Create: `docs/data-sources.md`
- Create: `work/data/raw/`（运行产物，不提交原始大文件）
- Create: `src/data/cities.global.json`
- Create: `tests/data.sources.test.ts`

**Interfaces:**
- Consumes: Node 24、公开下载地址。
- Produces: 数组 `City[]`，字段与规格一致；数据脚本可通过 `pnpm data:build` 重新生成。

- [ ] **Step 1: 写数据源与 500 城校验测试**

```ts
import globalCities from '../src/data/cities.global.json';

it('全球候选恰好 500 个且 ID 唯一', () => {
  expect(globalCities).toHaveLength(500);
  expect(new Set(globalCities.map((city) => city.id)).size).toBe(500);
});

it('全球候选具备完整基础字段', () => {
  for (const city of globalCities) {
    expect(city.name).toBeTruthy();
    expect(city.country).toBeTruthy();
    expect(Number.isFinite(city.latitude)).toBe(true);
    expect(Number.isFinite(city.longitude)).toBe(true);
    expect(city.scope).toBe('global');
  }
});
```

- [ ] **Step 2: 运行测试确认缺少数据**

Run: `pnpm test -- --run tests/data.sources.test.ts`  
Expected: FAIL，提示 JSON 模块不存在。

- [ ] **Step 3: 实现可重复的数据下载**

`scripts/sources.mjs` 固定以下来源：

```js
export const SOURCES = {
  geonamesCities: 'https://download.geonames.org/export/dump/cities15000.zip',
  naturalEarthCountries: 'https://naturalearth.s3.amazonaws.com/110m_cultural/ne_110m_admin_0_countries.zip',
  chinaAdmin: 'https://raw.githubusercontent.com/modood/Administrative-divisions-of-China/master/dist/pcas-code.json',
  openMeteoArchive: 'https://archive-api.open-meteo.com/v1/archive',
};
```

`scripts/fetch-data.mjs` 使用 `fetch` + `fs/promises` 下载并解压 GeoNames/Natural Earth 数据到 `work/data/raw/`；若同一操作连续失败两次，停止并输出可点击的官方下载 URL，不继续重试。

- [ ] **Step 4: 生成全球 500 城**

`scripts/build-data.mjs` 必须：

- 从 GeoNames 读取城市记录。
- 选取全部国家首都、人口前 300 的城市。
- 用 `docs/data-sources.md` 中维护的“生活方式补充城市”名单补足到 500。
- 按 ISO 国家码去重，同名城市使用 `geonameid` 作为 ID。
- 生成 24 维完整画像；缺失客观值时使用明确启发式而不是随机数。
- 输出 `src/data/cities.global.json`。

- [ ] **Step 5: 运行数据测试**

Run: `pnpm data:build`  
Run: `pnpm test -- --run tests/data.sources.test.ts`  
Expected: PASS，500 个候选。

- [ ] **Step 6: 提交数据管线**

```bash
git add scripts docs/data-sources.md src/data/cities.global.json tests/data.sources.test.ts
git commit -m "feat: 建立全球城市数据管线"
```

---

### Task 3: 中国省级、地级市与县级单位候选

**Files:**
- Create: `scripts/build-china-data.mjs`
- Create: `scripts/china-overrides.mjs`
- Create: `src/data/cities.cn-province.json`
- Create: `src/data/cities.cn-prefecture.json`
- Create: `src/data/cities.cn-county.json`
- Modify: `tests/data.sources.test.ts`
- Modify: `docs/data-sources.md`

**Interfaces:**
- Consumes: `work/data/raw/pcas-code.json`、全球城市的气候/坐标派生函数。
- Produces: 三个 `City[]` 文件，`scope` 分别为 `cn-province`、`cn-prefecture`、`cn-county`。

- [ ] **Step 1: 增加中国候选数量测试**

```ts
it('中国三种结果粒度数量正确', () => {
  expect(provinces).toHaveLength(34);
  expect(prefectures.length).toBeGreaterThanOrEqual(300);
  expect(countyUnits.length).toBeGreaterThanOrEqual(2800);
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm test -- --run tests/data.sources.test.ts`  
Expected: FAIL，中国 JSON 不存在。

- [ ] **Step 3: 生成三级候选**

`scripts/build-china-data.mjs` 必须：

- 读取 `pcas-code.json`，把省级、地级、县级节点分别转成候选。
- 直辖市在省级和地级候选保留，在县级单位候选不重复。
- 县级单位只保留名称以“市”结尾的县级节点，排除市辖区、县、旗。
- 每个候选关联父级路径，并清理由行政区划数据产生的占位节点。
- 按人口和行政级别生成基础画像；`china-overrides.mjs` 对至少 100 个高辨识度城市提供人工校订值。
- 派生画像的 `profileLevel` 必须为 `derived`，人工校订为 `curated`。
- 每个候选生成中文摘要与 2～4 个亮点，不能复制同一句模板到全部城市。

- [ ] **Step 4: 运行完整数据测试**

Run: `pnpm data:build`  
Run: `pnpm test -- --run tests/data.sources.test.ts`  
Expected: PASS，且三个中国候选集 ID 唯一。

- [ ] **Step 5: 提交中国数据**

```bash
git add scripts/build-china-data.mjs scripts/china-overrides.mjs src/data/cities.cn-*.json tests/data.sources.test.ts docs/data-sources.md
git commit -m "feat: 增加中国三级城市候选"
```

---

### Task 4: 题目标题库与禁词校验

**Files:**
- Create: `src/data/questions.ts`
- Create: `src/types.ts`
- Create: `tests/questions.test.ts`
- Modify: `src/data/validate.ts`

**Interfaces:**
- Consumes: `FeatureKey`、`City`。
- Produces: `QUESTIONS: Question[]`，至少 60 题、6 类、每类至少 6 题；A、B、C 选项至少有 1 个 `signals`；D 选项必须无 `signals`。

- [ ] **Step 1: 写题目完整性测试**

```ts
it('题目数量与类别达标', () => {
  expect(QUESTIONS.length).toBeGreaterThanOrEqual(60);
  for (const category of ['climate', 'geography', 'pace', 'culture', 'social', 'life']) {
    expect(QUESTIONS.filter((q) => q.category === category).length).toBeGreaterThanOrEqual(6);
  }
});

it('题干不泄露候选城市或国家名', () => {
  const banned = new Set(ALL_CANDIDATE_NAMES);
  for (const q of QUESTIONS) {
    const text = [q.prompt, ...q.options.flatMap((o) => [o.label, o.description ?? ''])].join(' ');
    for (const name of banned) {
      if (name.length >= 2) expect(text.includes(name)).toBe(false);
    }
  }
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm test -- --run tests/questions.test.ts`  
Expected: FAIL，`QUESTIONS` 未定义或数量不足。

- [ ] **Step 3: 编写至少 60 道题**

题目必须按 6 类平均分布，全部为四选一，使用具体生活场景而非量表。每题 D 选项固定为“我不太确定”且不携带 signals。至少包含以下维度组合：

- 气候：温暖、四季、日照、湿度、冬季户外。
- 地理：海岸、山地、水系、绿意、自然可达、离城距离。
- 节奏：慢节奏、城市强度、步行、公交、夜间活力、安静。
- 文化：历史、创意、饮食、公共空间、旧城更新。
- 社交：开放、多元、社区、家庭、独处、陌生人社交。
- 人生：机会、成本、安全、长期落脚、工作方式、生活阶段。

每个选项的例子：

```ts
{
  id: 'window-sea',
  label: '窗外有开阔水面，最好能闻到潮气',
  description: '每天看见水位变化会让生活更有呼吸感',
  signals: [
    { feature: 'coastal', target: 0.9, weight: 0.7 },
    { feature: 'water', target: 0.8, weight: 0.5 },
    { feature: 'humidity', target: 0.75, weight: 0.25 }
  ]
}
```

- [ ] **Step 4: 运行题目与数据测试**

Run: `pnpm test -- --run tests/questions.test.ts tests/data.sources.test.ts`  
Expected: PASS。

- [ ] **Step 5: 提交题库**

```bash
git add src/types.ts src/data/questions.ts src/data/validate.ts tests/questions.test.ts
git commit -m "feat: 添加本命城市题库与泄露校验"
```

---

### Task 5: 后验匹配引擎

**Files:**
- Create: `src/engine/matcher.ts`
- Create: `src/engine/engine.test.ts`
- Create: `src/data/validate.ts`

**Interfaces:**
- Consumes: `City[]`、`Question`、`Answer`。
- Produces:
  - `createPosterior(cities: City[]): Float64Array`
  - `applyAnswer(state: MatchState, city: City[], answer: Answer): MatchState`
  - `getConfidence(posterior: Float64Array): number`
  - `canReveal(posterior: Float64Array, questionCount: number): boolean`
  - `rankCities(posterior: Float64Array, cities: City[], limit = 3): RankedCity[]`
  - `MatchState` 包含 `posterior`、`answeredIds`、`history`、`confidence`

- [ ] **Step 1: 写概率行为测试**

```ts
it('后验求和始终为 1', () => {
  const state = applyAnswer(initialState, cities, seaAnswer);
  expect(sum(state.posterior)).toBeCloseTo(1, 10);
});

it('第 12 个有效线索前不结束', () => {
  const posterior = new Float64Array([0.95, 0.03, 0.02]);
  expect(canReveal(posterior, 7)).toBe(false);
  expect(canReveal(posterior, 8)).toBe(true);
});

it('答案会提高对应特征城市的概率', () => {
  const state = applyAnswer(initialState, cities, mountainAnswer);
  expect(state.posterior[cityIndex('mountain-city')]).toBeGreaterThan(
    state.posterior[cityIndex('flat-city')]
  );
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm test -- --run src/engine/engine.test.ts`  
Expected: FAIL，匹配函数未定义。

- [ ] **Step 3: 实现数值稳定的后验计算**

```ts
function softmax(logits: number[]): Float64Array {
  const max = Math.max(...logits);
  const exps = logits.map((value) => Math.exp(value - max));
  const total = exps.reduce((sum, value) => sum + value, 0);
  return new Float64Array(exps.map((value) => value / total));
}
```

- [ ] **Step 4: 实现历史记录与回退恢复**

每轮保存 `{ questionId, answerId, posterior }`，回退时直接用上一步 posterior，不重新计算。

- [ ] **Step 5: 校准 90% 阈值**

用一个确定性的 50 组偏好模拟测试调整 `SIGMA`、`TEMPERATURE`：

- 至少 80% 模拟在 24 个有效线索内达到 90%，并验证结果城市对所选信号的拟合度高于候选均值。
- 若调参后不能达标，扩大题库可分辨维度，不允许通过降低阈值伪造结果。

- [ ] **Step 6: 运行引擎测试**

Run: `pnpm test -- --run src/engine/engine.test.ts`  
Expected: PASS。

- [ ] **Step 7: 提交引擎**

```bash
git add src/engine/matcher.ts src/engine/engine.test.ts src/data/validate.ts
git commit -m "feat: 实现城市概率匹配引擎"
```

---

### Task 6: 自适应选题与模拟验证

**Files:**
- Create: `src/engine/selector.ts`
- Create: `src/engine/selector.test.ts`
- Modify: `src/engine/engine.test.ts`

**Interfaces:**
- Consumes: `MatchState`、`Question[]`。
- Produces:
  - `selectNextQuestion(state: MatchState, cities: City[], questions: Question[], askedIds: string[]): Question | null`
  - `simulatePreference(city: City, questions: Question[], limit: number): SimulationResult`
  - `SimulationResult = { reached90: boolean; questionsAsked: number; resultId: string }`

- [ ] **Step 1: 写选题测试**

```ts
it('从第一题起按当前后验选择题目', () => {
  const next = selectNextQuestion(state, cities, QUESTIONS, []);
  expect(next).not.toBeNull();
});

it('题库数组倒序不会改变选择结果', () => {
  const forward = selectNextQuestion(state, cities, QUESTIONS, []);
  const reverse = selectNextQuestion(state, cities, [...QUESTIONS].reverse(), []);
  expect(forward?.id).toBe(reverse?.id);
});

it('不重复选择已问题目', () => {
  const next = selectNextQuestion(state, cities, QUESTIONS, ['q1', 'q2']);
  expect(['q1', 'q2']).not.toContain(next?.id);
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm test -- --run src/engine/selector.test.ts`  
Expected: FAIL，选题函数未定义。

- [ ] **Step 3: 实现信息增益选题**

从第一题起按规格计算所有可用题的当前熵与各选项后的期望熵，选择期望熵最低的题。题库数组顺序不得参与主排序；类别覆盖与最近两题只作为同分时的次序。若无可用题，返回 `null`。

- [ ] **Step 4: 运行 50 组偏好模拟**

模拟选择与城市画像最接近的选项，断言：

```ts
expect(successRate).toBeGreaterThanOrEqual(0.8);
expect(averageQuestions).toBeLessThanOrEqual(24);
```

- [ ] **Step 5: 运行全部引擎测试**

Run: `pnpm test -- --run src/engine`  
Expected: PASS。

- [ ] **Step 6: 提交自适应选题**

```bash
git add src/engine/selector.ts src/engine/selector.test.ts src/engine/engine.test.ts
git commit -m "feat: 加入自适应换题策略"
```

---

### Task 7: 启动页、问答页与结果页

**Files:**
- Create: `src/components/AtlasBackdrop.tsx`
- Create: `src/components/ModePicker.tsx`
- Create: `src/components/QuizView.tsx`
- Create: `src/components/ConfidenceMeter.tsx`
- Create: `src/components/ResultView.tsx`
- Create: `src/components/QuestionOption.tsx`
- Create: `src/styles/tokens.css`
- Create: `src/styles/app.css`
- Modify: `src/App.tsx`
- Modify: `tests/smoke.test.tsx`

**Interfaces:**
- Consumes: 候选集、题库、匹配与选题函数。
- Produces: `App` 状态机 `landing -> quiz -> result`；支持上一题、重新开始、分享。

- [ ] **Step 1: 写界面流程测试**

```tsx
it('可以选择中国并进入问答', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: '中国' }));
  await user.click(screen.getByRole('button', { name: '地级市' }));
  await user.click(screen.getByRole('button', { name: '开始找城市' }));
  expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm test -- --run tests/smoke.test.tsx`  
Expected: FAIL，选择按钮不存在。

- [ ] **Step 3: 实现视觉系统与页面布局**

- 使用规格中的五种颜色和两种字体栈。
- 背景使用 SVG 点阵、经纬线和折叠线，不使用渐变球或通用 AI 光效。
- 题目选项是有编号的列表项，选中态用橙色边线和坐标刻度，不用统一圆角卡片。
- 置信度用 0～100 刻度尺，在 90 处显示明确门槛。
- 375px 时隐藏装饰性点阵的一部分，保证正文和选项优先。

- [ ] **Step 4: 实现完整交互**

- 数字键 1–4 选择，Enter 进入下一题。
- 上一题使用历史 posterior 恢复。
- 达到 90% 后自动进入结果页；若未达到，继续选题。
- 结果页显示主城市、置信度、六维画像、解释、两个备选和再测一次。
- `navigator.share` 存在时显示分享；不存在时不渲染按钮。

- [ ] **Step 5: 运行界面测试与构建**

Run: `pnpm test -- --run tests/smoke.test.tsx`  
Expected: PASS。  
Run: `pnpm build`  
Expected: 构建成功。

- [ ] **Step 6: 提交界面**

```bash
git add src/App.tsx src/components src/styles tests/smoke.test.tsx
git commit -m "feat: 完成本命城市核心界面"
```

---

### Task 8: 端到端验证、GitHub Pages 与上线

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/e2e/quiz.spec.ts`
- Create: `public/favicon.svg`
- Create: `.github/workflows/deploy.yml`
- Create: `README.md`
- Modify: `package.json`

**Interfaces:**
- Consumes: 可构建产物、GitHub 仓库。
- Produces: 线上地址、可重复部署流程。

- [ ] **Step 1: 写端到端测试**

```ts
test('全球模式可以完成问答并看到结果', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: '全球' }).click();
  await page.getByRole('button', { name: '开始找城市' }).click();
  for (let i = 0; i < 30; i += 1) {
    const option = page.getByRole('radio').first();
    if (await option.isVisible()) {
      await option.click();
      await page.getByRole('button', { name: '确认这一项' }).click();
    }
    if (await page.getByTestId('result-city').isVisible()) break;
  }
  await expect(page.getByTestId('result-city')).toBeVisible();
});
```

- [ ] **Step 2: 运行 E2E 确认失败**

Run: `pnpm playwright install chromium`  
Run: `pnpm test:e2e`  
Expected: 首次失败，定位缺失选择器或流程错误。

- [ ] **Step 3: 修复流程并跑通**

Run: `pnpm test:e2e`  
Expected: PASS，桌面流程完整。

- [ ] **Step 4: 添加部署工作流**

```yaml
name: Deploy Soulmate City
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 11
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm test -- --run
      - run: pnpm build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 5: 创建仓库并推送**

使用本机 Git 凭据助手创建 `luom5281/soulmatecity`，配置 `origin`，推送 `main`。不得改动 `tank-rome-site`。

- [ ] **Step 6: 开启 Pages**

通过 GitHub API 将 Pages 构建类型设为 `workflow`，等待 Actions 完成。

- [ ] **Step 7: 线上验证**

Run: `Invoke-WebRequest -UseBasicParsing 'https://luom5281.github.io/soulmatecity/'`  
Expected: HTTP 200。  
用浏览器打开线上地址，完成一轮全球回答、一轮中国省级回答和一轮中国县级单位回答。

- [ ] **Step 8: 最终提交**

```bash
git add .
git commit -m "feat: 发布本命城市网站"
git push origin main
```

## 自检

- [ ] 全球 500 城由中国三级候选均有对应任务。
- [ ] 90% 阈值、从首题开始的完全自适应选题、无固定类别顺序、回退和异常路径均有测试。
- [ ] 题目禁词、每题四个选项且 D 固定为“我不太确定”、数据完整性和移动端流程均有测试。
- [ ] 视觉规格与发布路径明确。
- [ ] 未包含 `tank-rome-site` 相关改动。
