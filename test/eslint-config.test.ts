// @vitest-environment node
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { ESLint } from "eslint"
import react from "eslint-plugin-react"
import { describe, expect, it } from "vitest"

// eslint-plugin-react and eslint-plugin-jsx-a11y run on ESLint 10 through
// npm overrides, not through declared support. A plugin that silently stops
// reporting would leave `npm run lint` green while checking nothing, so these
// tests lint a known-bad snippet and check the resolved config.
const BAD_SNIPPET = `
import { useState } from "react"
import { missing } from "./does-not-exist"
import { SITE_NAME } from "~/lib/site"

export function Probe({ items }: { items: string[] }) {
  if (items.length) useState(0)
  const loose: any = missing
  return (
    <div>
      <img src="/x.png" />
      {items.map((i) => <span>{i}</span>)}
      {loose}
      {SITE_NAME}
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

const PROBE_PATH = "app/__probe.tsx"

// eslint-plugin-jsx-a11y ships no type declarations.
const jsxA11y = createRequire(import.meta.url)("eslint-plugin-jsx-a11y") as {
  flatConfigs: { recommended: { rules: Record<string, unknown> } }
}

async function probeConfig() {
  const config = await new ESLint().calculateConfigForFile(PROBE_PATH)
  if (!config) throw new Error(`no ESLint config applies to ${PROBE_PATH}`)
  return config
}

describe("eslint.config.js", () => {
  it("fires a rule from every plugin on a TSX file under app/", async () => {
    const [result] = await new ESLint().lintText(BAD_SNIPPET, { filePath: PROBE_PATH })
    const fired = new Set(result.messages.map((m) => m.ruleId))
    for (const rule of EXPECTED_RULES) expect(fired, rule).toContain(rule)
  })

  it("resolves the ~/ alias", async () => {
    const [result] = await new ESLint().lintText(BAD_SNIPPET, { filePath: PROBE_PATH })
    const unresolved = result.messages.filter((m) => m.ruleId === "import-x/no-unresolved")
    expect(unresolved.map((m) => m.message).join("\n")).not.toContain("~/lib/site")
  })

  it("enables every recommended rule of the overridden plugins", async () => {
    const config = await probeConfig()
    const recommended = {
      ...react.configs.flat.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
    }
    for (const rule of Object.keys(recommended)) expect(config.rules, rule).toHaveProperty(rule)
  })

  // The pin replaces "detect" (see eslint.config.js); a react bump must move it too.
  it("pins the installed React major.minor", async () => {
    const { settings } = await probeConfig()
    const pinned = (settings?.react as { version?: string } | undefined)?.version
    const installed = JSON.parse(readFileSync("node_modules/react/package.json", "utf8")).version
    expect(pinned).toBe(installed.split(".").slice(0, 2).join("."))
  })
})
