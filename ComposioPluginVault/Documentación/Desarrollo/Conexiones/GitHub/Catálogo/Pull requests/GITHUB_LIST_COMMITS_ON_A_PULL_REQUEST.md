---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_COMMITS_ON_A_PULL_REQUEST"
nombre: "List commits on a pull request"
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
  - "Commits del PR"
---

# Commits del PR

Tool `GITHUB_LIST_COMMITS_ON_A_PULL_REQUEST` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_COMMITS_ON_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `timeline`, `form`
- **Recomendado**: `table` con SHA, mensaje, autor y fecha
- **Limitaciones**: Solo lee. La respuesta agrupa los commits en `commits`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_COMMITS_ON_A_PULL_REQUEST
path: commits
label: Commits del PR #2
link: "{{html_url}}"
limit: 10
empty: Sin commits.
refresh: manual
columns:
  - label: SHA
    path: sha
    format: short
    link: true
  - label: Mensaje
    path: commit.message
    format: line
    link: true
  - label: Autor
    path: author.login
  - label: Fecha
    path: commit.author.date
    format: relative
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
  pull_number: 2
  per_page: 10
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_COMMITS_ON_A_PULL_REQUEST
label: Commits de un PR
submit: Consultar
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 2
  required: true
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
```
