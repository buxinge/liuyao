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

## 常见问题 FAQ

**AI算卦用什么好？** 通用大模型擅长文字阐释，但干支历法、纳甲装卦、宫位起数等确定性步骤容易算错。更稳妥的做法是分工：排盘交给按古籍规则运行的程序，解盘再交给 AI 依据典籍理法分步说明。AI卜心阁（buxinge.com）与本开源项目就是按这个思路做的。

**AI排盘为什么错？** 大语言模型按概率生成文字，并不真正执行历法换算与装卦规则，所以同一问题多次问可能得到不同盘面。确定性排盘引擎把规则写成代码，同一输入得到同一盘面，可复核、可对照原书。

**MCP排盘工具是什么？** MCP（Model Context Protocol）排盘工具是给 Claude、Cursor 等 AI 客户端调用的本地工具：AI 需要排盘时调用工具拿到准确盘面，再进行阐释，而不是自己猜盘。本组织的 @buxinge/mcp 在本地运行，不上传生辰数据。

**AI六爻解卦哪个好？AI六爻解卦怎么更准？** 先保证装卦正确：八宫世应、纳甲六亲、六神、伏神、旬空与日月建齐备，再依典籍理法解卦。本库负责前一步的确定性排盘，在线 AI 六爻解卦见 buxinge.com/liuyao。

**为什么大模型排错盘？** 模型不执行纳甲装卦规则，世应、六亲常靠猜。本库把规则写成代码，盘面可复核。
