---
estado: En curso
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 260
creado: 2026-12-08
depende_de:
  - "[[Workspace - paquete de herramienta]]"
propuesta: P23
origen: Cierre workspace contrato 2026-12-08
cssclasses:
  - backlog
---

# Workspace: activación y creación desde el árbol

> [!note] Arranque 2026-12-08
> **En curso.** El contrato de paquete ya está ([[Workspace - paquete de herramienta]]). Falta la UX de **cuándo** existe `Workspaces/` y **cómo** se crean family/workspace desde el explorador (y ajustes).
>
> Mientras tanto el vault deja un ejemplo mínimo: `Workspaces/Ejemplo/` (`workspace.json` + `Flujo.workflow`).

## Contexto / Problema

> [!info] Situación actual
> Hoy la raíz `Workspaces/` se asegura al cargar el plugin y hay un comando de paleta **Crear workspace…**. No hay:
> - ajuste que active/desactive la carpeta `Workspaces/` (con token/clave válida u opción explícita),
> - acción «+» en el tree sobre la raíz (family o workspace) ni sobre una family (solo workspace),
> - definición cerrada del **mínimo obligatorio** de cada workspace más allá del manifiesto + un workflow pequeño (se irá afinando en este ítem o en uno hermano si crece).

## Por qué importa

> [!warning] Impacto
> Sin puerta en Ajustes, la carpeta aparece aunque el usuario no use workspaces. Sin «+» en el tree, la creación guiada queda escondida en la paleta.

## Propuesta

> [!tip] Qué haremos
> - **Ajustes:** opción (ligada a estar configurado / token válido, según decidamos) que **crea** `Workspaces/` al activar y, al desactivar, **impide** usarla como raíz de paquetes (y no ofrece creación; política exacta de borrar o dejar la carpeta = por decidir).
> - **Tree — raíz `Workspaces/`:** control «+» → modal para crear **family** o **workspace** directo.
> - **Tree — family:** control «+» → modal para crear **workspace** dentro de esa family.
> - Reutilizar/ampliar el modal actual de creación.
> - Documentar el **mínimo** de un workspace: al menos `workspace.json` + un `.workflow` referenciado (como `Ejemplo`).
> - Sin TS/JS en archivos del vault.

## Ideas abiertas

> [!question] Por decidir
> - ¿El interruptor exige Project API key válida, o es un toggle independiente?
> - Al desactivar: ¿solo se deja de reconocer la raíz, o se ofrece archivar/borrar `Workspaces/`?
> - ¿El «+» es menú contextual, botón junto a la etiqueta, o ambos?
> - ¿Crear family vacía sin workspace dentro está permitido?
> - ¿Seguimos afinando el mínimo (work page obligatoria, base, etc.) aquí o en otro ítem?

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Ajuste documentado e implementado: activar ↔ raíz `Workspaces/` usable; desactivar ↔ no creación / no tratar como raíz activa
> - [ ] «+» (o equivalente) en la raíz para family o workspace vía modal
> - [ ] «+» en family para workspace vía modal
> - [ ] Mínimo de workspace documentado (`workspace.json` + workflow) y respetado por la creación
> - [ ] Tests del ajuste / rutas de creación que toquen código
> - [ ] Probado en Obsidian
> - [ ] Sin JS/TS en el vault

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Cerrar contrato previo; ejemplo mínimo `Workspaces/Ejemplo/`
> - [ ] Acordar semántica del toggle (key vs opción) y desactivación
> - [ ] UI tree «+» + modales
> - [ ] Ajuste en Settings + wiring
> - [ ] Docs, tests, release

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog
> - [ ] Desactivar no deja creación colgando

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspace - paquete de herramienta]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]
>
> Ejemplo actual: `Workspaces/Ejemplo/`

## Implementación

> [!example]- En curso 2026-12-08
>
> ### Resumen de lo implementado
> Ficha abierta; vault limpio con un workspace mínimo.
>
> ### Pendiente / seguimiento
> Toggle + «+» en tree + modales.
>
> ### Fecha de cierre y versión
