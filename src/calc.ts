/** Adds all numbers in the list. Returns 0 for an empty list. */
export function sum(xs: number[]): number {
  return xs.reduce((a, b) => a + b, 0)
}

/** Arithmetic mean of the list. Throws on an empty list. */
export function avg(xs: number[]): number {
  if (xs.length === 0) throw new Error("avg of empty list")
  return sum(xs) / xs.length
}
