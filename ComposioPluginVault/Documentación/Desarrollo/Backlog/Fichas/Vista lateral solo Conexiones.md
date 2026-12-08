---
estado: Hecho
prioridad: Alta
area: Panel
tipo: Mejora
esfuerzo: L
orden: 340
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Document bar con más acciones de edición]]"
propuesta: P36
origen: Inserción desde document bar; tab Herramientas sobra como ejecutor
cssclasses:
  - backlog
---

# Vista lateral solo Conexiones

> [!success] Hecho 2026-12-08
> Leaf = Conexiones. Tools informativas al expandir app. Sin Ejecutar / Insertar bloque en la vista.

## Contexto / Problema

> [!info] Situación actual
> La vista tenía pestañas Herramientas (ejecutor) y Conexiones. La document bar y los bloques cubren insertar/ejecutar.

## Por qué importa

> [!warning] Impacto
> El leaf se centra en apps conectadas; menos UI duplicada.

## Propuesta

> [!tip] Qué haremos
> Vista solo Conexiones; tools informativas bajo cada app; ejecución en notas / document bar.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] No existe pestaña «Herramientas» ejecutable.
> - [x] Desde la vista no se puede insertar un fence ni lanzar un `execute`.
> - [x] Se puede ver, por app, qué tools ofrece Composio (API).
> - [x] Conectar / estado de cuentas sigue disponible.
> - [x] Document bar + comando insertar marco cubren la inserción.
> - [x] Docs (`docs/usage.md`) hablan de vista = conexiones.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Alcance cerrado con P37.
> - [x] Recortar tabs / detail / tools list de ejecución (`detail.ts` / `tools.ts` eliminados).
> - [x] UI de tools bajo conexión (solo lectura).
> - [x] i18n, docs, changelog.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests / build
> - [x] Docs / changelog
> - [x] Seguridad: la vista no dispara `execute`

## Documentación / Enlaces

> [!note] Enlaces
> - Depende de: [[Document bar con más acciones de edición]] (P35)
> - Relacionada: [[Política del catálogo de tools en el vault]]
> - Código: `src/ui/view/`

## Implementación

> [!example]- Cierre 2026-12-08
>
> ### Resumen de lo implementado
> `ComposioView` solo renderiza Conexiones. Cada app es un `<details>` con listado Lectura/Escritura informativo (badge Documentada). Sin formulario ni execute.
>
> ### Archivos
> `src/ui/view/tab.ts`, `connections.ts`, `styles/view.css`; eliminados `detail.ts` y `tools.ts`; i18n; `docs/usage.md`; release notes.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.35
