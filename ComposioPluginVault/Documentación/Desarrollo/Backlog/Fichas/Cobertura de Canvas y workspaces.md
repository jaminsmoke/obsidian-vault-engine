---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 365
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Cobertura del motor y los nodos]]"
propuesta: P41
origen: Huecos de cobertura en Canvas y workspaces
cssclasses:
  - backlog
---

# Cobertura de Canvas y workspaces

## Contexto / Problema

> [!info] Situación actual
> El formato de Canvas y de workspace ya tiene buenos tests (`document/format`, `document/rewrite`, `workspace/format`, `workspace/gates`), pero quedan módulos de la misma área sin test hermano:
>
> - `src/modules/workspaces/workflows/document/graph.ts`
> - `src/modules/workspaces/workflows/canvas/placement.ts`
> - `src/modules/workspaces/packages/manifest/package.ts`
>
> `graph` y `placement` se ejercen de forma indirecta desde los tests de formato, workflow y nodos, pero no tienen un test propio que fije su contrato. `workspace/package` no tiene cobertura directa. El detalle está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].

## Por qué importa

> [!warning] Impacto
> - `document/graph` interpreta el documento y construye el grafo que ejecuta el motor; un borde o nodo mal leído cambia el resultado de un workflow.
> - `canvas/placement` decide dónde se insertan nodos y aristas; sus errores se ven como layouts raros o Canvas corruptos.
> - `workspace/package` conecta la carpeta del workspace con su manifiesto; un fallo deja workspaces que no se abren o se duplican.
> - Estos módulos están en el camino de edición del usuario y son más baratos de probar que la UI.

## Propuesta

> [!tip] Qué haremos
> Crear tests hermanos para `graph`, `placement` y `package`, reutilizando los fixtures de `src/modules/workspaces/workflows/fixtures/` cuando aporten un caso real.
>
> - **`graph`**: nodos, aristas, referencias inválidas, Canvas sin versión y grafos vacíos.
> - **`placement`**: posición de inserción, colisiones y límites del Canvas.
> - **`package`**: lectura/escritura del manifiesto, rutas y carpetas incompletas.
> - Si `package` necesita `Vault` de Obsidian, se separa la parte pura de rutas y manifiesto y se prueba esa parte; la parte acoplada se anota como exenta.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `src/modules/workspaces/workflows/document/graph.test.ts`, `placement.test.ts` y `src/modules/workspaces/packages/manifest/package.test.ts` existen.
> - [x] Los casos cubren datos inválidos y grafos/carpetas incompletos.
> - [x] Los fixtures usados viven en `src/modules/workspaces/workflows/fixtures/`, no en una carpeta raíz. → No hicieron falta fixtures nuevos.
> - [x] [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] refleja la nueva cobertura directa.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Sin cambios de comportamiento del plugin.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar exports y dependencias de `document/graph` y `canvas/placement`.
> - [x] Escribir `graph.test.ts` y `placement.test.ts`.
> - [x] Revisar `workspace/package` y separar la lógica pura: `manifestFoldersInTree` ya no usa `instanceof` de Obsidian.
> - [x] Escribir `package.test.ts`.
> - [x] Reutilizar o ampliar los fixtures de workflows. → No hicieron falta.
> - [x] Actualizar cobertura y verificar.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests nuevos en verde.
> - [x] Casos de grafo vacío, referencia rota y carpeta incompleta incluidos.
> - [x] Fixtures sin duplicados ni rutas absolutas.
> - [x] Build y lint sin excepciones nuevas.
> - [x] Cobertura actualizada.
> - [x] Release 0.5.37 publicado.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - Anterior: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura del motor y los nodos|P40]].
> - Siguiente: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

## Implementación

> [!example]- Implementación 2026-12-08 (cierre 0.5.37)
>
> ### Resumen
> 3 tests hermanos nuevos para Canvas y workspaces. Incluye una extracción mínima para poder probar `package.ts` sin Obsidian.
>
> ### Tests añadidos
>
> | Módulo | Test | Qué fija |
> | --- | --- | --- |
> | `document/graph` | `graph.test.ts` | bloque de tarjeta, ids duplicados, salidas repetidas, tope de 64, aristas, etiquetas de `if`, ciclos |
> | `canvas/placement` | `placement.test.ts` | posición libre, hueco ocupado, grupos ignorados y respaldo |
> | `workspace/package` | `package.test.ts` | árbol de manifiestos, respaldo por `getFiles`, `workspaceCheck` y ruta válida |
>
> ### Extracción
> - `manifestFoldersInTree(root)` sustituye el recorrido con `instanceof TFile`/`TFolder` por una comprobación estructural (`children` + `path`). `workspaceManifestFolders` conserva el respaldo por `getFiles`.
> - Efecto: `package.ts` ya no importa `TFile`/`TFolder` en tiempo de ejecución y se puede probar con un `Vault` simulado. El bundle crece ~0.1 kb por el helper.
>
> ### Decisión
> - **Sin fixtures nuevos:** los casos de grafo y colocación se construyen en el propio test; los fixtures de workflows no aportaban nada aquí.
>
> ### Resultado
> - 55 archivos de test, 479 casos, 1 836 expectativas.
> - `bun test`, `bun run build` y `bun run lint` en verde.
> - Cobertura directa: 55 módulos; indirecta: 3; sin test hermano: 66.
