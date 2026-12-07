---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_LATEST_RELEASE"
nombre: "Get the latest release"
familia: "Releases y tags"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Get the latest release"
---

# Get the latest release

Tool `GITHUB_GET_THE_LATEST_RELEASE` · lectura · Releases y tags.

## Ficha

- **Bloques compatibles**: `value`, `fields`, `button`, `actions`
- **Recomendado**: `value` para la etiqueta y `fields` para el resumen
- **Limitaciones**: Solo devuelve la última release publicada, no borrador ni prerelease. El repositorio debe tener al menos una.

## Última release

```composio
type: fields
tool: GITHUB_GET_THE_LATEST_RELEASE
label: Última release
refresh: open
ttl: 300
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
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_THE_LATEST_RELEASE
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
```
