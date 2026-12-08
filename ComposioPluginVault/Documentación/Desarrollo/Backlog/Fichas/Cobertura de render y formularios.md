---
estado: En curso
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 380
creado: 2026-12-08
depende_de:
  - "[[Cobertura de carga y caché]]"
propuesta: P44
origen: Huecos de render y formularios anotados en P42
cssclasses:
  - backlog
---

# Cobertura de render y formularios

## Contexto / Problema

> [!info] Situación actual
> Quedan sin test hermano los módulos de pintado y el formulario:
>
> - `src/frames/render/chart.ts`, `fields.ts`, `list.ts`, `table.ts`, `timeline.ts`, `value.ts`.
> - `src/frames/form/form.ts` (y `actions.ts`, acoplado a Obsidian).
>
> Son módulos de DOM: no tiene sentido probar Obsidian, pero sí la parte de datos que deciden (normalizar filas, elegir series, validar formularios, formatear celdas). El mapa está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].

## Por qué importa

> [!warning] Impacto
> - Los renderizadores transforman el JSON de la tool en filas, series y campos; un fallo de normalización se ve como una tabla vacía o un gráfico mal.
> - `form/form` valida y compone los argumentos de una acción de escritura; un error ahí puede enviar datos incorrectos.
> - Hoy cualquier cambio en estas capas obliga a abrir Obsidian y probar a mano cada tipo de marco.

## Propuesta

> [!tip] Qué haremos
> Separar la parte pura de cada módulo de render a funciones pequeñas (en el mismo archivo o en un helper hermano) y probar esa parte:
>
> - **Datos de render**: normalización de filas, selección de series, campos visibles y formato de celdas.
> - **Formulario**: validación y composición de argumentos sin DOM.
> - **DOM**: el pintado final queda exento con motivo, salvo que se pueda probar con elementos simulados sin arrastrar Obsidian.
>
> No se reescribe la UI: solo se extrae lo que hoy está mezclado con `createEl`.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Cada módulo de `frames/render/` tiene test hermano de su parte pura o exención anotada.
> - [ ] `frames/form/form.ts` tiene test de validación o la lógica extraída probada.
> - [ ] Las extracciones no cambian el DOM ni el comportamiento visible.
> - [ ] [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] refleja la nueva cobertura y las exenciones.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] Sin cambios funcionales no intencionados.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Revisar `frames/render/*` y separar la lógica de datos del pintado.
> - [ ] Escribir los tests hermanos de datos de render.
> - [ ] Revisar `frames/form/form.ts` y extraer validación/composición.
> - [ ] Escribir su test hermano.
> - [ ] Anotar el DOM exento que quede.
> - [ ] Actualizar cobertura y verificar.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests nuevos en verde y aislados.
> - [ ] Casos de datos vacíos, tipos inesperados y validación incluidos.
> - [ ] La UI se ve igual en una revisión manual rápida.
> - [ ] Build y lint sin excepciones nuevas.
> - [ ] Cobertura actualizada.
> - [ ] Release publicado.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - Anterior: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de carga y caché|P43]].
> - Relacionadas: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

## Implementación

> [!example]- Implementación
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
