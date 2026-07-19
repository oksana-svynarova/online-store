import baseConfig from "../../eslint.config.mjs";

import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

const testFiles = ["src/**/*.spec.ts", "test/**/*.ts"];

export default defineConfig([
  ...baseConfig,
  ...tseslint.configs.recommendedTypeChecked,

  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
      globals: {
        ...globals.node,
      },

      sourceType: "commonjs",
    },
  },
  {
    rules: {
      "@typescript-eslint/no-floating-promises": "warn",
      "@typescript-eslint/no-unsafe-assignment": "warn",
      "@typescript-eslint/no-unsafe-call": "warn",
      "@typescript-eslint/no-unsafe-member-access": "warn",
      "@typescript-eslint/no-unsafe-return": "warn",
      "@typescript-eslint/no-unsafe-argument": "warn",
    },
  },
  {
    files: testFiles,
    ...tseslint.configs.disableTypeChecked,
    languageOptions: {
      parserOptions: {
        projectService: false,
      },
      globals: {
        ...globals.jest,
      },
    },
  },
]);
