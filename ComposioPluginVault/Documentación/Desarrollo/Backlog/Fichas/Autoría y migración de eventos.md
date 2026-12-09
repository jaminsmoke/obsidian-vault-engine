---
estado: Hecho
prioridad: Alta
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 525
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Familia event y evento manual]]"
propuesta: P73
origen: P71; hay que crear eventos y migrar start sin editar YAML a mano
cssclasses:
  - backlog
---

# Autoría y migración de eventos

## Contexto / Problema

> [!info] Situación actual
> El selector de nodos ofrece `start` y crea una tarjeta fija. El inspector muestra `value`, `workflow` e `inputs` como texto, sin formulario de evento.
>
> Con la familia `event` harán falta subtipos, un botón claro y una migración suave de las tarjetas `start` existentes.

## Por qué importa

> [!warning] Impacto
> - Un motor nuevo sin UI obliga a escribir YAML y conocer los subtipos.
> - Los workflows existentes no deben quedar como ciudadanos de segunda.
> - Page-open/custom necesitan un sitio visible donde configurarse.

## Propuesta

> [!tip] Qué haremos
> - El nodo de la familia **Evento** abre un selector de subtipo:
>   - Manual (por defecto).
>   - Page open (cuando exista P74).
>   - Custom (cuando exista P75).
> - `createNodeText` escribe `type: event`, `event: manual` y los campos comunes.
> - El inspector del evento muestra y edita `event`, `workflow`, `value` e `inputs`.
> - Las tarjetas `type: start` se muestran como evento manual con una nota «formato antiguo»; un botón **Migrar a evento** reescribe el YAML sin tocar el grafo.
> - El selector y la librería no ofrecen crear `start` nuevos, pero lo siguen leyendo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] El selector crea un evento manual con YAML válido.
> - [x] El inspector edita los campos del evento y guarda en la tarjeta.
> - [x] Una tarjeta `start` se muestra como manual y se puede migrar.
> - [x] Los workflows con `start` no muestran errores ni pierden ajustes.
> - [x] Hay tests de `createNodeText`, parser y migración.
> - [x] `docs/workflows.md` explica la familia y la migración.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir el selector de subtipo al crear un evento.
> - [x] Actualizar `createNodeText` y la librería.
> - [x] Añadir formulario de evento al inspector.
> - [x] Implementar la migración `start` → `event: manual`.
> - [x] Tests y documentación.

## Verificación

> [!success] Antes de cerrar
> - [x] Un evento manual nuevo se ejecuta desde la tarjeta.
> - [x] La migración conserva value/workflow/inputs.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.6.0 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar eventos y triggers de workflows|P71]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Familia event y evento manual|P72]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.6.0
> **Librería.** El picker ofrece **Evento manual**; `createNodeText("event", …)` escribe `type: event` + `event: manual`. Ya no se crean `start` nuevos, pero se siguen leyendo.
>
> **Inspector.** Formulario con `event`, `workflow` y `value` (YAML/JSON); `inputs` se editan en el YAML. Las tarjetas `start` muestran **Formato antiguo** y un botón **Migrar a evento**.
>
> **Prueba real.** Un workflow con `type: start` se ejecutó; el inspector mostró el formulario y el botón de migración; tras migrar, el YAML quedó como `type: event` + `event: manual` conservando `label` y `value`; volvió a ejecutarse en `done`.
>
> **Verificación global.** 653 pass, 0 fail, 2 271 expectativas, 79 archivos. Build y lint en verde. `main.js` 499.7 kb.
