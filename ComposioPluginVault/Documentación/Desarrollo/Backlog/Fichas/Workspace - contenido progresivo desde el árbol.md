---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 270
creado: 2026-12-08
cerrado: 2026-12-08
version: 0.5.24
depende_de:
  - "[[Workspace - activación y creación desde el árbol]]"
propuesta: P24
origen: Prueba tree 0.5.23 · family GitHub vacía
cssclasses:
  - backlog
---

# Workspace: contenido progresivo desde el árbol

> [!note] Cierre 2026-12-08
> Entregado en **0.5.24**: «+» en carpetas `workspace`, modal/comando para un `.workflow` mínimo, manifiesto solo si falta el primario. Base/work page no se crean al añadir flujo; datos = `.base` nativo cuando corresponda publicar.

## Contexto / Problema

> [!info] Situación previa
> Había «+» en raíz/family pero no en el paquete; el resto del contenido se hacía a mano.

## Por qué importa

> [!warning] Impacto
> El árbol guía el siguiente artefacto del workspace sin inventar Base/página vacías.

## Propuesta

> [!tip] Qué quedó
> - «+» en `workspace` → crear `.workflow` (mismo mínimo con `start` + id).
> - Primario del manifiesto intacto si el archivo existe; si falta, el nuevo pasa a primario.
> - Ids adicionales: `manifiesto.slug-archivo`.
> - Contrato de datos: **`.base` nativo** + protocolo Composio; sin formato propio por ahora.
> - Chooser work page / Base: aplazado.

## Ideas cerradas

> [!question] Decisiones
> - Workflow nuevo = mínimo con `start` (localizable), no canvas vacío.
> - «+» del workspace = solo workflow en esta entrega.
> - Varios `.workflow`: descubrimiento por carpeta; manifiesto con un primario.
> - `.base` al publicar / cuando haga falta persistir, no al crear el flujo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] «+» visible en carpetas `workspace` con Workspaces activo
> - [x] Crear workflow adicional (o primario si faltara) desde ese «+»
> - [x] Andamiaje progresivo documentado
> - [x] Decisión: `.base` nativo (formato propio aplazado)
> - [x] Tests de naming / ids
> - [ ] Probado en Obsidian (build de comunidad)
> - [x] Sin JS/TS en el vault

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Explorer `wantsAdd` para `workspace`
> - [x] Modal + `createWorkspaceWorkflow`
> - [x] Contrato de datos en docs / ficha
> - [x] Tests, docs, release 0.5.24

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [ ] Probado en Obsidian
> - [x] Docs / changelog
> - [x] «+» → workflow no crea `.base`/`.workpage`

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspace - activación y creación desde el árbol]] · [[Workspace - paquete de herramienta]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]
>
> Family GitHub con ejemplo canónico: [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]] (`Ejemplo/` retirado en 0.5.26).

## Implementación

> [!example]- Cierre 2026-12-08 · 0.5.24
>
> ### Resumen de lo implementado
> `createWorkspaceWorkflow`, modal/comando, «+» en explorer, gates de nombre/id, docs.
>
> ### Decisiones y desviaciones
> Sin chooser aún; `.base` nativo aplazado a la publicación.
>
> ### Pendiente / seguimiento
> Work page desde el «+»: [[Workspace - crear work page desde el árbol]].
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.24
