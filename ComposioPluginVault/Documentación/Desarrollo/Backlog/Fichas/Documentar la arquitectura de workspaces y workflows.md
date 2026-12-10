---
estado: Hecho
prioridad: Alta
area: Documentación
categoria: Arquitectura
tipo: Mejora
esfuerzo: M
orden: 735
creado: 2026-12-10
cerrado: 2026-12-10
depende_de:
  - "[[Rediseñar las familias de nodos]]"
propuesta: P119
origen: Revisión de P115 y de la carpeta Arquitectura, 2026-12-10
cssclasses:
  - backlog
---

# Documentar la arquitectura de workspaces y workflows

> [!note] Cierre 2026-12-10
> Arquitectura de workspaces/workflows documentada; meta de [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Nodo base|Nodo base]] cerrada y aplicada en código con [[Aplicar la meta Unreal del nodo base en el grafo|P120]] (0.7.42). Las capturas reales de los diez tipos quedan como seguimiento opcional.

## Contexto / Problema

> [!info] Situación actual
> [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]] explica las capas de `src/` y la política de tests. No explicaba cómo se organiza un workspace ni cómo se lee y se ejecuta un workflow. Esa información vivía dispersa en `docs/workflows.md`, en las fichas del backlog y en el código.

## Por qué importa

> [!warning] Impacto
> Sin una referencia interna, cada cambio de workspaces o workflows obliga a reconstruir el modelo leyendo varias carpetas.

## Propuesta

> [!tip] Qué haremos
> Crear una subcarpeta viva dentro de `Arquitectura/` para workspaces, con workflows y work pages. Documentar también el nodo base (cabecera + cuerpo = pines) antes de tocar el código.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Existe `Arquitectura/Workspaces/` con un mapa enlazado desde [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [x] `Workspaces.md` cubre raíz, family, manifiesto, ciclo de vida, ejemplo y reglas.
> - [x] `Workflows/Workflows.md` cubre el formato `.workflow`, el editor, la ejecución y los nodos.
> - [x] `Workflows/Familias de nodos.md` cubre las cinco familias, los diez tipos, los cuatro destinos de Llamada, colores, iconos y cabeceras.
> - [x] `Workpages/Workpages.md` cubre formatos, campos, ejecución y relación con el workspace.
> - [x] Hay esquemas de familias y de [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Nodo base|Nodo base]] (cabecera, cuerpo, pines, escena).
> - [x] La meta de Nodo base se revisó con el usuario y se aplicó en código (P120).
> - [x] Los enlaces internos y las imágenes se ven en Obsidian.
> - [x] No hay contradicciones graves con `docs/workflows.md` ni con el código aplicado.
> - [ ] *(Seguimiento)* Sustituir esquemas por capturas reales de una muestra de los diez tipos.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Crear `Arquitectura/Workspaces/` y el mapa en `Workspaces.md`.
> - [x] Documentar workspaces, workflows, familias y work pages.
> - [x] Cerrar meta visual de Nodo base (exec, relleno/hueco, etiquetas, cuerpo = pines).
> - [x] Aplicar en código con P120 y cerrar ambas fichas.

## Verificación

> [!success] Antes de cerrar
> - [x] Las notas se leen en Obsidian sin enlaces rotos de la estructura creada.
> - [x] Los esquemas de Nodo base coinciden con la meta aplicada.
> - [x] El ejemplo de `Workspaces/GitHub/Repositories List/` coincide con el manifiesto y el workflow reales.
> - [x] Revisión del usuario sobre cabecera/cuerpo/pines durante la pasada documental.
> - [x] Release-notes y cierre conjunto con P120.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [[Documentación/Desarrollo/Arquitectura/Workspaces/Workspaces|Workspaces]].
> - [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]].
> - [[Familias de nodos|Familias de nodos]].
> - [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Nodo base|Nodo base]].
> - [[Aplicar la meta Unreal del nodo base en el grafo|P120]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Rediseñar las familias de nodos|P115]].

## Implementación

> [!example]- Cierre 2026-12-10 · 0.7.42
>
> ### Resumen de lo implementado
> Carpeta `Arquitectura/Workspaces/` con workflows, familias, nodo base y workpages. Meta Unreal del nodo documentada y aplicada vía P120.
>
> ### Pendiente / seguimiento
> Capturas reales de la muestra de diez tipos.
>
> ### Fecha de cierre y versión
> 2026-12-10 · 0.7.42
