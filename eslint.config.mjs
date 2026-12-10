import { defineConfig } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
  {
    ignores: [
      "node_modules/**",
      "main.js",
      ".obsidian/**",
      "Privado/**",
      "Público/Documental/**",
      "Público/Lógica/**",
      // Sondas Node/bun (p. ej. OAuth); no son código del plugin.
      "scripts/**",
      "Público/Código/src/modules/workspaces/workflows/editor/wasm/editor.mjs",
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
          ],
        },
      },
    },
    rules: {
      // Copy en es/en vía i18n; la regla asume inglés fijo en el código fuente.
      "obsidianmd/ui/sentence-case": "off",
      // Tope de tamaño de módulo; error en CI tras cerrar monolitos.
      "max-lines": [
        "error",
        {
          max: 800,
          skipBlankLines: true,
          skipComments: true,
        },
      ],
    },
  },
]);
