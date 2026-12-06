---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GIST_COMMITS"
nombre: "List gist commits"
familia: "Commits y git"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - list
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Commits de un gist"
---

# Commits de un gist

Tool `GITHUB_LIST_GIST_COMMITS` · lectura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_GIST_COMMITS`
- **Familia**: Commits y git
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table` con versión, fecha, autor y cambios
- **Limitaciones**: Solo lee. Necesita un `gist_id` real; el ejemplo usa un gist público con un commit.

```composio
type: table
tool: GITHUB_LIST_GIST_COMMITS
path: commits
label: Commits del gist
link: "{{url}}"
limit: 20
empty: Sin commits.
refresh: manual
columns:
  - label: Versión
    path: version
    format: short
    link: true
  - label: Fecha
    path: committed_at
    format: relative
  - label: Autor
    path: user.login
  - label: Cambios
    path: change_status.total
    format: number
args:
  gist_id: e14e4549d3afca24fa96f0afab405586
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_GIST_COMMITS
label: Commits de un gist
submit: Consultar
fields:
- key: gist_id
  label: ID del gist
  default: e14e4549d3afca24fa96f0afab405586
  required: true
- key: per_page
  label: Resultados
  type: number
  default: 20
```
