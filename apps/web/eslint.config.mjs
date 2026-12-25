import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import noUnnecessaryEffects from "eslint-plugin-react-you-might-not-need-an-effect";
import turbo from "eslint-plugin-turbo";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  turbo.configs["flat/recommended"],
  noUnnecessaryEffects.configs.strict,
  {
    // Type-aware rule: reports promises that are left unhandled.
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: { parserOptions: { projectService: true } },
    rules: { "@typescript-eslint/no-floating-promises": "error" },
  },
  // Turns off formatting rules that conflict with Prettier.
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
