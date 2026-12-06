---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_AUTOLINKS"
nombre: "Get all autolinks of a repository"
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
  - "Autolinks del repositorio"
---

# Autolinks del repositorio

Tool `GITHUB_LIST_REPOSITORY_AUTOLINKS` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_AUTOLINKS`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Puede estar vacío si no hay autolinks.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_AUTOLINKS
path: details
label: Autolinks
limit: 10
empty: Sin autolinks.
refresh: manual
columns:
  - label: Prefijo
    path: key_prefix
  - label: Plantilla
    path: url_template
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
