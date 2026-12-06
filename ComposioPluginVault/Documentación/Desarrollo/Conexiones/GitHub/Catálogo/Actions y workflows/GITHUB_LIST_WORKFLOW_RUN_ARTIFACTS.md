---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_WORKFLOW_RUN_ARTIFACTS"
nombre: "List workflow run artifacts"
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
  - "Artefactos de una ejecución"
---

# Artefactos de una ejecución

Tool `GITHUB_LIST_WORKFLOW_RUN_ARTIFACTS` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_WORKFLOW_RUN_ARTIFACTS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas del recurso
- **Limitaciones**: La ejecución de capturas de `Freemings` tiene 1 artefacto (`capturas-diff`); `name` filtra por nombre.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_WORKFLOW_RUN_ARTIFACTS
path: artifacts
label: Artefactos
link: "{{archive_download_url}}"
limit: 10
empty: Sin artefactos.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Bytes
    path: size_in_bytes
  - label: Caducado
    path: expired
  - label: Creado
    path: created_at
    format: date
args:
  owner: jaminsmoke
  repo: Freemings
  run_id: "47132209576"
  per_page: 10
```
