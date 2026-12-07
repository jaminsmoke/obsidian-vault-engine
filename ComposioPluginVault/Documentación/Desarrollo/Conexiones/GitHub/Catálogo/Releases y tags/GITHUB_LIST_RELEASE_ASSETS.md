---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_RELEASE_ASSETS"
nombre: "List release assets"
familia: "Releases y tags"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "List release assets"
---

# List release assets

Tool `GITHUB_LIST_RELEASE_ASSETS` · lectura · Releases y tags.

## Ficha

- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`
- **Recomendado**: `table` con tamaño y descargas
- **Limitaciones**: Necesita `release_id`. La lista va en `assets`.

## Assets de una release

```composio
type: table
tool: GITHUB_LIST_RELEASE_ASSETS
path: assets
label: Assets
link: "{{browser_download_url}}"
limit: 20
empty: Sin assets.
refresh: manual
columns:
  - label: Archivo
    path: name
  - label: Tamaño
    path: size
    format: number
  - label: Descargas
    path: download_count
    format: number
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  release_id: 471490723
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_RELEASE_ASSETS
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: release_id
  label: ID de la release
  type: number
  default: 471490723
  required: true
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 20
```
