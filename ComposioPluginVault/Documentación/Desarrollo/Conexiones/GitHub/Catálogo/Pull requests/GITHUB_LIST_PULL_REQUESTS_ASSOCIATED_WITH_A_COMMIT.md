---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PULL_REQUESTS_ASSOCIATED_WITH_A_COMMIT"
nombre: "List pull requests associated with a commit"
familia: "Pull requests"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - list
  - timeline
  - value
  - button
  - actions
  - form
  - table
bloque_incompatible:
  - fields
  - chart
estado: "completado"
aliases:
  - "PRs de un commit"
---

# PRs de un commit

Tool `GITHUB_LIST_PULL_REQUESTS_ASSOCIATED_WITH_A_COMMIT` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PULL_REQUESTS_ASSOCIATED_WITH_A_COMMIT`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `form`
- **Recomendado**: `table` con número, título, estado y fecha
- **Limitaciones**: Solo lee. La respuesta agrupa los PRs en `pull_requests`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_PULL_REQUESTS_ASSOCIATED_WITH_A_COMMIT
path: pull_requests
label: PRs del commit
link: "{{html_url}}"
limit: 10
empty: Sin pull requests.
refresh: manual
columns:
  - label: "#"
    path: number
    link: true
  - label: Título
    path: title
    link: true
  - label: Estado
    path: state
    format: badge
    map:
      open: green
      closed: red
  - label: Autor
    path: user.login
  - label: Cerrado
    path: closed_at
    format: relative
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
  commit_sha: b5e887fbbf668750dbb6c199fbee7da26615ad97
  per_page: 10
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_PULL_REQUESTS_ASSOCIATED_WITH_A_COMMIT
label: PRs de un commit
submit: Consultar
fields:
- key: commit_sha
  label: SHA del commit
  default: b5e887fbbf668750dbb6c199fbee7da26615ad97
  required: true
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
```
