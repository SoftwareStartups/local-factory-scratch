export function sum(xs: number[]): number {
  return xs.reduce((a, b) => a + b, 0)
}

export function avg(xs: number[]): number {
  if (xs.length === 0) throw new Error("avg of empty list")
  return sum(xs) / xs.length
}
