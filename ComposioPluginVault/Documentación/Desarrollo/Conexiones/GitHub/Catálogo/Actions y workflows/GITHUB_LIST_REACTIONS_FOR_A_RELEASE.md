---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REACTIONS_FOR_A_RELEASE"
nombre: "List reactions for a release"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - value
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
  - "Reacciones de una release"
---

# Reacciones de una release

Tool `GITHUB_LIST_REACTIONS_FOR_A_RELEASE` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REACTIONS_FOR_A_RELEASE`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `list`, `value`, `table`, `button`, `actions`, `form`
- **Recomendado**: `list` con un elemento por recurso
- **Limitaciones**: La release `0.4.21` no tiene reacciones todavía, así que la lista llega vacía; `content` filtra por `+1`, `heart`, `rocket`, etc.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_LIST_REACTIONS_FOR_A_RELEASE
path: details
label: Reacciones
item: "{{content}}"
subtitle: "{{user.login}}"
limit: 10
empty: Sin reacciones.
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  release_id: "471593085"
```
