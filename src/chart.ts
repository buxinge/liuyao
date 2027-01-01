// 六爻纳甲排盘引擎（确定性）
// 理法依据：《增删卜易》《古筮真诠》通行纳甲装卦法：京房八宫、纳甲纳支、
// 六亲以卦宫五行为我、世应、六神起于日干、伏神取本宫首卦、旬空、日月建。
// 本库只排盘，不含解卦断语与古籍原文。
import { Solar } from "lunar-javascript";
import hexagrams from "./hexagrams.json";

const TRIGRAMS: Record<string, { name: string; element: string }> = {
  "111": { name: "乾", element: "金" }, "110": { name: "兑", element: "金" },
  "101": { name: "离", element: "火" }, "100": { name: "震", element: "木" },
  "011": { name: "巽", element: "木" }, "010": { name: "坎", element: "水" },
  "001": { name: "艮", element: "土" }, "000": { name: "坤", element: "土" },
};
// 纳甲：内卦/外卦天干与地支（初爻起）
const NAJIA: Record<string, { innerStem: string; outerStem: string; inner: string[]; outer: string[] }> = {
  乾: { innerStem: "甲", outerStem: "壬", inner: ["子", "寅", "辰"], outer: ["午", "申", "戌"] },
  坤: { innerStem: "乙", outerStem: "癸", inner: ["未", "巳", "卯"], outer: ["丑", "亥", "酉"] },
  震: { innerStem: "庚", outerStem: "庚", inner: ["子", "寅", "辰"], outer: ["午", "申", "戌"] },
  巽: { innerStem: "辛", outerStem: "辛", inner: ["丑", "亥", "酉"], outer: ["未", "巳", "卯"] },
  坎: { innerStem: "戊", outerStem: "戊", inner: ["寅", "辰", "午"], outer: ["申", "戌", "子"] },
  离: { innerStem: "己", outerStem: "己", inner: ["卯", "丑", "亥"], outer: ["酉", "未", "巳"] },
  艮: { innerStem: "丙", outerStem: "丙", inner: ["辰", "午", "申"], outer: ["戌", "子", "寅"] },
  兑: { innerStem: "丁", outerStem: "丁", inner: ["巳", "卯", "丑"], outer: ["亥", "酉", "未"] },
};
const BRANCH_ELEMENT: Record<string, string> = { 子: "水", 亥: "水", 寅: "木", 卯: "木", 巳: "火", 午: "火", 申: "金", 酉: "金", 辰: "土", 戌: "土", 丑: "土", 未: "土" };
const GENERATES: Record<string, string> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
const CONTROLS: Record<string, string> = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
function relation(palaceEl: string, el: string) {
  if (el === palaceEl) return "兄弟";
  if (GENERATES[palaceEl] === el) return "子孙";
  if (GENERATES[el] === palaceEl) return "父母";
  if (CONTROLS[palaceEl] === el) return "妻财";
  return "官鬼";
}
// 京房八宫：由纯卦逐爻变生成
const STAGES = ["本宫", "一世", "二世", "三世", "四世", "五世", "游魂", "归魂"];
const WORLD = [6, 1, 2, 3, 4, 5, 4, 3];
function palaceMap() {
  const map = new Map<string, { palace: string; stage: string; world: number }>();
  for (const [bits, t] of Object.entries(TRIGRAMS)) {
    let lines = (bits + bits).split("").map(Number);
    const seq: number[][] = [ [...lines] ];
    for (let i = 0; i < 5; i++) { lines = [...lines]; lines[i] ^= 1; seq.push([...lines]); }
    lines = [...lines]; lines[3] ^= 1; seq.push([...lines]); // 游魂变四爻
    lines = [...lines]; lines[0] ^= 1; lines[1] ^= 1; lines[2] ^= 1; seq.push([...lines]); // 归魂
    seq.forEach((l, i) => map.set(l.join(""), { palace: t.name, stage: STAGES[i], world: WORLD[i] }));
  }
  return map;
}
const PALACES = palaceMap();
const SPIRITS = ["青龙", "朱雀", "勾陈", "螣蛇", "白虎", "玄武"];
const SPIRIT_START: Record<string, number> = { 甲: 0, 乙: 0, 丙: 1, 丁: 1, 戊: 2, 己: 3, 庚: 4, 辛: 4, 壬: 5, 癸: 5 };
const SIX_CLASH = new Set(["乾为天","坤为地","震为雷","巽为风","坎为水","离为火","艮为山","兑为泽","天雷无妄","雷天大壮"]);
const SIX_COMBINE = new Set(["天地否","地天泰","雷地豫","地雷复","泽水困","水泽节","山火贲","火山旅"]);

function hexInfo(bits: string) {
  const h = (hexagrams as any[]).find(x => x.bits === bits);
  const lower = TRIGRAMS[bits.slice(0, 3)], upper = TRIGRAMS[bits.slice(3, 6)];
  const p = PALACES.get(bits)!;
  return { name: h?.name ?? bits, kingWenNumber: h?.id ?? null, bits, lowerTrigram: lower.name, upperTrigram: upper.name,
    palace: p.palace, palaceElement: TRIGRAMS[Object.keys(TRIGRAMS).find(k => TRIGRAMS[k].name === p.palace)!].element,
    palaceStage: p.stage, worldLine: p.world, responseLine: ((p.world + 2) % 6) + 1,
    isWanderingSoul: p.stage === "游魂", isReturningSoul: p.stage === "归魂",
    isSixClash: SIX_CLASH.has(h?.name), isSixCombine: SIX_COMBINE.has(h?.name) };
}
function najiaLines(bits: string, palaceElement: string) {
  const lower = TRIGRAMS[bits.slice(0, 3)].name, upper = TRIGRAMS[bits.slice(3, 6)].name;
  return [0,1,2,3,4,5].map(i => {
    const t = i < 3 ? NAJIA[lower] : NAJIA[upper];
    const stem = i < 3 ? t.innerStem : t.outerStem;
    const branch = i < 3 ? t.inner[i] : t.outer[i - 3];
    const element = BRANCH_ELEMENT[branch];
    return { stem, branch, element, relation: relation(palaceElement, element) };
  });
}

export type LiuyaoInput = {
  /** 六爻值初爻到上爻：6老阴 7少阳 8少阴 9老阳 */
  lines: [number, number, number, number, number, number];
  /** 起卦时间 ISO（北京时间），默认当前 */
  datetime?: string;
};

export function calculateLiuyaoChart(input: LiuyaoInput) {
  const { lines } = input;
  if (!Array.isArray(lines) || lines.length !== 6 || lines.some(v => ![6,7,8,9].includes(v)))
    throw Error("lines 须为初爻到上爻 6 个值（6老阴 7少阳 8少阴 9老阳）");
  const dt = input.datetime ? new Date(input.datetime) : new Date();
  const bjUtc = new Date(dt.getTime() + 8 * 3600_000);
  const solar = Solar.fromYmdHms(bjUtc.getUTCFullYear(), bjUtc.getUTCMonth() + 1, bjUtc.getUTCDate(), bjUtc.getUTCHours(), bjUtc.getUTCMinutes(), 0);
  const lunar = solar.getLunar(); const ec = lunar.getEightChar(); ec.setSect(1);
  const dayGanzhi = ec.getDay(), monthGanzhi = ec.getMonth();
  const xunKong = ec.getDayXunKong ? ec.getDayXunKong() : "";
  const baseBits = lines.map(v => (v % 2 === 1 ? "1" : "0")).join("");
  const changedBits = lines.map(v => (v === 6 ? "1" : v === 9 ? "0" : v % 2 === 1 ? "1" : "0")).join("");
  const base = hexInfo(baseBits), changed = hexInfo(changedBits);
  const baseNajia = najiaLines(baseBits, base.palaceElement);
  const changedNajia = najiaLines(changedBits, base.palaceElement);
  // 伏神：本卦六亲不全时取本宫首卦同爻位
  const present = new Set(baseNajia.map(l => l.relation));
  const pureBits = Object.keys(TRIGRAMS).find(k => TRIGRAMS[k].name === base.palace)!;
  const pureNajia = najiaLines(pureBits + pureBits, base.palaceElement);
  const spiritStart = SPIRIT_START[dayGanzhi[0]];
  return {
    calendar: { datetimeBeijing: bjUtc.toISOString().slice(0, 16), yearGanzhi: ec.getYear(), monthGanzhi, dayGanzhi, hourGanzhi: ec.getTime(),
      monthBranch: monthGanzhi[1], dayBranch: dayGanzhi[1], xunKong: xunKong.split("") },
    baseHexagram: base, changedHexagram: changed,
    movingLines: lines.map((v, i) => (v === 6 || v === 9 ? i + 1 : 0)).filter(Boolean),
    lines: lines.map((v, i) => ({
      lineNo: i + 1, value: v, yinYang: v % 2 === 1 ? "阳" : "阴", moving: v === 6 || v === 9,
      sixSpirit: SPIRITS[(spiritStart + i) % 6],
      isWorld: base.worldLine === i + 1, isResponse: base.responseLine === i + 1,
      base: baseNajia[i], changed: changedNajia[i],
      void: xunKong.includes(baseNajia[i].branch),
      hidden: present.has(pureNajia[i].relation) ? [] :
        [{ sourceHexagram: hexInfo(pureBits + pureBits).name, ...pureNajia[i], flyingRelation: baseNajia[i].relation }],
    })),
  };
}
