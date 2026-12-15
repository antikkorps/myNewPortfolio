import { fileURLToPath } from "node:url"
import js from "@eslint/js"
import prettier from "eslint-config-prettier/flat"
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript"
import importX from "eslint-plugin-import-x"
import jsxA11y from "eslint-plugin-jsx-a11y"
import react from "eslint-plugin-react"
import reactHooks from "eslint-plugin-react-hooks"
import { defineConfig, includeIgnoreFile } from "eslint/config"
import globals from "globals"
import tseslint from "typescript-eslint"

export default defineConfig([
  // Replaces the old --ignore-path flag: .gitignore stays the single list.
  includeIgnoreFile(fileURLToPath(new URL(".gitignore", import.meta.url))),

  js.configs.recommended,
  { languageOptions: { globals: globals.browser } },
  // Node globals only where code actually runs on Node at build or test time.
  {
    files: ["*.config.{js,ts}", "scripts/**", "test/**", "e2e/**"],
    languageOptions: { globals: globals.node },
  },

  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    extends: [
      react.configs.flat.recommended,
      react.configs.flat["jsx-runtime"],
      reactHooks.configs.flat.recommended,
      jsxA11y.flatConfigs.recommended,
    ],
    settings: {
      // "detect" calls context.getFilename(), removed in ESLint 10.
      // test/eslint-config.test.ts fails when this drifts from installed react.
      react: { version: "19.3" },
      formComponents: ["Form"],
      linkComponents: [
        { name: "Link", linkAttribute: "to" },
        { name: "NavLink", linkAttribute: "to" },
      ],
    },
  },

  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      tseslint.configs.recommended,
      importX.flatConfigs.recommended,
      importX.flatConfigs.typescript,
    ],
    settings: {
      "import-x/internal-regex": "^~/",
      "import-x/resolver-next": [createTypeScriptImportResolver({ alwaysTryTypes: true })],
    },
  },

  prettier,
])
