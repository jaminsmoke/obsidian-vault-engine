---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_ISSUES_AND_PULL_REQUESTS"
nombre: "Search issues and pull requests"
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
  - "Buscar issues y pull requests"
---

# Buscar issues y pull requests

Tool `GITHUB_SEARCH_ISSUES_AND_PULL_REQUESTS` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SEARCH_ISSUES_AND_PULL_REQUESTS`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table` con número, título, estado y autor
- **Limitaciones**: Solo lee. `q` usa la sintaxis de búsqueda de GitHub; añade `is:issue` o `is:pr` para separar los resultados. La respuesta mínima agrupa los elementos en `items`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_SEARCH_ISSUES_AND_PULL_REQUESTS
path: items
label: Búsqueda de PRs
link: "{{html_url}}"
limit: 10
empty: Sin resultados.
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
  q: "repo:microsoft/vscode is:pr"
  per_page: 10
  response_detail: minimal
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_SEARCH_ISSUES_AND_PULL_REQUESTS
label: Buscar issues y PRs
submit: Buscar
fields:
- key: q
  label: Consulta
  default: "repo:microsoft/vscode is:pr"
  required: true
- key: per_page
  label: Resultados
  type: number
  default: 10
args:
  response_detail: minimal
```
