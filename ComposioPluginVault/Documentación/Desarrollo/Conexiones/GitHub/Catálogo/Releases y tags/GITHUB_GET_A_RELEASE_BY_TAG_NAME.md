---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_RELEASE_BY_TAG_NAME"
nombre: "Get a release by tag name"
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
  - "Get a release by tag name"
---

# Get a release by tag name

Tool `GITHUB_GET_A_RELEASE_BY_TAG_NAME` · lectura · Releases y tags.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `table`, `button`, `actions`
- **Recomendado**: `fields` cuando ya conoces la etiqueta
- **Limitaciones**: La release y el tag deben existir. `tag` es el nombre visible, por ejemplo `0.4.1`.

## Release por etiqueta

```composio
type: fields
tool: GITHUB_GET_A_RELEASE_BY_TAG_NAME
label: Release por tag
refresh: manual
props:
  - path: name
    label: Nombre
  - path: tag_name
    label: Etiqueta
    format: link
    hrefPath: html_url
  - path: published_at
    label: Publicada
    format: date
  - path: prerelease
    label: Prerelease
    format: boolean
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  tag: 0.4.1
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_RELEASE_BY_TAG_NAME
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
- key: tag
  label: Etiqueta
  default: 0.4.1
  required: true
  type: select
  options:
  - 0.4.7
  - 0.4.6
  - 0.4.5
  - 0.4.4
  - 0.4.3
  - 0.4.2
  - 0.4.1
  optionsFrom:
    tool: GITHUB_LIST_REPOSITORY_TAGS
    pages: 10
    args:
      owner: '{{owner}}'
      repo: '{{repo}}'
      per_page: 100
    path: tags
    valuePath: name
    labelPath: name
```
