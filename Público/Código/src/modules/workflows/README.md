# workflows — mapa del módulo

Puerta pública: `index.ts`. Su parte pura (sin Obsidian, usable en tests de otros módulos) está en `api.ts`. Fuera del módulo no se importan rutas internas.

| Carpeta / archivo | Rol |
| --- | --- |
| `kismet/` | Todo el grafo de nodos. |
| `kismet/document/` | Formato `.workflow` (JSON de tarjetas y flechas), lectura del grafo y reescritura de tarjetas. |
| `kismet/nodes/` | Tipos de nodo, parseo, resúmenes y pines. `definition.ts` es el contrato `NodeDefinition`; `library.ts` es el registro central; `node-palette.ts`, la única fuente de color; `parse.ts` valida lo común y delega en cada familia (`fields.ts` son los helpers compartidos). |
| `kismet/nodes/families/<familia>/` | Todo lo propio de cada familia: `index.ts` declara sus tipos (y los subtipos de Evento) y `parse.ts` los valida. `event/` añade presentación, horarios (`schedule.ts`) y entradas (`inputs.ts`, `input-rows.ts`); `call/`, presentación, destino, contrato y tools de lectura/escritura (`read-tools.ts`); `vault/`, la cascada de solo lectura del Project Vault (`ops.ts`). |
| `kismet/editor/` | Editor propio de `.workflow`: `view.ts`, `surface.ts`, `commands.ts`, `styles.css`. |
| `kismet/editor/renderer/` | Renderer Canvas 2D: geometría, cámara, iconos y contraste. |
| `kismet/editor/scene/` | Escena (nodos, pines, cables), documento editable, historial, controles y eventos. |
| `kismet/palette/` | Selector de nodos por familia y tipo. |
| `kismet/details/` | Panel lateral Details: kit `ui/`, vista de nodo y propiedades por familia (`properties/`). |
| `engine/` | Motor. `controller.ts` orquesta (registro, dedup de ejecuciones, snapshots y disparos); `snapshots.ts` guarda el estado observable de cada ejecución. |
| `engine/run/` | Ejecución del grafo (`run.ts`, `execution.ts`), valores, entradas y su formulario, `run-key.ts`, llamadas anidadas, acceso lógico, trazas, publicación en Base y confirmación de escritura. |
| `engine/triggers/` | Disparos automáticos: `dispatcher.ts` (`file-open`, `file-modify`, `interval`, `schedule`, `page-open`), filtro `note-match.ts`, guardas, política, debounce/reloj y registro en el plugin. |
| `registry/` | Índice de workflows y eventos del vault. |
| `storage/` | Publicación de salidas en `.base`. |
| `cards/` | Tarjeta de panel `type: view` (`card/`), configuración, evento custom y su hoja `card.css` (el panel Details tiene la suya, `kismet/details/details.css`). |
| `lifecycle/` | Comandos (`commands.ts`), creación y validación de workflows y work pages; los modales viven en `lifecycle/modals/`. |
| `templates/` | Plantillas de workflow nuevo. |
| `shared/` | Extensiones de archivo, fence `ve-workflow`, referencias a Base y selector genérico. |
| `host.ts` | `WorkflowHost`: lo que el módulo necesita del plugin. |
| `run-types.ts` | Tipos neutros de una ejecución (estado de nodo, resultados, trazas). |
| `__fixtures__/` | Workflows y work pages de ejemplo que leen los tests. |

## Reglas

- `kismet/` no depende de `cards/` salvo para pintar resultados (`cards/card/output`); `cards/` sí usa `kismet/`.
- Sin ciclos entre subcarpetas (`kismet/document`, `kismet/nodes`, `engine`, …). En `engine/`, `triggers/` no importa `controller.ts` y `run/` no importa `triggers/` salvo la política (`trigger-policy.ts`).
- Los `.canvas` antiguos se siguen leyendo y ejecutando, pero ya no hay adaptador del Canvas nativo (P240).
- Sin exports internos muertos: `npm run knip` también pasa `knip --include exports,types` con `knip.workflows.json`, limitado a `workflows/` (P253). Fuera del módulo quedan exports sin usar heredados que no se tocan aquí.
