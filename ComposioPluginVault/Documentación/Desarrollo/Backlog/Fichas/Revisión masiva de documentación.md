---
estado: Por hacer
prioridad: Alta
area: Documentación
tipo: Mejora
esfuerzo: L
orden: 300
creado: 2026-12-08
depende_de:
  - "[[Workspace - ejemplo GitHub Repositories List]]"
propuesta: P27
origen: Docs obsoletas tras Workspaces 0.5.19–0.5.26
cssclasses:
  - backlog
---

# Revisión masiva de documentación

> [!note] Arranque 2026-12-08
> Tras el salto a Workspaces, work pages y el ejemplo GitHub, hay rutas, paneles y fichas que aún hablan de `Workflows/`, `Ejemplo/` u otros estados viejos. Hace falta un pase **completo** del vault de docs (y README del repo) para alinear con el producto actual.

## Contexto / Problema

> [!info] Situación actual
> - Enlaces rotos o a carpetas retiradas (`Workspaces/Ejemplo/`, demos bajo `Workflows/GitHub/…`).
> - Fichas **Hecho** con “seguimiento” o ejemplos que ya no existen.
> - `Inicio.md`, paneles, `Workflows en Canvas`, Seguridad, README(es) pueden quedar desfasados respecto a Ajustes Workspaces, «+» del árbol y contrato `return` → work page.
> - El catálogo de Conexiones es enorme: no es el foco de este ítem salvo menciones cruzadas rotas.

## Por qué importa

> [!warning] Impacto
> Documentación contradicha confunde al usuario (y a nosotros) y hace que cada feature nueva arrastre deuda de texto.

## Propuesta

> [!tip] Qué haremos
> - Inventario de `.md` bajo `ComposioPluginVault/Documentación/`, `Inicio.md`, `Paneles/`, `README.md` / `README.es.md`.
> - Corregir rutas al ejemplo canónico `Workspaces/GitHub/Repositories List/`.
> - Actualizar guías de uso (Canvas, Workspaces, work pages, outs vs `print`).
> - En fichas Hecho: dejar historia coherente; quitar “ejemplo actual” falso; enlazar al estado real.
> - No reescribir el catálogo de tools ni las release-notes históricas (salvo enlaces rotos graves en notas recientes).
> - Criterio: **una verdad** — lo que diga la doc debe poder abrirse en el vault o en el código actual.

## Ideas abiertas

> [!question] Por decidir
> - ¿El panel legado `Repositorios sin actividad.md` se archiva, se reescribe solo como pointer, o se elimina?
> - ¿Pase también a comentarios/help strings del plugin (código), o eso va con i18n en [[Partir los monolitos base.ts y panel.ts e internacionalizar]]?

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Inventario hecho (lista de archivos tocados / descartados)
> - [ ] Sin referencias activas a `Workspaces/Ejemplo/` ni a `Workflows/GitHub/` como si existieran en el vault
> - [ ] `Inicio.md` + `Workflows en Canvas` + README(es) alineados con 0.5.26+
> - [ ] Paneles y docs de desarrollo sin mentir sobre el ejemplo canónico
> - [ ] Probado: enlaces wiki principales abren algo real en Obsidian
> - [ ] Sin JS/TS inventado en el vault

## Plan / Tareas

> [!abstract] Pasos
>
> - [ ] Grep de rutas obsoletas (`Ejemplo`, `Workflows/GitHub`, `Herramienta.workpage` en vault, etc.)
> - [ ] Actualizar guías de usuario / desarrollo
> - [ ] Limpiar paneles y `Inicio`
> - [ ] Pasada a fichas Hecho (solo enlaces “actuales”)
> - [ ] README en / es
> - [ ] Checklist final en Obsidian

## Verificación

> [!success] Antes de cerrar
> - [ ] Grep de rutas muertas limpio (salvo historia explícita en release-notes antiguas)
> - [ ] Enlaces clave OK en Obsidian
> - [ ] Docs / changelog si el pase merita nota de release

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspace - ejemplo GitHub Repositories List]] · [[Partir los monolitos base.ts y panel.ts e internacionalizar]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]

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
