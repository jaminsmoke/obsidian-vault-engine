---
estado: Hecho
prioridad: Alta
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 530
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Familia event y evento manual]]"
  - "[[Autoría y migración de eventos]]"
propuesta: P74
origen: P71; una work page no carga datos hasta pulsar el botón
cssclasses:
  - backlog
---

# Evento page-open en work pages

## Contexto / Problema

> [!info] Situación actual
> `WorkpageView` crea tarjetas y espera al botón. No hay forma de que una work page ejecute su workflow al abrirse para mostrar datos sin interacción.
>
> El render de la work page se repite y recrea tarjetas; un auto-run ingenuo se dispararía en bucle.

## Por qué importa

> [!warning] Impacto
> - Las work pages son paneles: abrirlas debería cargar sus datos.
> - Un page-open mal implementado puede lanzar el workflow muchas veces o pisar ejecuciones.
> - Es el caso que más se acerca a los eventos de Unreal Engine.

## Propuesta

> [!tip] Qué haremos
> - Evento `event: page-open` en un nodo `event`.
> - La **work page que lo referencia** es la fuente del disparo; el nodo no hardcodea la ruta. Opcional `page` para restringirlo a una página.
> - `WorkpageWorkflowRef` acepta `event` (con alias `start` legado).
> - Al abrir la work page:
>   - Ejecutar una vez por **leaf + evento**.
>   - Deduplicar aunque el render se repita.
>   - No lanzar si ya hay una ejecución activa del mismo evento.
>   - Si falla, no reintentar en bucle; mostrar error y botón de reintento.
> - Mantener el botón manual para refrescar.
> - Payload inicial: `with` de la work page; más adelante, contexto de página (`event.page`, frontmatter).
> - Solo lectura: el motor ya rechaza tools de escritura. Documentar que page-open llama a Composio sin clic.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Una work page con `event: page-open` carga su salida al abrirse.
> - [x] Re-renderizar la página no relanza el evento.
> - [x] Cerrar y volver a abrir la página sí lo relanza.
> - [x] Dos ejecuciones simultáneas del mismo evento no se pisan.
> - [x] Un fallo no entra en bucle de reintentos.
> - [x] El botón manual sigue funcionando.
> - [x] Hay tests de dedup/guard y una prueba real en Obsidian.
> - [x] `docs/workflows.md` documenta la semántica.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir `event: page-open` al parser y al selector.
> - [x] Extender `WorkpageWorkflowRef` con `event`.
> - [x] Implementar el disparo único en `WorkpageView`.
> - [x] Guard de ejecución y dedup por leaf.
> - [x] UI: estado auto, error y reintento.
> - [x] Tests y documentación.

## Verificación

> [!success] Antes de cerrar
> - [x] Abrir/cerrar/reabrir la work page se comporta como se describe.
> - [x] No hay dobles ejecuciones al cambiar de pestaña.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.6.1 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar eventos y triggers de workflows|P71]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Familia event y evento manual|P72]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Autoría y migración de eventos|P73]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.6.1
> **Evento.** `EventKind` incluye `manual` y `page-open`; el parser valida ambos y el selector de nodo ofrece los dos. El inspector permite cambiarlos.
>
> **Auto-run.** `WorkflowCard` detecta un panel `page-open`, reclama `PageOpenGuard` con `origen#workflow#evento` y ejecuta una vez. `WorkpageView.onClose` libera las claves de esa página para que al reabrir vuelva a ejecutarse. El botón manual sigue disponible.
>
> **Prueba real.**
> - Work page con `event: page-open`: al abrirla, `salida` = `hola` y estado `done`.
> - `setViewData` (re-render): mismo snapshot, sin segunda ejecución.
> - Cerrar y reabrir: snapshot nuevo y ejecución de nuevo.
> - Guard unitario en `page-open.test.ts`.
>
> **Verificación global.** 654 pass, 0 fail, 2 282 expectativas, 80 archivos. Build y lint en verde. `main.js` 502.7 kb.
