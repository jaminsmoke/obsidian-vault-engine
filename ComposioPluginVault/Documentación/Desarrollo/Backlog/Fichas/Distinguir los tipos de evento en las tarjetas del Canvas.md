---
estado: Hecho
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Bug
esfuerzo: S
orden: 590
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Familia event y evento manual]]"
propuesta: P86
origen: Revisión visual en Obsidian 0.6.11
cssclasses:
  - backlog
---

# Distinguir los tipos de evento en las tarjetas del Canvas

## Contexto / Problema

> [!info] Situación actual
> En el Canvas nativo de Obsidian 0.6.11, se crearon tres tarjetas sin etiqueta personalizada con `event: manual`, `event: page-open` y `event: custom`. Las tres mostraron «Evento manual» y «Solo lectura». Con etiqueta personalizada tampoco aparece el subtipo. `ui/card/appearance.ts` usa el título genérico de la biblioteca y la rama de evento en `ui/card/card.ts` termina antes de pintar `nodeDetail`.

## Por qué importa

> [!warning] Impacto
> Se puede interpretar que un flujo requiere un clic cuando en realidad se dispara al abrir una work page o desde otra integración. Hoy hay que inspeccionar el nodo para confirmar cómo se dispara.

## Propuesta

> [!tip] Qué haremos
> Mostrar el subtipo del evento en la propia tarjeta, con texto visible e indicador visual. En eventos custom, mostrar el nombre que se utiliza para lanzarlos. Conservar los títulos y la paleta de familias del Canvas.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Las tarjetas manual, al abrir y custom se distinguen en el Canvas sin abrir el inspector, con o sin `label`.
> - [x] El nombre custom y el formato legado `start` se identifican en la propia tarjeta.
> - [x] Se verifica la lectura de las tarjetas con zoom normal y vista de conjunto, en claro y oscuro.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Ajustar el encabezado y el detalle de la familia Evento, reutilizando los textos de los subtipos existentes.
> - [x] Repetir la captura con los tres tipos juntos y una tarjeta con `label`.

## Verificación

> [!success] Antes de cerrar
> - [x] Canvas de Obsidian con cuatro tarjetas: manual sin label, page-open con label, custom con nombre y start legado. Se leyeron los títulos y detalles con zoom normal y de conjunto, en tema oscuro.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/card/appearance.ts`, `ui/card/card.ts` y `nodes/library.ts`.

## Implementación

> [!example]- Implementación en 0.6.12
> Las tarjetas muestran el tipo de disparo y su icono junto al título. También conservan el nombre del evento custom o la indicación de formato legado. Verificado en el Canvas de Obsidian con las cuatro variantes: manual, al abrir la página, custom y start legado; el DOM mantuvo los títulos y detalles con zoom normal y de conjunto, en tema oscuro. 668 pruebas, build y lint en verde.
