/** Adds all numbers in the list. Returns 0 for an empty list. */
export function sum(xs: number[]): number {
  return xs.reduce((a, b) => a + b, 0)
}

/** Arithmetic mean of the list. Throws on an empty list. */
export function avg(xs: number[]): number {
  if (xs.length === 0) throw new Error("avg of empty list")
  return sum(xs) / xs.length
}

/** part as a percentage of total. Throws on a total of 0, non-finite input, or a result too large to represent. */
export function pct(part: number, total: number): number {
  if (!Number.isFinite(part) || !Number.isFinite(total)) {
    throw new Error("pct needs finite numbers")
  }
  if (total === 0) throw new Error("pct with total 0")
  // Multiply first so whole-number ratios stay exact (7/100 -> 7, not
  // 7.000000000000001); divide first only if part * 100 overflows.
  let result = (part * 100) / total
  if (!Number.isFinite(result)) result = (part / total) * 100
  if (!Number.isFinite(result)) throw new Error("pct result out of range")
  return result
}
