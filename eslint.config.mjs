import { defineConfig } from "eslint/config";
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-plugin-prettier/recommended";

export default defineConfig([
  {
    ignores: [
      "**/dist/**",
      "**/.next/**",
      "**/build/**",
      "**/coverage/**",
      "**/node_modules/**",

      "**/eslint.config.mjs",
      "**/postcss.config.mjs",
      "**/next.config.ts",
      "**/prisma.config.ts",
      "**/src/generated/**",
    ],
  },

  eslint.configs.recommended,

  ...tseslint.configs.recommended,

  prettier,

  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "prettier/prettier": [
        "error",
        {
          endOfLine: "auto",
        },
      ],
    },
  },
]);
