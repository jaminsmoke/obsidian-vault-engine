---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 290
creado: 2026-12-08
cerrado: 2026-12-08
version: 0.5.26
depende_de:
  - "[[Workspace - crear work page desde el árbol]]"
  - "[[Work page - página de herramienta con workflows]]"
propuesta: P26
origen: Demo real post-0.5.25
cssclasses:
  - backlog
---

# Workspace: ejemplo GitHub Repositories List

> [!note] Cierre 2026-12-08
> Entregado en **0.5.26**: `Workspaces/GitHub/Repositories List/` con `Flujo.workflow` (tool → `return` `repositorios`) + `Repositories List.workpage`. Retirado `Ejemplo/`. Contrato: la página usa la salida nombrada; `print` no es el puente.

## Contexto / Problema

> [!info] Situación previa
> Solo había un Ejemplo vacío; el contrato print vs outs no estaba ejemplificado en el vault.

## Por qué importa

> [!warning] Impacto
> Un paquete real enseña flujo → work page con salida nombrada.

## Propuesta

> [!tip] Qué quedó
> - Family `GitHub` + workspace **Repositories List**
> - Workflow: listar repos autenticados → `return` `repositorios` (sin `print`)
> - Work page pide `output: repositorios`
> - Sin Base en este corte (listado en página)
> - `Ejemplo/` eliminado del vault

## Ideas cerradas

> [!question] Decisiones
> - Nombre en inglés: `Repositories List`
> - Listado simple (no filtro «sin actividad»; eso sigue en fixtures)
> - Sin `.base` en el primer corte

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Paquete bajo `Workspaces/GitHub/Repositories List/`
> - [x] Work page con salida nombrada (sin depender de `print`)
> - [x] `Ejemplo/` retirado
> - [x] Docs actualizados
> - [x] Contrato print vs output documentado
> - [ ] Probado en Obsidian con GitHub conectado
> - [x] Sin JS/TS en el vault

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Montar workflow + work page
> - [x] Quitar `Ejemplo/` y actualizar enlaces/tests
> - [x] Documentar contrato de outs
> - [x] Release 0.5.26

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [ ] Probado en Obsidian (cuenta GitHub)
> - [x] Docs / changelog
> - [x] Un solo ejemplo canónico en `Workspaces/`

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]

## Implementación

> [!example]- Cierre 2026-12-08 · 0.5.26
>
> ### Resumen
> Ejemplo canónico GitHub; salida `repositorios` → work page; `Ejemplo/` fuera.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.26
