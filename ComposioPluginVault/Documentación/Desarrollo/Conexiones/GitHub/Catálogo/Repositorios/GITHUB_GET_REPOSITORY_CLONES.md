---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_CLONES"
nombre: "Get repository clones"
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
  - "Clones del repositorio"
---

# Clones del repositorio

Tool `GITHUB_GET_REPOSITORY_CLONES` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_CLONES`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: GitHub solo conserva las últimas dos semanas de métricas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_GET_REPOSITORY_CLONES
path: clones
label: Clones por día
limit: 14
empty: Sin clones registrados.
refresh: manual
columns:
  - label: Día
    path: timestamp
    format: date
  - label: Clones
    path: count
    format: number
  - label: Únicos
    path: uniques
    format: number
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per: day
```
