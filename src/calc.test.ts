import { expect, test } from "bun:test"
import { avg, sum } from "./calc"

test("sum", () => expect(sum([1, 2, 3])).toBe(6))
test("avg", () => expect(avg([2, 4])).toBe(3))
test("avg of empty list throws", () => expect(() => avg([])).toThrow())
