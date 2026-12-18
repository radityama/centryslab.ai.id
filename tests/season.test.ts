import { expect, test } from "bun:test";
import { isHolidaySeason } from "../src/lib/season";

test("holiday season runs Dec 20 through Jan 1 in local time", () => {
  expect(isHolidaySeason(new Date(2026, 11, 19))).toBe(false);
  expect(isHolidaySeason(new Date(2026, 11, 20))).toBe(true);
  expect(isHolidaySeason(new Date(2026, 11, 25))).toBe(true);
  expect(isHolidaySeason(new Date(2027, 0, 1))).toBe(true);
  expect(isHolidaySeason(new Date(2027, 0, 2))).toBe(false);
  expect(isHolidaySeason(new Date(Number.NaN))).toBe(false);
});
