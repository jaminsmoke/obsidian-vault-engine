---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REQUESTED_REVIEWERS_FOR_A_PULL_REQUEST"
nombre: "List requested reviewers for a pull request"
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
  - "Revisores solicitados de un PR"
---

# Revisores solicitados de un PR

Tool `GITHUB_LIST_REQUESTED_REVIEWERS_FOR_A_PULL_REQUEST` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REQUESTED_REVIEWERS_FOR_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table` con los usuarios pendientes de revisar
- **Limitaciones**: Solo lee. La respuesta separa `users` y `teams`; el ejemplo muestra `users` y avisa cuando está vacío. Los equipos se pueden consultar con un segundo bloque sobre `teams`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REQUESTED_REVIEWERS_FOR_A_PULL_REQUEST
path: users
label: Revisores solicitados del PR #352206
limit: 20
empty: Sin revisores pendientes.
refresh: manual
columns:
  - label: Usuario
    path: login
  - label: Tipo
    path: type
args:
  owner: microsoft
  repo: vscode
  pull_number: 352206
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_REQUESTED_REVIEWERS_FOR_A_PULL_REQUEST
label: Revisores solicitados
submit: Consultar
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 352206
  required: true
args:
  owner: microsoft
  repo: vscode
```
