// @vitest-environment node
import { ESLint } from "eslint"
import { describe, expect, it } from "vitest"

// eslint-plugin-react and eslint-plugin-jsx-a11y run on ESLint 10 through
// npm overrides, not through declared support. A plugin that silently stops
// reporting would leave `npm run lint` green while checking nothing, so this
// lints a known-bad snippet and expects one rule from each plugin to fire.
const BAD_SNIPPET = `
import { useState } from "react"
import { missing } from "./does-not-exist"

export function Probe({ items }: { items: string[] }) {
  if (items.length) useState(0)
  const loose: any = missing
  return (
    <div>
      <img src="/x.png" />
      {items.map((i) => <span>{i}</span>)}
      {loose}
    </div>
  )
}
`

const EXPECTED_RULES = [
  "jsx-a11y/alt-text",
  "react/jsx-key",
  "react-hooks/rules-of-hooks",
  "import-x/no-unresolved",
  "@typescript-eslint/no-explicit-any",
]

describe("eslint.config.js", () => {
  it("fires a rule from every plugin on a TSX file under app/", async () => {
    const eslint = new ESLint()
    const [result] = await eslint.lintText(BAD_SNIPPET, { filePath: "app/__probe.tsx" })
    const fired = new Set(result.messages.map((m) => m.ruleId))
    for (const rule of EXPECTED_RULES) expect(fired, rule).toContain(rule)
  })
})
