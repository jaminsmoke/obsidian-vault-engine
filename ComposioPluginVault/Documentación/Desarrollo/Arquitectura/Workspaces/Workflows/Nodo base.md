---
tags:
  - composio
  - desarrollo
  - arquitectura
  - workflows
  - nodos
---
# Nodo base

> [!summary] En una frase
> Un nodo es una tarjeta `composio-workflow` dentro del `.workflow`. Es el elemento del que se compone el grafo: cada tarjeta guarda un bloque YAML válido y el Canvas nativo la dibuja tal cual.

## Qué comparte todo nodo

Todos los tipos comparten la misma base (`NamedNode` en `nodes/types.ts`):

| Campo | Regla |
| --- | --- |
| `type` | El discriminante. Elige el tipo y, por él, su familia. Diez valores: `event`, `tool`, `call`, `dataview`, `templater`, `for`, `set`, `if`, `print`, `return`. |
| `id` | Identificador de la tarjeta en el grafo. No cambia al cambiar de destino; las conexiones apuntan a él. |
| `label` | Título visible opcional. Si falta, se usa el título del tipo. |

Ejemplo mínimo, con los tres campos de la base:

```text
type: tool
id: consulta
label: Listar repositorios
```

## Qué añade cada tipo

El `type` real se guarda en el archivo; la familia es solo presentación (ver [[Familias de nodos]]). Cada tipo añade sus campos propios:

| Tipo | Familia | Campos propios | Salida |
| --- | --- | --- | --- |
| `event` | Evento | `event` (`manual`, `page-open`, `custom`), `value?`, `workflow?`, `inputs?`, `vars?`, `name?` | Inicia; puede declarar entradas y variables. |
| `tool` | Llamada | `tool`, `account?`, `args`, `paginate?` | JSON libre de la acción. |
| `call` | Llamada | `workflow`, `with?`, `output?` | La salida del workflow llamado. |
| `dataview` | Llamada | `query`, `limit?`, `origin?` | Lista de filas. |
| `templater` | Llamada | `template`, `folder?`, `name?`, `open?` | Ruta o lista de rutas. |
| `if` | Control | `path?`, `op`, `value?` | Bifurca con Sí/No. |
| `for` | Control | `path?` | Repite el paso por `{{item}}`. |
| `set` | Variable | `name`, `value` | Guarda una variable (`vars`). |
| `print` | Salida | `format`, `item?`, `link?`, `columns`, `sort?` | Muestra en la tarjeta. |
| `return` | Salida | `name`, `base?` | Publica una salida nombrada. |

## Tarjeta y bloque

- El bloque `composio-workflow` es la fuente. La cabecera HTML se construye desde él; no es un estado guardado aparte.
- La posición (`x`, `y`, `width`, `height`) es del Canvas, no del nodo. Cambiar de destino conserva `id`, `label` y posición.
- Un solo bloque por tarjeta: dos bloques `composio-workflow`, un `id` duplicado o una salida sin nombre hacen fallar la lectura del grafo.

## Documentos por tipo

Cada tipo tiene su documento en [[Familias de nodos]]: el de su familia y el suyo propio (Evento/Inicio, los cuatro destinos de Llamada, Condición y Recorrer lista, Asignar variable, Mostrar y Devolver).

## Código

- `src/modules/workspaces/workflows/nodes/types.ts`: la base (`NamedNode`) y los diez tipos del grafo.
- `src/modules/workspaces/workflows/nodes/parse.ts`: validación de cada tipo al leer el grafo.
- `src/modules/workspaces/workflows/nodes/library.ts`: catálogo con título, icono, prefijo, ayuda y tamaño.
- `src/modules/workspaces/workflows/document/format.ts`: lectura y serialización del `.workflow`.
- `src/modules/workspaces/workflows/ui/card/appearance.ts`: cabecera construida desde el bloque.

## Enlaces

- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]].
- [[Familias de nodos]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workspaces|Workspaces]].
