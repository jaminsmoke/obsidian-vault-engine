---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PULL_REQUESTS_FILES"
nombre: "List pull requests files"
familia: "Pull requests"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - list
  - value
  - button
  - actions
  - form
  - table
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Archivos del PR"
---

# Archivos del PR

Tool `GITHUB_LIST_PULL_REQUESTS_FILES` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PULL_REQUESTS_FILES`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `form`
- **Recomendado**: `table` con ruta, estado y cambios
- **Limitaciones**: Solo lee. La respuesta agrupa los archivos en `details`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_PULL_REQUESTS_FILES
path: details
label: Archivos del PR #2
link: "{{blob_url}}"
limit: 20
empty: Sin archivos.
refresh: manual
columns:
  - label: Archivo
    path: filename
    link: true
  - label: Estado
    path: status
    format: badge
    map:
      added: green
      modified: yellow
      removed: red
      renamed: blue
  - label: Añadidas
    path: additions
    format: number
  - label: Borradas
    path: deletions
    format: number
  - label: Cambios
    path: changes
    format: number
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
  pull_number: 2
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_PULL_REQUESTS_FILES
label: Archivos de un PR
submit: Consultar
fields:
- key: pull_number
  label: Número de PR
  type: number
  default: 2
  required: true
- key: per_page
  label: Archivos por página
  type: number
  default: 20
args:
  owner: SiberIA-Solutions
  repo: WebLandingPage
```
