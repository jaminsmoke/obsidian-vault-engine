---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_WORKFLOWS"
nombre: "List repository workflows"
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
  - "Workflows"
---

# Workflows del repositorio

Tool `GITHUB_LIST_REPOSITORY_WORKFLOWS` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_WORKFLOWS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas del recurso
- **Limitaciones**: Devuelve 2 workflows (`CI` y `Release`) en el repositorio del plugin; `total_count` confirma el total aunque se pagine.

> [!note] Respuesta verificada
> Devuelve 2 workflows (CI y Release) en el repositorio del plugin; total_count confirma el total aunque se pagine.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_WORKFLOWS
path: workflows
label: Workflows
link: "{{html_url}}"
limit: 10
empty: Sin workflows.
refresh: manual
columns:
  - label: Workflow
    path: name
  - label: Archivo
    path: path
  - label: Estado
    path: state
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
