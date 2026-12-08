---
estado: Hecho
prioridad: Alta
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 10
creado: 2026-12-08
depende_de: []
propuesta:
origen: Backlog inicial
cssclasses:
  - backlog
---

# Parametrizar workflows desde las notas

> [!note] Estado en vault (2026-12-08)
> El demo con umbral `dias` ya no está bajo `Workspaces/`; vive en `src/modules/workspaces/workflows/fixtures/workflows/repositorios-sin-actividad.workflow`. El ejemplo canónico del vault es [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]]. El [[Paneles/Repositorios sin actividad|panel legado]] solo ilustra `type: view`.

## Contexto / Problema

> [!info] Situación al diseñar (histórico)
> Permitir que un workflow declare entradas con nombre, tipo y valor predeterminado. El bloque de una nota podrá proporcionar sus valores al ejecutar el flujo por identificador.
>
> **Primer caso**
>
> El workflow de repositorios sin actividad (`github.repositorios-sin-actividad`, hoy en fixtures) usaba un umbral de 30 días. Un panel podía pedir 60 o 90 días sin cambiar el Canvas y recibía la salida nombrada `repositorios`.
>
> **Hoy en el código** (líneas de entonces; la feature ya está entregada)
> - El nodo `start` solo tiene `value` y `workflow` (`src/modules/workspaces/workflows/nodes/types.ts:5`, `nodes/parse.ts:33-34`). El motor arranca con `value(undefined)` y `start` emite `node.value` (`engine/run.ts:70-72`, `:132`). `WorkflowController.run(path, startId, view)` no tiene ningún canal para pasar parámetros (`engine/controller.ts:50`).
> - El bloque `type: view` de una nota solo admite `canvas`, `workflow`, `start`, `output`, `base` y `label` (`ui/config.ts:7-15`, `:21-36`). La tarjeta lo resuelve con `locateWorkflow` y ejecuta (`ui/card.ts:59-75`).
> - La única plantilla de datos es `{{item.campo}}` como valor completo de un argumento (`engine/values.ts:4-18`). El umbral de 30 días estaba en la tarjeta `filtro` del flujo de repositorios (nodo `filtro`: `op: older-than-days`, `value: 30`), y `parseWorkflowNode` exige que sea un número (`nodes/parse.ts:62-64`).
> - La Base se publica por workflow y salida: `<paquete>/_datos/<salida>/actual` (`storage/vault.ts:44-50`), y `Resultados.base` filtra por `composio_workflow` y `composio_salida`. Dos ejecuciones con parámetros distintos reemplazarían la misma carpeta `actual`.
> - La instantánea de una ejecución se guarda por ruta de Canvas (`engine/controller.ts:23`, `:29-32`, `:57`) y `activePaths` impide dos ejecuciones simultáneas del mismo Canvas (`:51`): dos paneles con parámetros distintos compartirían resultado y se bloquearían entre sí.

## Por qué importa

> [!warning] Impacto
> Para ver 60 o 90 días hoy hay que editar la tarjeta del Canvas, y eso cambia el workflow para todas las notas. Duplicar el paquete no sirve: dos Canvas con el mismo identificador dan el error «Hay varios Canvas con el identificador…» (`canvas/locator.ts:35`). Con parámetros, un workflow pasa a ser una función reutilizable: la misma lógica y distintos valores desde cada panel. Es además la base de [[Llamar a un workflow desde otro Canvas]], que necesita pasar entradas con nombre.

## Propuesta

> [!tip] Qué haremos
> **Diseño propuesto**
> - **Declaración.** El nodo `start` admite `inputs`, con tipo, valor predeterminado y límites opcionales:
>   ```yaml
>   type: start
>   id: inicio
>   workflow: github.repositorios-sin-actividad
>   inputs:
>     dias: { type: number, default: 30, min: 0 }
>   ```
>   Tipos iniciales: `text`, `number`, `boolean` y `text` con `options` (lista cerrada). Se parsea en `nodes/parse.ts` (caso `start`) y se tipa en `nodes/types.ts` (`StartNode.inputs`).
> - **Uso.** `{{input.dias}}` como valor completo, igual que `{{item.x}}`, en `args` de `tool` y en el `value` de `if`. `bindings()` y `matches()` (`engine/values.ts`) reciben un mapa `inputs`, y `parseWorkflowNode` deja pasar la plantilla en `value` para validar el tipo ya resuelto.
> - **Entrega desde la nota.** El bloque `type: view` admite `with: { dias: 60 }` (`ui/config.ts`). `WorkflowCard` lo pasa a `plugin.workflows.run(path, start, view, params)` (`ui/card.ts:59-75`).
> - **Validación antes de la primera consulta.** Un módulo `engine/inputs.ts` aplica valores predeterminados, rechaza nombres desconocidos, comprueba tipo, rango y `options`, y falla con «El parámetro `dias` debe ser un número ≥ 0» antes de llamar a `runWorkflow`. Sin `inputs` en el workflow, todo funciona como hoy.
> - **Instantáneas por panel.** La clave pasa de `path` a `path + parámetros` (`controller.ts:23`, `:29-32`, `:51`), para que dos paneles no se pisen en memoria ni se bloqueen.
> - **Base compartida.** La lógica de `projectBaseRows` y `publishBaseRows` no cambia. Falta decidir quién publica (ver la pregunta).
>
> **Decisión (2026-12-08):** (b) con la opción de forzar. Solo publica la ejecución que usa los valores predeterminados; las demás dejan su resultado en memoria, salvo que el bloque `view` lleve `publish: true`.
>
> **Decisión (2026-12-08):** solo literales en la primera versión. Las variables de la nota ([[Variables]]) quedan para una ficha posterior.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Conservar el umbral de 30 días cuando el panel omite el parámetro.
> - [x] Validar tipos y valores antes de consultar GitHub. Mostrar qué parámetro necesita corregirse.
> - [x] Probar dos notas con umbrales distintos y comprobar que cada una puede mostrar el resultado de su ejecución. Definir qué ejecución actualiza la Base compartida para evitar que ambos paneles se pisen.
> - [x] Un workflow sin `inputs` se ejecuta exactamente igual que antes, incluida la tarjeta `filtro` con `value: 30`.
> - [x] El Canvas de repositorios declara `dias` (predeterminado 30) y una nota con `with: { dias: 60 }` cambia el resultado sin tocar el Canvas.
> - [x] Un parámetro desconocido, de tipo incorrecto o fuera de rango falla antes de ninguna llamada a Composio (el test comprueba que `execute` no se llamó).
> - [x] Dos paneles del mismo workflow con valores distintos pueden ejecutarse a la vez y cada uno muestra su propio resultado.
> - [x] Pruebas en `test/workflows.test.ts` para valores predeterminados, sustitución en `if` y en `args`, y los tres errores de validación.
> - [x] La tabla de nodos de `Workflows en Canvas` documenta `inputs`, `{{input.x}}` y `with`.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [x] Definir el esquema de `inputs` y `with` en `nodes/types.ts` y `nodes/parse.ts`, con pruebas de parseo en `test/workflow-nodes.test.ts`.
> - [x] Crear `src/modules/workspaces/workflows/engine/inputs.ts` (valores predeterminados, tipos, rangos, `options`) con sus pruebas.
> - [x] Pasar `inputs` a `runWorkflow` (`engine/run.ts:31`) y a `bindings()` y `matches()` (`engine/values.ts`); permitir `{{input.x}}` en `if.value` sin romper la validación de `older-than-days` (`parse.ts:62-64`).
> - [x] Aceptar `with` en `ui/config.ts` y propagarlo desde `WorkflowCard` hasta `WorkflowController.run`.
> - [x] Cambiar la clave de las instantáneas y de `activePaths` a ruta + parámetros (`controller.ts:23`, `:51`).
> - [x] Resolver la pregunta de la Base compartida y aplicarla en `controller.ts:94-101`.
> - [x] Migrar el Canvas de repositorios: declarar `dias` en `inicio` y usar `{{input.dias}}` en `filtro`; añadir un segundo panel de prueba con 90 días.
> - [x] Actualizar `Workflows en Canvas` y las notas de la versión.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian
> - [x] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - [[Workflows en Canvas]]
> - [[Paneles/Repositorios sin actividad|Panel legado `view`]] · fixture `src/modules/workspaces/workflows/fixtures/workflows/repositorios-sin-actividad.workflow`
> - [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]] (ejemplo canónico del vault)
> - [[Variables]] (variables de bloque)
> - Relacionada: [[Llamar a un workflow desde otro Canvas]] e [[Inspeccionar nodos y ejecuciones]]

## Implementación

> [!example]- Implementado en 0.5.6
> ### Resumen de lo implementado
> El nodo `start` declara `inputs` (`text`, `number` y `boolean`, con `min`/`max` u `options`). `resolveInputs()` aplica los valores predeterminados, rechaza nombres desconocidos y comprueba tipo, rango y opciones antes de la primera consulta; `{{input.x}}` se sustituye en `args` y en el `value` de un `if`. El bloque `view` acepta `with` y `publish`. La instantánea se guarda por ruta + parámetros y solo publica la Base la ejecución con los valores predeterminados.
>
> ### Archivos / commits / PR
> - `src/modules/workspaces/workflows/nodes/inputs.ts` y `src/modules/workspaces/workflows/engine/inputs.ts` (nuevos), `nodes/types.ts`, `nodes/parse.ts`, `engine/values.ts`, `engine/run.ts`, `engine/controller.ts`, `ui/config.ts`, `ui/card.ts`.
> - Tests: `test/workflow-inputs.test.ts` (nuevo).
> - `Workflows en Canvas.md`, `Paneles/Repositorios sin actividad.md`, `Flujo.workflow` y `release-notes.md`.
> - Commit `1faae22` · tag `0.5.6` con release publicado en GitHub (2026-12-08). CI y Release en verde.
>
> ### Decisiones y desviaciones
> - Solo publica la ejecución con los valores predeterminados; `publish: true` en el bloque `view` la fuerza.
> - `with` admite solo literales, sin variables de nota.
> - El nodo `start` sigue emitiendo su `value`: los parámetros llegan por `{{input.x}}` y no cambian los datos que viajan por las flechas.
>
> ### Verificación real (2026-12-08)
> Build 0.5.6 instalado en la bóveda. El panel de 90 días devolvió 18 resultados y la Base siguió con sus 33 filas y la misma marca de tiempo; el de 30 días terminó y actualizó la publicación. Sin errores en la consola de Obsidian.
>
> ### Pendiente / seguimiento
> - [[Llamar a un workflow desde otro Canvas]] ya puede apoyarse en `inputs` y `with`.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.6
