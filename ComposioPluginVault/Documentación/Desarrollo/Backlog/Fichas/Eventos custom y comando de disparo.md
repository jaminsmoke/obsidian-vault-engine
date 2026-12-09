---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 535
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Familia event y evento manual]]"
  - "[[Autoría y migración de eventos]]"
propuesta: P75
origen: P71; los workflows solo se pueden lanzar con un botón
cssclasses:
  - backlog
---

# Eventos custom y comando de disparo

## Contexto / Problema

> [!info] Situación actual
> No existe un nombre de evento ni una API/comando para lanzar un workflow desde otro flujo, QuickAdd, Advanced URI u otro plugin. Todo pasa por el botón de la tarjeta o la work page.

## Por qué importa

> [!warning]
> - Los eventos custom convierten un workflow en una acción reutilizable.
> - QuickAdd y otros automatizadores necesitan un punto de entrada estable.
> - Sin nombre único, dos workflows podrían colisionar sin avisar.

## Propuesta

> [!tip] Qué haremos
> - Evento `event: custom` con `name` estable (minúsculas, números, puntos/guiones).
> - Registro en `workflows/events/registry.ts`: escanea `.workflow` de Workspaces, indexa `name` → workflow/evento y falla si hay duplicados.
> - Comando **Lanzar evento Composio**:
>   - Picker de eventos custom.
>   - Modal de parámetros a partir de `inputs` (text/number/boolean) o `with` si no hay inputs.
> - API pública en el plugin:
>   ```ts
>   triggerEvent(name: string, params?: Record<string, unknown>): Promise<void>
>   ```
>   y evento de workspace `composio:event` para integraciones.
> - El resultado queda en el snapshot normal; opcionalmente devolver la promesa con las salidas.
> - No duplicar nombres; no permitir eventos custom sin `workflow`.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Un workflow declara `event: custom` + `name`.
> - [x] El comando lista eventos y ejecuta con parámetros.
> - [x] La API `triggerEvent` ejecuta el mismo camino.
> - [x] Nombres duplicados dan error claro.
> - [x] Un evento custom sin `workflow` no entra en el registro.
> - [x] Hay tests de registro, parámetros y ejecución.
> - [x] `docs/workflows.md` documenta el comando y la API.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir `event: custom` y validar `name`.
> - [x] Crear el registro y su escaneo.
> - [x] Añadir comando, picker y modal de parámetros.
> - [x] Exponer `triggerEvent` y el evento de workspace.
> - [x] Tests y documentación.
> - [x] Prueba real con comando y API.

## Verificación

> [!success] Antes de cerrar
> - [x] El comando ejecuta el workflow y muestra su salida.
> - [x] QuickAdd/Advanced URI pueden invocarlo.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.6.2 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar eventos y triggers de workflows|P71]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Familia event y evento manual|P72]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Autoría y migración de eventos|P73]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.6.2
> **Nodo.** `event: custom` + `name` validado (minúsculas, números, `.`/`-`/`_`). `createNodeText` propone `name` a partir del id; el inspector permite editarlo junto a `event`, `workflow` y `value`.
>
> **Registro.** `customEventEntries` filtra eventos custom y falla si el nombre se repite. `listCustomEvents`/`locateCustomEvent` reutilizan el escaneo de Workspaces; un custom sin `workflow` no aparece.
>
> **Disparo.** Comando **Lanzar evento Composio** con picker y formulario de `inputs` (texto, número, booleano, opciones y defaults). API `plugin.triggerEvent(name, params)`; tras ejecutar se emite `composio:event` con `{ name, params, snapshot }`.
>
> **Prueba real.** `revision-semanal` con `dias`, `nota` y `activo`: API y comando devolvieron `salida: "listo"`; el modal cargó los defaults y el comando mostró «Evento revision-semanal lanzado».
>
> **Verificación global.** 656 pass, 0 fail, 2 298 expectativas, 81 archivos. Build y lint en verde. `main.js` 511.5 kb.
