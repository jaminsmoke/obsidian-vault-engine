---
estado: Hecho
prioridad: Alta
area: Workflows
tipo: Mejora
esfuerzo: S
orden: 445
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Consolidar la integración con Dataview]]"
propuesta: P57
origen: P56; la consulta es estática y no se puede reutilizar con otro parámetro
cssclasses:
  - backlog
---

# Parámetros en consultas de Dataview

## Contexto / Problema

> [!info] Situación actual
> El nodo `dataview` lee `query` de la tarjeta y la ejecuta tal cual. El motor solo sustituye `{{input.x}}` cuando ocupa **todo** el valor de un argumento de `tool`/`call` o de un `if`; dentro de un texto no hace nada (`engine/values.ts`).
>
> Un workflow reutilizable no puede cambiar la carpeta, el tag ni el filtro de la consulta desde una work page.

## Por qué importa

> [!warning] Impacto
> - Sin parámetros, cada variante de la consulta exige duplicar el nodo o el workflow.
> - Los paneles con `with:` no pueden afectar a Dataview, aunque sí al resto del flujo.
> - Es la mejora con más valor de P56 y la más pequeña.

## Propuesta

> [!tip] Qué haremos
> - Sustituir `{{input.nombre}}` **dentro** de `query`, no solo como valor completo.
> - Reutilizar `WorkflowInputs` y `resolveInputs`: los valores ya llegan validados por tipo, rango y opciones.
> - Convertir números y booleanos a texto para la consulta.
> - Si el parámetro no está declarado en el nodo de inicio, fallar con un mensaje que lo nombre.
> - No soportar `{{item.*}}`: una consulta devuelve varias filas y el significado no es único.
>
> Ejemplo:
>
> ```yaml
> type: dataview
> id: consulta
> query: |-
>   TABLE file.mtime FROM "{{input.carpeta}}"
>   LIMIT {{input.limite}}
> ```
>
> El reemplazo vive en el motor, junto al caso `dataview` de `engine/run.ts`; no en el adaptador, que debe seguir recibiendo una consulta ya resuelta. Un helper en `engine/values.ts` evita duplicar la lógica de sustitución.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `{{input.x}}` se sustituye en cualquier posición de `query`.
> - [x] Números y booleanos se serializan como texto.
> - [x] Un parámetro no declarado produce un error local del nodo con su nombre.
> - [x] Sin marcadores, la consulta se comporta igual que antes.
> - [x] Hay tests del helper y del caso `dataview` del motor.
> - [x] `docs/workflows.md` incluye el ejemplo.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir `interpolateInputs(text, inputs)` en `engine/values.ts`.
> - [x] Aplicarlo a `node.query` antes de llamar a `runtime.dataview`.
> - [x] Tests: texto, número, booleano, parámetro ausente y consulta sin marcadores.
> - [x] Documentar el ejemplo y el límite de `{{item.*}}`.
> - [x] Verificar y publicar.

## Verificación

> [!success] Antes de cerrar
> - [x] Un workflow con `{{input.carpeta}}` genera la consulta esperada.
> - [x] Sin Dataview/opt-in el error sigue siendo local.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.5.50 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — plan padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Origen configurable para Dataview|P58]] — misma release.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — nodo original.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.5.50
> **Helper.** `interpolateInputs(text, inputs)` en `engine/values.ts`: reemplazo parcial de `{{input.x}}`, usa `WorkflowInputs` ya validados y falla con `wfe.paramNotInStart` si el nombre no existe. `{{item.*}}` queda intacto.
>
> **Motor.** El caso `dataview` de `engine/run.ts` interpola `node.query` antes de llamar a `runtime.dataview`.
>
> **Docs.** `docs/workflows.md` documenta parámetros y el límite de `{{item.*}}`.
>
> **Pruebas.** Tests en `values.test.ts` (texto, número, booleano, repetidos, sin marcadores, ausente) y en `run.test.ts` (consulta interpolada). Prueba real con Dataview 0.5.68: consulta con carpeta y límite desde `inputs`, 1 fila y nodo `done`.
>
> **Verificación global.** 626 pass, 0 fail, 2 165 expectativas, 75 archivos. Build y lint en verde. `main.js` 477.9 kb.
