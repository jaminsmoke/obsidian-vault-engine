---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CODE_OF_CONDUCT"
nombre: "Get a code of conduct"
familia: "Licencias y cumplimiento"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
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
  - "Detalle de un código de conducta"
---

# Detalle de un código de conducta

Tool `GITHUB_GET_CODE_OF_CONDUCT` · lectura · Licencias y cumplimiento.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CODE_OF_CONDUCT`
- **Familia**: Licencias y cumplimiento
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con nombre y clave; el texto va en un bloque `value`
- **Limitaciones**: `key` es la clave del catálogo (`contributor_covenant`, `django`). `html_url` llega como `null`, así que no sirve como enlace. El texto completo está en `body` (5.224 caracteres para Contributor Covenant).

```composio
type: fields
tool: GITHUB_GET_CODE_OF_CONDUCT
label: Código de conducta
refresh: manual
props:
  - path: name
    label: Nombre
  - path: key
    label: Clave
  - path: url
    label: URL de la API
    format: link
args:
  key: contributor_covenant
```

## Ejemplo compatible

Texto completo del código de conducta.

```composio
type: value
tool: GITHUB_GET_CODE_OF_CONDUCT
path: body
label: Texto del código de conducta
format: text
args:
  key: contributor_covenant
```
