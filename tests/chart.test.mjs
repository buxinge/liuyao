import test from "node:test";
import assert from "node:assert";
import { calculateLiuyaoChart } from "../dist/index.js";
// 合成命例：与线上样本卦同构校验（虚构问题）
test("既济变咸纳甲装卦", () => {
  const c = calculateLiuyaoChart({ lines:[9,8,7,6,7,8], datetime:"2026-10-17T16:44:00+08:00" });
  assert.equal(c.baseHexagram.name, "水火既济");
  assert.equal(c.baseHexagram.palace, "坎");
  assert.equal(c.baseHexagram.worldLine, 3);
  assert.equal(c.changedHexagram.name, "泽山咸");
  assert.deepEqual(c.movingLines, [1,4]);
  assert.equal(c.lines[0].base.stem + c.lines[0].base.branch, "己卯");
  assert.equal(c.lines[0].base.relation, "子孙");
  assert.equal(c.lines[0].sixSpirit, "青龙");
  assert.equal(c.calendar.dayGanzhi, "甲子");
  assert.deepEqual(c.calendar.xunKong, ["戌","亥"]);
  assert.ok(c.lines.some(l => l.hidden.length && l.hidden[0].relation === "妻财"));
});
test("纯卦世在六", () => {
  const c = calculateLiuyaoChart({ lines:[7,7,7,7,7,7], datetime:"2026-01-01T10:00:00+08:00" });
  assert.equal(c.baseHexagram.name, "乾为天");
  assert.equal(c.baseHexagram.worldLine, 6);
});
test("六合卦64卦纳甲地支校验", () => {
  const HE = {子:"丑",丑:"子",寅:"亥",亥:"寅",卯:"戌",戌:"卯",辰:"酉",酉:"辰",巳:"申",申:"巳",午:"未",未:"午"};
  const combine = [];
  for (let n = 0; n < 64; n++) {
    const lines = [0,1,2,3,4,5].map(i => ((n >> i) & 1) ? 7 : 8);
    const c = calculateLiuyaoChart({ lines, datetime:"2026-01-01T10:00:00+08:00" });
    const b = c.lines.map(l => l.base.branch);
    const derived = [0,1,2].every(i => HE[b[i]] === b[i+3]);
    assert.equal(c.baseHexagram.isSixCombine, derived, c.baseHexagram.name);
    if (derived) combine.push(c.baseHexagram.name);
  }
  assert.deepEqual(combine.sort(), ["天地否","地天泰","雷地豫","地雷复","泽水困","水泽节","山火贲","火山旅"].sort());
});
test("datetimeBeijing时区无关", () => {
  const c = calculateLiuyaoChart({ lines:[7,7,7,7,7,7], datetime:"2026-10-17T16:44:00+08:00" });
  assert.equal(c.calendar.datetimeBeijing, "2026-10-17T16:44");
});
test("晚子时旬空与日柱一致", () => {
  const c = calculateLiuyaoChart({ lines:[7,7,7,7,7,7], datetime:"2026-10-17T23:30:00+08:00" });
  // 23:30 sect1 日柱进次日乙丑，旬空戌亥（甲子旬）
  assert.equal(c.calendar.dayGanzhi, "乙丑");
  assert.deepEqual(c.calendar.xunKong, ["戌","亥"]);
});
