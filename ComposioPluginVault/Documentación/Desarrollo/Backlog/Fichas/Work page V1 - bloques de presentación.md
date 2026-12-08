---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 225
creado: 2026-12-08
cerrado: 2026-12-08
version: 0.5.17
depende_de:
  - "[[Work page - página de herramienta con workflows]]"
propuesta: P20
origen: Diseño work page presentación 2026-12-08
cssclasses:
  - backlog
---

# Work page V1: bloques de presentación

> [!note] Cierre 2026-12-08
> Catálogo V1 entregado: **header**, **section**, **workflow**. Gemelos JSON y Markdown creados para comparar. Decisión de formato y nombre de piezas: [[Work page - elementos de página insertables]] (dual bajo `.workpage`; nombre provisional *elementos*). Siguiente nivel de carpeta: [[Workspace - paquete de herramienta]].
>
> Nota de lenguaje: «elementos» de work page ≠ bloques `composio` de herramientas (evitar «layers»).

## Contexto / Problema

> [!info] Situación actual
> El prototipo agrupaba workflows; faltaba chrome de página (cabecera/secciones) sin meter TS/JS en el vault.

## Por qué importa

> [!warning] Impacto
> Protocolo en el plugin + datos en el vault: presentación rica sin mini-apps inseguras.

## Propuesta

> [!tip] Qué hicimos
> - V1: header (banner vault), section (texto), workflow (ref).
> - Gemelos: `Herramienta.v1-json.workpage` y `Herramienta.v1-md.workpage` (extensión unificada en 0.5.18).
> - Formato único vs dual: resuelto después como **dual** en la ficha de elementos.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Catálogo V1 implementado y documentado.
> - [x] Gemelos JSON y Markdown.
> - [x] Decisión de formato aplazada con nota explícita (no bloquea el cierre de este alcance).
> - [x] Sin TS/JS en el documento.
> - [x] Tests del protocolo V1.
> - [x] Listo para probar en Obsidian con 0.5.17.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Acordar catálogo V1.
> - [x] Extender parser/vista.
> - [x] Crear gemelos.
> - [x] Dejar comparación/decisión de formato para el siguiente ítem.
> - [x] Release 0.5.17.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [ ] Probado en Obsidian *(actualizar a 0.5.17 y abrir los gemelos)*
> - [x] Docs / changelog
> - [x] Seguridad banner (solo ruta vault)

## Documentación / Enlaces

> [!note] Enlaces
> [[Work page - página de herramienta con workflows]] · [[Work page - elementos de página insertables]]
>
> - `Herramienta.v1-json.workpage` · `Herramienta.v1-md.workpage`

## Implementación

> [!example]- Cerrado 2026-12-08 · 0.5.17
>
> ### Resumen
> `header` / `sections` / `workflows` en JSON; vista con banner; gemelos; ficha de seguimiento para elementos insertables y decisión de formato.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.17
