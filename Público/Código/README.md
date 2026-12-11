# Código — raíz del programa

Raíz npm del plugin Vault Engine (`package.json` privado). La raíz del repo/bóveda sigue siendo la del Project Vault; los artefactos de release (`main.js`, `styles.css`, `manifest.json`) se generan en la raíz del repo.

| Ruta | Qué es |
| --- | --- |
| `src/` | Código fuente TypeScript. Mapa en `src/README.md`. |
| `scripts/` | Scripts del paquete (p. ej. bump de versión). |
| `esbuild.config.mjs` | Build a `main.js` + `styles.css` en la raíz del repo. |
| `tsconfig.json`, `eslint.config.mjs` | Tipos y lint del paquete. |
| `vault.json` | Protocolo de esta subbóveda (tipo `codigo`, zona `public`). No mover sin revisar el Vault System. |

## Comandos (desde esta carpeta)

```bash
bun run build   # tsc + esbuild (production)
bun test        # tests del paquete
bun run lint
```

## Reglas

- Pruebas y build se lanzan desde aquí, no desde la raíz del repo.
- `node_modules/` es ruido: está filtrado en Obsidian y en git; nunca referenciarlo desde notas.
- Mapa vivo: si se mueve una carpeta de `src/`, actualizar `src/README.md` en el mismo cambio.
