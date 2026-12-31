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
