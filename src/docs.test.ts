import { expect, test } from "bun:test"

test("every exported function has a doc comment", async () => {
  const lines = (await Bun.file(new URL("./calc.ts", import.meta.url)).text()).split("\n")
  const undocumented = lines.flatMap((line, i) =>
    line.startsWith("export function") && !lines[i - 1]?.trim().endsWith("*/") ? [line] : [])
  expect(undocumented).toEqual([])
})
