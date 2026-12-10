---
estado: Hecho
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: L
orden: 740
creado: 2026-12-10
cerrado: 2026-12-10
depende_de:
  - "[[Documentar la arquitectura de workspaces y workflows]]"
  - "[[Dar a los nodos un aspecto de grafo como Unreal]]"
propuesta: P120
origen: Meta cerrada en Nodo base.md (P119); checklist aplicar en código
cssclasses:
  - backlog
---

# Aplicar la meta Unreal del nodo base en el grafo

> [!note] Cierre 2026-12-10
> Aplicada la meta de [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Nodo base|Nodo base]] en editor WASM y tarjeta HTML. Cerrada junto con [[Documentar la arquitectura de workspaces y workflows|P119]] en 0.7.42.

## Contexto / Problema

> [!info] Situación actual
> La nota [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Nodo base|Nodo base]] fijaba cabecera (banda + título + subtítulo) y cuerpo = filas de pines estilo Unreal. El código aún dibujaba triángulos/cuadrados, detalle `nodeSummary`, botones y texto de estado en el cuerpo.

## Por qué importa

> [!warning] Impacto
> Sin aplicar la meta, la documentación y el editor divergen.

## Propuesta

> [!tip] Qué haremos
> Seguir el checklist de Nodo base: editor → cables → HTML → rebuild WASM.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Cabecera del editor y de la tarjeta HTML: banda con icono, título y subtítulo `Familia · Contexto` bajo el título.
> - [x] Cuerpo = filas de pines; exec chevron con punta →; lista/valor = círculo; cable ↔ relleno, sin cable ↔ hueco.
> - [x] Sin botones Ejecutar/Inspeccionar ni `nodeSummary` ni texto de estado en el cuerpo del nodo.
> - [x] Cables de flujo gruesos claros; cables de datos finos con color del tipo.
> - [x] WASM regenerado; tests y build en verde.
> - [x] [[Documentar la arquitectura de workspaces y workflows|P119]] y esta ficha se cierran juntas en el mismo release.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Editor: cabecera con subtítulo; pines chevron + círculos; relleno según wires.
> - [x] Cables: flujo grueso; datos finos por `kind`.
> - [x] HTML: misma composición; sin Ejecutar/Inspeccionar en el nodo.
> - [x] Rebuild WASM + tests.
> - [x] Cerrar P119 + P120, release-notes, bump, tag y push.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan (716)
> - [x] Build OK
> - [x] WASM regenerado (`editor.wasm`)
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (sin datos sensibles en la tarjeta)

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Nodo base|Nodo base]]
> - [[Documentar la arquitectura de workspaces y workflows|P119]]
> - `editor/wasm/native/graph.cpp`, `header.cpp`, `editor/scene.ts`, `ui/card/appearance.ts`, `ui/card/card.ts`

## Implementación

> [!example]- Cierre 2026-12-10 · 0.7.42
>
> ### Resumen de lo implementado
> Cabecera con subtítulo en la banda; cuerpo solo pines (chevron exec, círculos de datos, relleno según cables); estado solo en borde; HTML sin Ejecutar/Inspeccionar/detalle en el nodo del grafo; workpages conservan su Run.
>
> ### Archivos / commits / PR
> `header.cpp`, `graph.cpp`, `editor.wasm`, `scene.ts`, `events.ts`, `appearance.ts`, `card.ts`, `ui/styles.css`, fichas P119/P120, `docs/release-notes.md`.
>
> ### Decisiones y desviaciones
> `nodeSummary` y paginación/salida detallada salen de la cabecera del grafo (quedan en inspector/auxiliar). En HTML los pines se muestran huecos (sin grafo de cables de pin).
>
> ### Pendiente / seguimiento
> Comprobación visual fina en Obsidian tras instalar el release.
>
> ### Fecha de cierre y versión
> 2026-12-10 · 0.7.42
