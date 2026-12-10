---
estado: En curso
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: L
orden: 740
creado: 2026-12-10
depende_de:
  - "[[Documentar la arquitectura de workspaces y workflows]]"
  - "[[Dar a los nodos un aspecto de grafo como Unreal]]"
propuesta: P120
origen: Meta cerrada en Nodo base.md (P119); checklist aplicar en código
cssclasses:
  - backlog
---

# Aplicar la meta Unreal del nodo base en el grafo

> [!note] Estado 2026-12-10
> En curso junto con [[Documentar la arquitectura de workspaces y workflows|P119]]. La meta visual está cerrada en [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Nodo base|Nodo base]]; este ítem sustituye el render HTML y el editor WASM por esa meta.

## Contexto / Problema

> [!info] Situación actual
> La nota [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Nodo base|Nodo base]] ya fija cabecera (banda + título + subtítulo) y cuerpo = filas de pines estilo Unreal (exec chevron →, datos como círculos, relleno si hay cable / hueco si no, etiquetas centradas). El código aún dibuja triángulos/cuadrados, detalle `nodeSummary`, botones y texto de estado en el cuerpo.

## Por qué importa

> [!warning] Impacto
> Sin aplicar la meta, la documentación y el editor divergen: cualquier cambio posterior de pines o cabecera vuelve a pelear con el render legado.

## Propuesta

> [!tip] Qué haremos
> Seguir el checklist de Nodo base: editor (`graph.cpp` / `header.cpp` / `scene.ts`) → cables → tarjeta HTML (`appearance.ts` / `card.ts`) → rebuild WASM. Quitar del cuerpo Ejecutar/Inspeccionar/`nodeSummary`/fila de estado; estado solo en el borde.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Cabecera del editor y de la tarjeta HTML: banda con icono, título y subtítulo `Familia · Contexto` bajo el título.
> - [ ] Cuerpo = filas de pines; exec chevron con punta →; lista/valor = círculo; cable ↔ relleno, sin cable ↔ hueco.
> - [ ] Sin botones Ejecutar/Inspeccionar ni `nodeSummary` ni texto de estado en el cuerpo del nodo.
> - [ ] Cables de flujo gruesos claros; cables de datos finos con color del tipo.
> - [ ] WASM regenerado; tests y build en verde; comprobado en un `Flujo.workflow` real.
> - [ ] [[Documentar la arquitectura de workspaces y workflows|P119]] y esta ficha se cierran juntas en el mismo release.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Editor: cabecera con subtítulo; pines chevron + círculos; relleno según wires.
> - [ ] Cables: flujo grueso; datos finos por `kind`.
> - [ ] HTML: misma composición; sin Ejecutar/Inspeccionar en el nodo.
> - [ ] Rebuild WASM + smoke en Obsidian.
> - [ ] Cerrar P119 + P120, release-notes, bump, tag y push.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (sin datos sensibles en la tarjeta)

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Nodo base|Nodo base]]
> - [[Documentar la arquitectura de workspaces y workflows|P119]]
> - `editor/wasm/native/graph.cpp`, `header.cpp`, `editor/scene.ts`, `ui/card/appearance.ts`, `ui/card/card.ts`

## Implementación

> [!example]- Rellenar al terminar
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
