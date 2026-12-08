---
tags:
  - composio
  - desarrollo
---

# 🛠️ Desarrollo

## Código

`C:\Users\jaminsmoke\Documents\Proyectos\Juegos\ObsidianComposioPlugin`

- `src/main.ts` — ciclo de vida, comandos y cachés.
- `src/api/composio.ts` — cliente REST v3.1.
- `src/ui/` — panel, ajustes y modales.
- `src/blocks/` — renderizador de bloques y helpers.
- `src/lib/` — cifrado, caché comprimida, grupos y utilidades.
- `main.js` — build que carga Obsidian.
- `src/workflows/` — motor, nodos, integración con Canvas e interfaz de workflows.
- `src/styles.css` — entradas de estilos de cada sección. El build agrupa los estilos en `styles.css`.

## Build

Los comandos están en la sección [Development del README](https://github.com/jaminsmoke/obsidian-composio-tools#development). Copia `main.js`, `manifest.json` y `styles.css` a:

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

## Documentación de desarrollo

- [[Documentación/Desarrollo/Backlog/Backlog.base|Backlog]] — tablero único de trabajo. Cada ítem tiene una nota en `Backlog/Fichas/`; al mover la tarjeta se actualiza su estado.
- `Documentación/Desarrollo/Bloques/` — tipos de bloque, variables y revisión.
- `Documentación/Desarrollo/Conexiones/` — apps conectadas; cada una guarda su catálogo por familias.
- `Documentación/Desarrollo/images/` — capturas usadas en la documentación.
- `Paneles/` — páginas funcionales que usan los bloques, fuera de la documentación.
