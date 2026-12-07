---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_RELEASE"
nombre: "Get a release"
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
  - "Get a release"
---

# Get a release

Tool `GITHUB_GET_A_RELEASE` · lectura · Releases y tags.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `table`, `button`, `actions`
- **Recomendado**: `fields` para el resumen de una release
- **Limitaciones**: `release_id` es numérico; se obtiene de `GITHUB_LIST_RELEASES`. El `html_url` sirve como enlace.

## Resumen de la release

```composio
type: fields
tool: GITHUB_GET_A_RELEASE
label: Release 0.4.1
refresh: manual
props:
  - path: name
    label: Nombre
  - path: tag_name
    label: Etiqueta
    format: link
    hrefPath: html_url
  - path: draft
    label: Borrador
    format: boolean
  - path: prerelease
    label: Prerelease
    format: boolean
  - path: published_at
    label: Publicada
    format: date
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  release_id: 471490723
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_RELEASE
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
```
