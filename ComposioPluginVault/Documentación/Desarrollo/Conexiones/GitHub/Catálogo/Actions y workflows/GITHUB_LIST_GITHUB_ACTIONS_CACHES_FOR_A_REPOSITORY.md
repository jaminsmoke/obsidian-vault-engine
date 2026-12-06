---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GITHUB_ACTIONS_CACHES_FOR_A_REPOSITORY"
nombre: "List github actions caches for a repository"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - value
  - list
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Cachés de Actions"
---

# Cachés del repositorio

Tool `GITHUB_LIST_GITHUB_ACTIONS_CACHES_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_GITHUB_ACTIONS_CACHES_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas del recurso
- **Limitaciones**: En un repositorio sin `actions/cache` la lista llega vacía con `total_count: 0`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_GITHUB_ACTIONS_CACHES_FOR_A_REPOSITORY
path: actions_caches
label: Cachés
limit: 10
empty: Sin cachés guardadas.
refresh: manual
columns:
  - label: Clave
    path: key
  - label: Rama
    path: ref
  - label: Bytes
    path: size_in_bytes
  - label: Último uso
    path: last_accessed_at
    format: date
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
