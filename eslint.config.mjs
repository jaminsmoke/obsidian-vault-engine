import { defineConfig } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
  {
    ignores: [
      "node_modules/**",
      "main.js",
      "ComposioPluginVault/**",
    ],
  },
  ...obsidianmd.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          maximumDefaultProjectFileMatchCount_THIS_WILL_SLOW_DOWN_LINTING: 40,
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
      // Tope de tamaño de módulo (fase 0 monolitos). Aviso ahora; error en CI al cerrar el ítem.
      "max-lines": [
        "warn",
        {
          max: 800,
          skipBlankLines: true,
          skipComments: true,
        },
      ],
    },
  },
]);
