---
estado: Por hacer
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

## Contexto / Problema

> [!info] Situación actual
> Permitir que un workflow declare entradas con nombre, tipo y valor predeterminado. El bloque de una nota podrá proporcionar sus valores al ejecutar el flujo por identificador.
>
> **Primer caso**
>
> El workflow [[Workflows/GitHub/Repositorios sin actividad/Flujo.canvas|Repositorios sin actividad]] usa un umbral de 30 días. Un panel podrá pedir 60 o 90 días sin cambiar el Canvas y recibirá la salida nombrada `repositorios`.
>
> **Hoy en el código**
> - El nodo `start` solo tiene `value` y `workflow` (`src/workflows/nodes/types.ts:5`, `nodes/parse.ts:33-34`). El motor arranca con `value(undefined)` y `start` emite `node.value` (`engine/run.ts:70-72`, `:132`). `WorkflowController.run(path, startId, view)` no tiene ningún canal para pasar parámetros (`engine/controller.ts:50`).
> - El bloque `type: view` de una nota solo admite `canvas`, `workflow`, `start`, `output`, `base` y `label` (`ui/config.ts:7-15`, `:21-36`). La tarjeta lo resuelve con `locateWorkflow` y ejecuta (`ui/card.ts:59-75`).
> - La única plantilla de datos es `{{item.campo}}` como valor completo de un argumento (`engine/values.ts:4-18`). El umbral de 30 días está escrito a mano en la tarjeta `filtro` del Canvas (`Workflows/GitHub/Repositorios sin actividad/Flujo.canvas`, nodo `filtro`: `op: older-than-days`, `value: 30`), y `parseWorkflowNode` exige que sea un número (`nodes/parse.ts:62-64`).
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
> **Pregunta abierta:** con parámetros distintos, ¿qué ejecución actualiza la Base compartida? Opciones: (a) la última que termine gana, que es el comportamiento actual y es simple pero engañoso; (b) solo publica la ejecución con los valores predeterminados y las demás muestran su resultado solo en el panel (memoria); (c) una carpeta de publicación por conjunto de parámetros, con su propio filtro en `Resultados.base`. Mi recomendación es (b), con `publish: true` opcional en el bloque `view` para quien quiera forzarlo. Necesito tu decisión antes de implementar la publicación.
>
> **Pregunta abierta:** ¿se permite rellenar un parámetro con variables de la nota (`{{content}}`, `{{selection}}`, ver [[Variables]]) o solo con valores literales? Propongo solo literales en la primera versión.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Conservar el umbral de 30 días cuando el panel omite el parámetro.
> - [ ] Validar tipos y valores antes de consultar GitHub. Mostrar qué parámetro necesita corregirse.
> - [ ] Probar dos notas con umbrales distintos y comprobar que cada una puede mostrar el resultado de su ejecución. Definir qué ejecución actualiza la Base compartida para evitar que ambos paneles se pisen.
> - [ ] Un workflow sin `inputs` se ejecuta exactamente igual que antes, incluida la tarjeta `filtro` con `value: 30`.
> - [ ] El Canvas de repositorios declara `dias` (predeterminado 30) y una nota con `with: { dias: 60 }` cambia el resultado sin tocar el Canvas.
> - [ ] Un parámetro desconocido, de tipo incorrecto o fuera de rango falla antes de ninguna llamada a Composio (el test comprueba que `execute` no se llamó).
> - [ ] Dos paneles del mismo workflow con valores distintos pueden ejecutarse a la vez y cada uno muestra su propio resultado.
> - [ ] Pruebas en `test/workflows.test.ts` para valores predeterminados, sustitución en `if` y en `args`, y los tres errores de validación.
> - [ ] La tabla de nodos de `Workflows en Canvas` documenta `inputs`, `{{input.x}}` y `with`.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Definir el esquema de `inputs` y `with` en `nodes/types.ts` y `nodes/parse.ts`, con pruebas de parseo en `test/workflow-nodes.test.ts`.
> - [ ] Crear `src/workflows/engine/inputs.ts` (valores predeterminados, tipos, rangos, `options`) con sus pruebas.
> - [ ] Pasar `inputs` a `runWorkflow` (`engine/run.ts:31`) y a `bindings()` y `matches()` (`engine/values.ts`); permitir `{{input.x}}` en `if.value` sin romper la validación de `older-than-days` (`parse.ts:62-64`).
> - [ ] Aceptar `with` en `ui/config.ts` y propagarlo desde `WorkflowCard` hasta `WorkflowController.run`.
> - [ ] Cambiar la clave de las instantáneas y de `activePaths` a ruta + parámetros (`controller.ts:23`, `:51`).
> - [ ] Resolver la pregunta de la Base compartida y aplicarla en `controller.ts:94-101`.
> - [ ] Migrar el Canvas de repositorios: declarar `dias` en `inicio` y usar `{{input.dias}}` en `filtro`; añadir un segundo panel de prueba con 90 días.
> - [ ] Actualizar `Workflows en Canvas` y las notas de la versión.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - [[Workflows en Canvas]] (documentación de nodos que habrá que ampliar)
> - [[Repositorios sin actividad]] (panel de ejemplo)
> - [[Variables]] (variables de bloque, para la pregunta sobre `{{content}}`)
> - Plugin API: [`MarkdownPostProcessorContext`](https://docs.obsidian.md/Reference/TypeScript+API/MarkdownPostProcessorContext)
> - Relacionada: [[Llamar a un workflow desde otro Canvas]] (usa `inputs` y `with`) e [[Inspeccionar nodos y ejecuciones]] (editaría los valores predeterminados).

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
>
> ### Resumen de lo implementado
>
> ### Archivos / commits / PR
>
> ### Decisiones y desviaciones
>
> ### Pendiente / seguimiento
>
> ### Fecha de cierre y versión
