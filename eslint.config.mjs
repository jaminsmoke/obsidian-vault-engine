import { defineConfig } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
  {
    ignores: [
      "node_modules/**",
      "main.js",
      "ComposioPluginVault/**",
      "docs/**",
    ],
  },
  ...obsidianmd.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: [
            "eslint.config.*",
            "esbuild.config.mjs",
            "scripts/*.mjs",
            "scripts/*.ts",
            "test/*.ts",
          ],
        },
      },
    },
    rules: {
      // La interfaz del plugin está en español; la regla asume texto en inglés.
      "obsidianmd/ui/sentence-case": "off",
    },
  },
]);
