export function sum(xs: number[]): number {
  return xs.reduce((a, b) => a + b, 0)
}

export function avg(xs: number[]): number {
  if (xs.length === 0) throw new Error("avg of empty list")
  return sum(xs) / xs.length
}

export function pct(part: number, total: number): number {
  if (total === 0) throw new Error("pct with total 0")
  if (!Number.isFinite(part) || !Number.isFinite(total)) {
    throw new Error("pct needs finite numbers")
  }
  return (part * 100) / total
}
