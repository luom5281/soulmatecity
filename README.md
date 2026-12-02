# 本命城市 · Soulmate City

通过一组不同定顺序的生活偏好问题，找到与你当前最相合、最想长期停留的城市。

线上地址：<https://luom5281.github.io/soulmatecity/>

## 玩法

- 选择全球或中国城市范围。
- 中国模式可选择省级、地级市或 2,974 个县级单位结果粒度。
- 每次回答都会改变下一题；题目顺序完全由当前候选集的期望信息增益决定。
- 每题 D 选项固定为“我不太确定”，选择后不会暗中偏向任何城市。
- 候选集内匹配把握达到 90% 后揭晓城市。
- 结果页提供城市小传、六维画像、Wikimedia Commons 实景图或画像生成图，以及一键必应搜索入口。
- 2,894 个县级单位有 Wikidata 结构化资料；2,344 个有图片，2,788 个有官网。

## 本地开发

```powershell
pnpm install
pnpm dev
```

质量检查：

```powershell
pnpm exec vitest run
pnpm typecheck
pnpm build
pnpm test:e2e
```

## 数据与边界

城市画像来自 GeoNames、Natural Earth、Open-Meteo、公开行政区划数据与人工校订。具体来源和派生方法见 `docs/data-sources.md`。

90% 是候选集合内的匹配置信度，不是科学测评、命理预测或城市优劣排名。城市永远比一张画像更复杂。

## 技术

- React 19
- TypeScript
- Vite
- Vitest
- GitHub Pages

## 隐私

不登录、不调用分析服务、不上传答案。所有问答都在浏览器内完成。
