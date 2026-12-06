---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_RULESETS"
nombre: "Get all repository rulesets"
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
  - "Rulesets del repositorio"
---

# Rulesets del repositorio

Tool `GITHUB_LIST_REPOSITORY_RULESETS` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_RULESETS`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Puede estar vacío si no hay rulesets.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_RULESETS
path: rulesets
label: Rulesets
limit: 10
empty: Sin rulesets.
refresh: manual
columns:
  - label: ID
    path: id
  - label: Nombre
    path: name
  - label: Objetivo
    path: target
  - label: Aplicación
    path: enforcement
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
