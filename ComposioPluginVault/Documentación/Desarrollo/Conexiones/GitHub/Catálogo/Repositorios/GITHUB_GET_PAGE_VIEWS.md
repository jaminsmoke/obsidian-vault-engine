---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PAGE_VIEWS"
nombre: "Get page views"
familia: "Repositorios"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Vistas de la página del repositorio"
---

# Vistas de la página del repositorio

Tool `GITHUB_GET_PAGE_VIEWS` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_PAGE_VIEWS`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: GitHub solo conserva las últimas dos semanas de métricas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_GET_PAGE_VIEWS
path: views
label: Vistas por día
limit: 14
empty: Sin vistas registradas.
refresh: manual
columns:
  - label: Día
    path: timestamp
    format: date
  - label: Vistas
    path: count
    format: number
  - label: Únicas
    path: uniques
    format: number
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per: day
```
