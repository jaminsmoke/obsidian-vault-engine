---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_PULL_REQUEST"
nombre: "Create a pull request"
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
  - "Crear pull request"
---

# Crear pull request

Tool `GITHUB_CREATE_A_PULL_REQUEST` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_PULL_REQUEST`
- **Familia**: Revisión
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con campos obligatorios y `default`
- **Limitaciones**: Escritura: permiso global más confirmación con los argumentos. La rama `head` ya debe existir y `owner`/`repo` van fijos en `args`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


```composio
type: form
tool: GITHUB_CREATE_A_PULL_REQUEST
label: Crear pull request
submit: Crear PR
description: Abre un PR en SiberIA-Solutions/WebLandingPage. La rama head ya debe
  existir.
fields:
- key: title
  label: Título
  required: true
- key: head
  label: Rama origen
  required: true
  type: select
  options:
  - dev
  - feat/knowledge-rag-pipeline
  - feat/logistics-pipeline-sprites
  - fix-doc-indexing-scene1-lines
  - hotfix/r8-1-cls-lcp
  - master
  - perf/pagespeed-r8
  - perf/r8-2-structural
  - refactor/pipeline-shared-r6
  default: dev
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
- key: base
  label: Rama destino
  default: master
  required: true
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
- key: body
  label: Descripción
  type: textarea
- key: draft
  label: Borrador
  type: checkbox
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
- label: Ejecutar
  tool: GITHUB_CREATE_A_PULL_REQUEST
  result: notice
  args:
    owner: SiberIA-Solutions
    repo: WebLandingPage
    head: dev
    base: master
  confirm: true
```
