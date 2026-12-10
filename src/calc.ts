/** Adds all numbers in the list. Returns 0 for an empty list. */
export function sum(xs: number[]): number {
  return xs.reduce((a, b) => a + b, 0)
}

/** Arithmetic mean of the list. Throws on an empty list. */
export function avg(xs: number[]): number {
  if (xs.length === 0) throw new Error("avg of empty list")
  return sum(xs) / xs.length
}

/** Limits x to the inclusive range lo..hi. Throws when lo > hi or when x, lo or hi is NaN. */
export function clamp(x: number, lo: number, hi: number): number {
  if (Number.isNaN(x) || Number.isNaN(lo) || Number.isNaN(hi)) throw new Error("clamp: NaN argument")
  if (lo > hi) throw new Error(`clamp: lo (${lo}) > hi (${hi})`)
  return Math.min(Math.max(x, lo), hi)
}
