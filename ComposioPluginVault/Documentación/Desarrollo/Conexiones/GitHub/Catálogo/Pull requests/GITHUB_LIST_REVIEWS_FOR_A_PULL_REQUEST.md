---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REVIEWS_FOR_A_PULL_REQUEST"
nombre: "List reviews for a pull request"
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
  - "Reviews de un PR"
---

# Reviews de un PR

Tool `GITHUB_LIST_REVIEWS_FOR_A_PULL_REQUEST` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REVIEWS_FOR_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table` con estado, autor y fecha
- **Limitaciones**: Solo lee. La respuesta agrupa las reviews en `reviews`; el ejemplo usa un PR público de VS Code con reviews reales. El cuerpo puede contener HTML y markdown.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REVIEWS_FOR_A_PULL_REQUEST
path: reviews
label: Reviews del PR #352206
link: "{{html_url}}"
limit: 20
empty: Sin reviews.
refresh: manual
columns:
  - label: Estado
    path: state
    format: badge
    link: true
    map:
      APPROVED: green
      CHANGES_REQUESTED: red
      COMMENTED: yellow
      PENDING: blue
  - label: Autor
    path: user.login
  - label: Enviada
    path: submitted_at
    format: relative
args:
  owner: microsoft
  repo: vscode
  pull_number: 352206
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_REVIEWS_FOR_A_PULL_REQUEST
label: Reviews de un PR
submit: Consultar
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 352206
  required: true
- key: per_page
  label: Resultados
  type: number
  default: 20
args:
  owner: microsoft
  repo: vscode
```
