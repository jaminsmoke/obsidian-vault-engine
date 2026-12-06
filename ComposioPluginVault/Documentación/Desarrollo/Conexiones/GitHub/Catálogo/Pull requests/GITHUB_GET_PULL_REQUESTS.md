---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PULL_REQUESTS"
nombre: "Get pull requests"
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
  - "Listar pull requests"
---

# Listar pull requests

Tool `GITHUB_GET_PULL_REQUESTS` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_PULL_REQUESTS`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table` con número, título, estado y autor
- **Limitaciones**: La respuesta agrupa los PRs en `pull_requests`. `state` acepta `open`, `closed` o `all`; `head` y `base` permiten filtrar por rama.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_GET_PULL_REQUESTS
path: pull_requests
label: Pull requests del repositorio
link: "{{html_url}}"
limit: 20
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
  state: all
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_PULL_REQUESTS
label: Listar pull requests
submit: Consultar
fields:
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
  default: 20
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
```
