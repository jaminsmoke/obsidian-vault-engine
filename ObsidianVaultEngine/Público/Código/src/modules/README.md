# modules — capacidades del producto

Cada carpeta es una capacidad con su modelo, su host (si toca Obsidian) y sus tests junto al código. Mapa vivo: se actualiza al mover o crear un módulo.

| Módulo | Qué hace |
| --- | --- |
| `documents/` | Bloques en notas (marcos `composio` y derivados) y su render/formularios. |
| `vault-system/` | Project Vault: descubrimiento, protocolos y reglas, scaffold, higiene, explorador y panel de control. |
| `workflows/` | Workflows `.workflow`: grafo de nodos en `kismet/` (documento, nodos, editor, paleta, panel Details), motor (`engine/run`, `engine/triggers`), registro, tarjetas (`cards/`) y ciclo de vida. Puerta pública: `index.ts` (parte pura en `api.ts`). Familias de nodos en `kismet/nodes/families/` y colores en `kismet/nodes/node-palette.ts`. Mapa en `workflows/README.md`. |
| `workpages/` | Páginas de trabajo que consumen salidas de workflows. |

## Reglas

- El modelo puro (sin Obsidian) se testea sin levantar la app; lo acoplado a Obsidian vive en subcarpetas `host/` o `ui/` del módulo.
- Sin dependencias entre módulos fuera de los `index.ts` públicos de cada uno.
- Al añadir/mover un módulo, actualizar esta tabla en el mismo cambio.
