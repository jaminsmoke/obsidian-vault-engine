---
tags:
  - composio
  - github-tool
slug: "GITHUB_FIND_PULL_REQUESTS"
nombre: "Find pull requests"
familia: "Pull requests"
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
  - "Buscar pull requests"
---

# Buscar pull requests

Tool `GITHUB_FIND_PULL_REQUESTS` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_FIND_PULL_REQUESTS`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table` con número, título, estado y autor
- **Limitaciones**: La búsqueda usa la sintaxis de GitHub; `query` puede incluir `is:merged`, `author:` o `label:`. La respuesta mínima agrupa los PRs en `pull_requests`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_FIND_PULL_REQUESTS
path: pull_requests
label: Buscar PRs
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
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
  query: "is:pr"
  state: all
  per_page: 10
  response_detail: minimal
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_FIND_PULL_REQUESTS
label: Buscar PRs
submit: Buscar
fields:
- key: query
  label: Consulta
  default: "is:pr"
  required: true
- key: state
  label: Estado
  type: select
  options:
  - open
  - closed
  - all
  default: all
- key: per_page
  label: Resultados
  type: number
  default: 10
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
  response_detail: minimal
```
