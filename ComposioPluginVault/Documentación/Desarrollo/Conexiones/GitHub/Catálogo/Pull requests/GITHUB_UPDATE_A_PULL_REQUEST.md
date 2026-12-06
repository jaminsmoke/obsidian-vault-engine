---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_PULL_REQUEST"
nombre: "Update a pull request"
familia: "Pull requests"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Actualizar PR"
---

# Actualizar PR

Tool `GITHUB_UPDATE_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `form`, `button`, `actions`
- **Limitaciones**: Escritura: permiso global y confirmación. Los campos vacíos se omiten y no cambian el PR; para borrar el cuerpo habría que enviar una cadena vacía, que el formulario no distingue de «sin cambios». La rama `base` se carga con `optionsFrom`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_PULL_REQUEST
label: Actualizar PR
submit: Guardar cambios
description: 'Actualiza un PR en SiberIA-Solutions/WebLandingPage. El PR #2 es una
  referencia ya fusionada.'
result: notice
successMessage: PR actualizado.
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 2
  required: true
- key: title
  label: Título
- key: body
  label: Descripción
  type: textarea
- key: state
  label: Estado
  type: select
  options:
  - open
  - closed
- key: base
  label: Rama base
  type: select
  options:
  - main
  - master
  optionsFrom:
    tool: GITHUB_LIST_BRANCHES
    pages: 10
    args:
      owner: '{{owner}}'
      repo: '{{repo}}'
      per_page: 100
    path: branches
    valuePath: name
    labelPath: name
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool.

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Actualizar PR
  tool: GITHUB_UPDATE_A_PULL_REQUEST
  result: notice
  args:
    owner: SiberIA-Solutions
    repo: WebLandingPage
    pull_number: 2
    state: open
    base: master
  confirm: true
```
