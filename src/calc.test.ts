import { expect, test } from "bun:test"
import { avg, clamp, sum } from "./calc"

test("sum", () => expect(sum([1, 2, 3])).toBe(6))
test("avg", () => expect(avg([2, 4])).toBe(3))
test("avg of empty list throws", () => expect(() => avg([])).toThrow())
test("clamp within range", () => expect(clamp(5, 0, 10)).toBe(5))
test("clamp below lo", () => expect(clamp(-3, 0, 10)).toBe(0))
test("clamp above hi", () => expect(clamp(42, 0, 10)).toBe(10))
test("clamp at bounds", () => {
  expect(clamp(0, 0, 10)).toBe(0)
  expect(clamp(10, 0, 10)).toBe(10)
})
test("clamp with lo === hi", () => expect(clamp(7, 3, 3)).toBe(3))
test("clamp throws when lo > hi", () => expect(() => clamp(1, 5, 2)).toThrow())
test("clamp throws when x is NaN", () => expect(() => clamp(NaN, 0, 1)).toThrow())
test("clamp throws when a bound is NaN", () => {
  expect(() => clamp(5, NaN, 10)).toThrow()
  expect(() => clamp(5, 0, NaN)).toThrow()
})
