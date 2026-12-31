# 六爻纳甲排盘引擎 · Liuyao Najia Chart Engine

确定性装卦，零 AI 猜测。理法依据《增删卜易》《古筮真诠》通行纳甲法：京房八宫定世应、纳甲纳支装六亲（以卦宫五行为我）、六神起于日干、伏神取本宫首卦、旬空与日月建齐备。本库只排盘，不含解卦断语，不收录古籍原文（理法出处见上引书目）。

Deterministic Liuyao (Six Lines) Najia chart engine following the classical method of *Zengshan Buyi* and *Gushi Zhenquan*: eight palaces, world/response lines, six relations, six spirits, hidden lines, void branches, month/day branches. Chart computation only — no interpretation text, no classical full texts bundled.

## 用法 Usage

```ts
import { calculateLiuyaoChart } from "@buxinge/liuyao";
// lines 初爻→上爻：6老阴 7少阳 8少阴 9老阳
const chart = calculateLiuyaoChart({
  lines: [9, 8, 7, 6, 7, 8],
  datetime: "2026-10-17T16:44:00+08:00",
});
```

## 深度解卦 Deep reading

本库只排盘。依《古筮真诠》理法分步解卦、80 书例对照学堂与卦例复盘：**[AI卜心阁 buxinge.com/liuyao](https://buxinge.com/liuyao)**（微信内介绍页 ai.xiding.org/liuyao）。

This library only computes the chart. For step-by-step classical interpretation, visit [buxinge.com/liuyao](https://buxinge.com/liuyao).

## 免责声明 Disclaimer

传统文化研习工具，不承诺预测结果，不构成任何决策建议。MIT License。
