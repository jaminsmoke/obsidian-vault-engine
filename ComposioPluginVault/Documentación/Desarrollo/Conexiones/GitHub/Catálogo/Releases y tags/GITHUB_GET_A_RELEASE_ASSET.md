---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_RELEASE_ASSET"
nombre: "Get a release asset"
familia: "Releases y tags"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - chart
  - timeline
estado: "completado"
aliases:
  - "Get a release asset"
---

# Get a release asset

Tool `GITHUB_GET_A_RELEASE_ASSET` · lectura · Releases y tags.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `table`, `button`, `actions`
- **Recomendado**: `fields` con el nombre enlazado a la descarga
- **Limitaciones**: `asset_id` es numérico; se obtiene de `GITHUB_LIST_RELEASE_ASSETS`. `browser_download_url` apunta al archivo.

## Metadatos del asset

```composio
type: fields
tool: GITHUB_GET_A_RELEASE_ASSET
label: Asset de la release
refresh: manual
props:
  - path: name
    label: Archivo
    format: link
    hrefPath: browser_download_url
  - path: size
    label: Tamaño
    format: number
  - path: download_count
    label: Descargas
    format: number
  - path: content_type
    label: Tipo
  - path: created_at
    label: Creado
    format: date
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  asset_id: 842339744
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_RELEASE_ASSET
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
- key: asset_id
  label: Asset id
  type: number
  default: 842339744
  required: true
```
