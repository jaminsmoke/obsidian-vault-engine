---
estado: Por hacer
prioridad: Alta
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 530
creado: 2026-12-09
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
> - [ ] Una work page con `event: page-open` carga su salida al abrirse.
> - [ ] Re-renderizar la página no relanza el evento.
> - [ ] Cerrar y volver a abrir la página sí lo relanza.
> - [ ] Dos ejecuciones simultáneas del mismo evento no se pisan.
> - [ ] Un fallo no entra en bucle de reintentos.
> - [ ] El botón manual sigue funcionando.
> - [ ] Hay tests de dedup/guard y una prueba real en Obsidian.
> - [ ] `docs/workflows.md` documenta la semántica.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Añadir `event: page-open` al parser y al selector.
> - [ ] Extender `WorkpageWorkflowRef` con `event`.
> - [ ] Implementar el disparo único en `WorkpageView`.
> - [ ] Guard de ejecución y dedup por leaf.
> - [ ] UI: estado auto, error y reintento.
> - [ ] Tests y documentación.

## Verificación

> [!success] Antes de cerrar
> - [ ] Abrir/cerrar/reabrir la work page se comporta como se describe.
> - [ ] No hay dobles ejecuciones al cambiar de pestaña.
> - [ ] Build, lint y tests en verde.
> - [ ] Release 0.6.1 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar eventos y triggers de workflows|P71]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Familia event y evento manual|P72]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Autoría y migración de eventos|P73]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
