// import { defineConfig, globalIgnores } from "eslint/config";
// import nextVitals from "eslint-config-next/core-web-vitals";
// import nextTs from "eslint-config-next/typescript";

// const eslintConfig = defineConfig([
//   ...nextVitals,
//   ...nextTs,
//   // Override default ignores of eslint-config-next.
//   globalIgnores([
//     // Default ignores of eslint-config-next:
//     ".next/**",
//     "out/**",
//     "build/**",
//     "next-env.d.ts",
//   ]),
// ]);

// export default eslintConfig;

import { defineConfig, FlatRuleKey } from "eslint/config"; // Импортируем новые элементы
import tsParser from "@typescript-eslint/parser"; // Импортируем парсер
import prettierPlugin from "eslint-plugin-prettier"; // Импортируем плагин Prettier
import typescriptEslintPlugin from "@typescript-eslint/eslint-plugin"; // Импортируем плагин TS
import nextPlugin from "@next/eslint-plugin-next"; // Импортируем плагин Next.js

// Импортируем базовые конфиги Next.js
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTsBase from "eslint-config-next/typescript";

// Игнорируемые файлы
import { ignorePatterns } from "eslint-config-next";

const eslintConfig = defineConfig([
  // 1. Базовые правила Next.js
  ...nextVitals,

  // 2. Конфигурация для TypeScript-файлов
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsParser, // Указываем парсер TypeScript
      parserOptions: {
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },
    plugins: {
      // Плагин Next.js
      "@next/next": nextPlugin,
      // Плагин TypeScript
      "@typescript-eslint": typescriptEslintPlugin,
      // Плагин Prettier
      prettier: prettierPlugin,
    },
    rules: {
      "@next/next/no-html-link-for-pages": "error",
      // Интеграция Prettier в Flat Config часто делается через отдельный плагин или конфигурацию

      "@typescript-eslint/no-explicit-any": "error",
    },
  },

  {
    ignores: [
      ...ignorePatterns, // Стандартные игноры из Next.js
      "out/**",
      "build/**",
    ],
  },
]);

export default eslintConfig;
