---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_LIST_CONCURRENCY_GROUPS_FOR_REPOSITORY"
nombre: "List concurrency groups for a repository"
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
  - "Grupos de concurrencia"
---

# Grupos de concurrencia del repositorio

Tool `GITHUB_ACTIONS_LIST_CONCURRENCY_GROUPS_FOR_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_LIST_CONCURRENCY_GROUPS_FOR_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `list`, `value`, `table`, `button`, `actions`, `form`
- **Recomendado**: `list` con un elemento por recurso
- **Limitaciones**: Solo aparecen grupos con ejecuciones en curso o en cola; con el repositorio en reposo la lista viene vacía, también en `Freemings`, que sí declara `concurrency` en sus workflows.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_ACTIONS_LIST_CONCURRENCY_GROUPS_FOR_REPOSITORY
path: concurrency_groups
label: Grupos de concurrencia
item: "{{group_name}}"
subtitle: "{{total}} en cola"
limit: 10
empty: Sin grupos de concurrencia activos.
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
