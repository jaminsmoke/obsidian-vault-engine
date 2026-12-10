---
tags:
  - composio
  - desarrollo
  - arquitectura
  - workspaces
---
# 🗂️ Workspaces

> [!summary] Qué guarda esta carpeta
> El modelo interno de los paquetes del vault. Un workspace contiene un workflow principal, una work page opcional y una Base opcional. Los workflows y las work pages viven **dentro** del workspace, no al mismo nivel.

## Mapa

```text
Workspaces/
  GitHub/                         # family opcional (un nivel)
    Repositories List/            # workspace
      workspace.json              # manifiesto
      Flujo.workflow              # workflow principal
      Repositories List.workpage  # work page
  Dataview/
    Cobertura de herramientas/
      workspace.json
      Flujo.workflow
      Cobertura de herramientas.workpage
```

> [!note] Esquema
> Las imágenes de esta carpeta son esquemas con los nombres y textos reales del paquete, como las de [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]]. No son capturas del explorador de Obsidian; las capturas reales quedan para [[Documentación/Desarrollo/Backlog/Fichas/Documentar la arquitectura de workspaces y workflows|P119]].

![[Documentación/Desarrollo/Arquitectura/Workspaces/Imagenes/Árbol de workspaces.svg]]

El mismo mapa dibujado: una *family* agrupa sin manifiesto, y solo la carpeta con `workspace.json` es workspace. Los workflows y la work page viven dentro de esa carpeta.

## Notas

| Nota | Qué fija |
| --- | --- |
| [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows\|Workflows]] | Formato `.workflow`, editor, ejecución y puertos. |
| [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias de nodos\|Familias de nodos]] | Cinco familias, diez tipos, destinos, colores, iconos y cabeceras. |
| [[Documentación/Desarrollo/Arquitectura/Workspaces/Workpages/Workpages\|Workpages]] | Formato `.workpage`, secciones, banner y ejecución de workflows. |

## Qué es un workspace

Un workspace es una carpeta bajo `Workspaces/` con un `workspace.json` que declara un identificador, un workflow principal y, si existen, su work page y su Base.

- **Plano:** `Workspaces/Mi workspace/workspace.json` (profundidad 1).
- **Con family:** `Workspaces/GitHub/Repositories List/workspace.json` (profundidad 2).
- La family no lleva manifiesto. Si lo lleva, la carpeta no se trata como family.
- Una carpeta sin `workspace.json` no es un workspace, aunque tenga workflows.
- Un workspace puede tener más de un `.workflow`, pero el manifiesto declara el principal.

## Manifiesto

```json
{
  "composioWorkspaceVersion": 1,
  "id": "github.repositories-list",
  "title": "Repositories List",
  "family": "GitHub",
  "workflow": "Flujo.workflow",
  "workpage": "Repositories List.workpage"
}
```

| Campo | Obligatorio | Regla |
| --- | --- | --- |
| `composioWorkspaceVersion` | Sí | Debe ser `1`. |
| `id` | Sí | Identificador estable. Es el nombre que usan los nodos `call` y las work pages. |
| `title` | Sí | Nombre visible en el árbol y en la interfaz. |
| `family` | No | Etiqueta de la family. No cambia la ruta. |
| `workflow` | Sí | Nombre de un `.workflow` de la misma carpeta. Sin barras ni `..`. |
| `workpage` | No | Nombre de un `.workpage` de la misma carpeta. |
| `base` | No | Nombre de una `.base` de la misma carpeta. |

Reglas de validación:

- `workflow` debe terminar en `.workflow`, `workpage` en `.workpage` y `base` en `.base`.
- Los tres nombres son relativos a la carpeta del workspace. No se admiten rutas.
- Si falta un campo obligatorio o la versión no es `1`, el manifiesto se rechaza con un mensaje que nombra el campo.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Imagenes/Manifiesto.svg]]

El `workspace.json` del ejemplo, con las tres lecturas que importan: la versión, el `id` estable (contrato de llamadas y work pages) y los nombres de archivo de la misma carpeta.

## Ciclo de vida

1. **Detección.** El plugin busca `workspace.json` en `Workspaces/` y sus dos primeros niveles.
2. **Etiquetas.** El explorador marca `workspaces`, `family` y `workspace`. La family no ejecuta.
3. **Creación.** Los comandos crean la carpeta, el manifiesto y un workflow mínimo. La work page y la Base son opcionales.
4. **Apertura.** El workflow se abre en su vista de grafo. La work page ejecuta el workflow y muestra una salida nombrada.
5. **Publicación.** Solo el manifiesto identifica el paquete. Una family o una carpeta suelta no publican nada.

> [!info] Ajuste de workspaces
> En Ajustes, **Usar Workspaces** activa la raíz. Al desactivarlo, la carpeta se conserva y deja de usarse. La creación desde el árbol usa el mismo manifiesto.

## Ejemplo real

`Workspaces/GitHub/Repositories List/`:

- `workspace.json` declara `id: github.repositories-list`.
- `Flujo.workflow` lista repositorios y los devuelve con `name: repositorios`.
- `Repositories List.workpage` pide esa salida y la muestra.
- El nodo `call` de otro workflow puede llamar a `github.repositories-list` por ese `id`.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Imagenes/Ejemplo real.svg]]

Las tres piezas enlazadas: el manifiesto declara el workflow, el grafo publica la salida `repositorios` con un `return` y la work page la pide por ese nombre. El grafo vive en el `.workflow`; la work page no lo guarda.

## Cómo queremos que sea

> [!tip] Reglas de diseño
> - El paquete es **declarativo**: carpeta, manifiesto y archivos. No hay código del plugin dentro del workspace.
> - Un workspace tiene **un workflow principal**. Los workflows y las work pages viven dentro de la carpeta del workspace.
> - El `id` es estable y legible. Cambiarlo rompe llamadas y work pages; se trata como un cambio de contrato.
> - La family solo agrupa. No añade comportamiento ni ejecuta.
> - La work page y la Base son opcionales. El mínimo es manifiesto + `.workflow`.

## Regla de mantenimiento

> [!tip] Cómo se actualiza
> - Esta carpeta describe el **estado actual** y la **intención**. No es un historial: el historial vive en las fichas del backlog.
> - Si cambia el formato, el manifiesto, un workflow o una work page, se actualiza la nota en el mismo cambio.
> - La guía pública [`docs/workflows.md`](https://github.com/jaminsmoke/obsidian-composio-tools/blob/main/docs/workflows.md) sigue siendo la referencia para el usuario. Aquí se explica la arquitectura y se enlaza a la guía; no se copia entera.

## Código

- `src/modules/workspaces/packages/manifest/format.ts`: parseo, validación y serialización del manifiesto.
- `src/modules/workspaces/packages/lifecycle/create.ts`: creación de workspace y workflow mínimo.
- `src/modules/workspaces/paths.ts`: raíz y profundidad.
- `docs/workflows.md`: guía pública.

## Enlaces

- [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias de nodos|Familias de nodos]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workpages/Workpages|Workpages]].
- [[Documentación/Desarrollo/Backlog/Fichas/Documentar la arquitectura de workspaces y workflows|P119]].
