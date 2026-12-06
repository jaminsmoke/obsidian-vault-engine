---
tags:
  - composio
  - desarrollo
---

# 🛠️ Desarrollo

## Código

`C:\Users\jaminsmoke\Documents\Proyectos\Juegos\ObsidianComposioPlugin`

- `src/main.ts` — plugin, panel, ajustes, Connect Link.
- `src/composio.ts` — cliente REST v3.1.
- `src/secure.ts` — cifrado con `safeStorage`.
- `main.js` — build que carga Obsidian.
- `README.md` — guía rápida.

## Build

```bash
bun install
bun run build
```

Copia `main.js`, `manifest.json` y `styles.css` a:

```text
<vault>/.obsidian/plugins/composio-tools/
```

## Bóvedas

- **Freemings**: `C:\Users\jaminsmoke\Documents\Proyectos\Juegos\Lemmings3D\docs`.
- **Plugin**: `C:\Users\jaminsmoke\Documents\Proyectos\Juegos\ComposioPluginVault`.

El plugin está instalado en las dos. La key cifrada se copió con la bóveda; funciona en el mismo usuario de Windows.

## API

- Base: `https://backend.composio.dev/api/v3.1`.
- Catálogo: `GET /tools`.
- Sesión: `POST /tool_router/session`.
- Ejecución: `POST /tool_router/session/{id}/execute`.
- Conexión: `POST /tool_router/session/{id}/link`.
- Cuentas: `GET /connected_accounts`.

## Próximo

1. Segunda app conectada (Gmail o Slack) y su ficha; necesita autorización OAuth del usuario.
2. Fichas menores: issues asignados y comentario en issue o PR.

## Hecho

- `type: fields`: varios datos de una llamada en un solo bloque (v0.3).
- Fichas de ramas, workflows, notificaciones, búsqueda y crear PR.
- `type: table`, `type: form` y `insert` en botones (v0.2).
- `getTool()` dentro de `try`: un slug inexistente muestra el error en vez de quedarse en «Cargando…».

Detalles menores pendientes: `result: notice` sigue pintando el resultado en línea, y `confirm: true` no se aplica a tools de lectura.
