import { expect, test } from "bun:test"
import { avg, pct, sum } from "./calc"

test("sum", () => expect(sum([1, 2, 3])).toBe(6))
test("avg", () => expect(avg([2, 4])).toBe(3))
test("avg of empty list throws", () => expect(() => avg([])).toThrow())
test("pct", () => expect(pct(1, 4)).toBe(25))
test("pct of zero part", () => expect(pct(0, 5)).toBe(0))
test("pct above 100", () => expect(pct(3, 2)).toBe(150))
test("pct with a negative total", () => expect(pct(1, -4)).toBe(-25))
test("pct with total 0 throws", () => expect(() => pct(1, 0)).toThrow())
test("pct is exact for whole-number ratios", () => {
  expect(pct(7, 100)).toBe(7)
  expect(pct(29, 100)).toBe(29)
  expect(pct(57, 100)).toBe(57)
})
test("pct with non-finite input throws", () => {
  expect(() => pct(1, NaN)).toThrow()
  expect(() => pct(1, Infinity)).toThrow()
  expect(() => pct(1, -Infinity)).toThrow()
  expect(() => pct(NaN, 5)).toThrow()
  expect(() => pct(Infinity, 5)).toThrow()
  expect(() => pct(-Infinity, 5)).toThrow()
})
test("pct with non-finite part and total 0 reports the non-finite input", () => {
  expect(() => pct(NaN, 0)).toThrow("pct needs finite numbers")
  expect(() => pct(Infinity, 0)).toThrow("pct needs finite numbers")
})
test("pct does not overflow on large finite inputs", () => {
  expect(pct(1e307, 1e307)).toBe(100)
  expect(pct(-1e307, 1e308)).toBeCloseTo(-10)
})
test("pct with a result too large to represent throws", () => {
  expect(() => pct(1, 1e-320)).toThrow("pct result out of range")
})
