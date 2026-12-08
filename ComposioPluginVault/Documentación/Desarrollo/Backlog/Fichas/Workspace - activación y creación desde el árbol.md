---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 260
creado: 2026-12-08
version: 0.5.23
depende_de:
  - "[[Workspace - paquete de herramienta]]"
propuesta: P23
origen: Cierre workspace contrato 2026-12-08
cssclasses:
  - backlog
---

# Workspace: activación y creación desde el árbol

> [!note] Cierre 2026-12-08
> Entregado en **0.5.23**: interruptor en Ajustes (exige Project API key), «+» en raíz/family del explorador, modales family/workspace, mínimo `workspace.json` + `Flujo.workflow`. Desactivar no borra `Workspaces/`.
>
> Seguimiento (contenido del paquete desde el árbol): [[Workspace - contenido progresivo desde el árbol]].

## Contexto / Problema

> [!info] Situación previa
> Había raíz y comando de paleta, pero no puerta en Ajustes ni creación guiada desde el árbol.

## Por qué importa

> [!warning] Impacto
> Sin puerta, la carpeta se trata como activa aunque el usuario no use workspaces. Sin «+», la creación queda escondida en la paleta.

## Propuesta

> [!tip] Qué hicimos
> - **Ajustes → Workspaces:** toggle *Usar Workspaces*; al activar exige Project API key y asegura `Workspaces/`; al desactivar deja la carpeta y corta locator, publicación, comandos y «+».
> - **Tree — raíz:** «+» → elegir family o workspace.
> - **Tree — family:** «+» → crear workspace en esa family.
> - Mínimo de paquete: `workspace.json` + `Flujo.workflow`.
> - Sin TS/JS en el vault.

## Ideas cerradas

> [!question] Decisiones
> - Interruptor + Project API key (ambos).
> - Al desactivar: no borrar/archivar; solo deja de usarse como raíz activa.
> - «+» como botón junto a la etiqueta (raíz y family).
> - Family vacía permitida.
> - Mínimo afinado aquí: manifiesto + workflow; work page/base siguen opcionales.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Ajuste documentado e implementado
> - [x] «+» en la raíz para family o workspace
> - [x] «+» en family para workspace
> - [x] Mínimo documentado y respetado por la creación
> - [x] Tests del ajuste / gates
> - [ ] Probado en Obsidian (build de comunidad)
> - [x] Sin JS/TS en el vault

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Cerrar contrato previo; ejemplo mínimo `Workspaces/Ejemplo/`
> - [x] Semántica del toggle (key + opción; desactivar sin borrar)
> - [x] UI tree «+» + modales
> - [x] Ajuste en Settings + wiring
> - [x] Docs, tests, release 0.5.23

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [ ] Probado en Obsidian
> - [x] Docs / changelog
> - [x] Desactivar no deja creación colgando

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspace - paquete de herramienta]] · [[Workspace - contenido progresivo desde el árbol]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]
>
> Ejemplo canónico: [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]] (sustituye el `Ejemplo/` de 0.5.23).

## Implementación

> [!example]- Cierre 2026-12-08 · 0.5.23
>
> ### Resumen de lo implementado
> `workspacesEnabled` + `canUseWorkspaces`; Settings; explorer «+»; modales; gates en locator/controller/comandos; tests en `workspace-create` y settings-mapping.
>
> ### Pendiente / seguimiento
> Verificar en Obsidian tras actualizar el plugin de comunidad.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.23
