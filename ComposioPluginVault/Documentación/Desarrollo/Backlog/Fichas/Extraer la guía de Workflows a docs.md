---
estado: Hecho
prioridad: Media
area: Documentación
tipo: Mejora
esfuerzo: S
orden: 415
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Extraer documentación pública fuera del vault]]"
propuesta: P51
origen: La guía pública de Workflows seguía viviendo en el vault
cssclasses:
  - backlog
---

# Extraer la guía de Workflows a docs

## Contexto / Problema

> [!info] Situación actual
> [[Documentación/Desarrollo/Backlog/Fichas/Extraer documentación pública fuera del vault|P34]] dejó en `docs/` las guías públicas de uso, seguridad, comunidad y release notes, con stubs en el vault para conservar wikilinks. Pero la guía de **Workflows en Canvas** seguía siendo contenido real dentro de `Documentación/Desarrollo/`.
>
> Según la frontera de [[Documentación/Desarrollo/Backlog/Fichas/Inventario y frontera de docs públicas vs internas|P33]], el catálogo de tools y `Marcos` son referencia interna; la guía de Workflows es documentación de usuario.

## Por qué importa

> [!warning] Impacto
> - El vault mezclaba una guía de usuario con documentación de desarrollo.
> - `docs/` no cubría la capacidad principal del plugin: workflows, workspaces y paneles.
> - Un lector público tenía que entrar al vault para entender los nodos y el Canvas.

## Propuesta

> [!tip] Qué hicimos
> - Mover el contenido de `Workflows en Canvas` a `docs/workflows.md`.
> - Convertir los enlaces internos al sandbox (`Workspaces/...`) en enlaces relativos al repo.
> - Dejar un **stub** en el vault que apunta a `docs/workflows.md`, para no romper los wikilinks del backlog y de `Paneles`.
> - Añadir la guía al índice `docs/README.md`.
> - Mantener el catálogo y `Marcos` en el vault: son referencia interna, no guía de usuario.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `docs/workflows.md` contiene la guía completa.
> - [x] `docs/README.md` enlaza la guía.
> - [x] El vault solo conserva un stub de navegación.
> - [x] Los enlaces al sandbox apuntan al repo, no a wikilinks.
> - [x] El catálogo y `Marcos` siguen en el vault.
> - [x] Sin cambios de comportamiento del plugin.

## Verificación

> [!success] Antes de cerrar
> - [x] Enlaces de `docs/workflows.md` revisados.
> - [x] Stub conserva `[[Workflows en Canvas]]`.
> - [x] `docs/README.md` actualizado.
> - [x] Sin tests/build afectados (solo documentación).
> - [x] Release 0.5.45 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Extraer documentación pública fuera del vault|P34]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Inventario y frontera de docs públicas vs internas|P33]].
> - [`docs/workflows.md`](https://github.com/jaminsmoke/obsidian-composio-tools/blob/main/docs/workflows.md).

## Implementación

> [!example]- Implementación 2026-12-09 (cierre 0.5.45)
>
> ### Resumen
> La guía de Workflows sale del vault. `docs/` queda como canónico público; el vault conserva el stub y la documentación interna.
>
> ### Cambios
> - `docs/workflows.md` con el contenido de la guía.
> - `Workflows en Canvas.md` reducido a stub.
> - `docs/README.md` y `Documentación.md` actualizados.
> - Enlaces del sandbox convertidos a rutas del repo con `%20`.
>
> ### Resultado
> - Sin cambios de código; 582 tests siguen en verde.
> - El catálogo de tools y `Marcos` permanecen privados por decisión de P33.