---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_LICENSE"
nombre: "Get a license"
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
  - "Detalle de una licencia"
---

# Detalle de una licencia

Tool `GITHUB_GET_LICENSE` · lectura · Licencias y cumplimiento.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_LICENSE`
- **Familia**: Licencias y cumplimiento
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con nombre, SPDX, descripción y enlace
- **Limitaciones**: `license` es la clave del catálogo (`mit`, `apache-2.0`, …), no el nombre visible. La respuesta incluye el texto legal completo en `body` (1.069 caracteres para MIT), además de `permissions`, `conditions` y `limitations` como listas de etiquetas.

```composio
type: fields
tool: GITHUB_GET_LICENSE
label: Licencia MIT
refresh: manual
props:
  - path: name
    label: Nombre
  - path: spdx_id
    label: SPDX
  - path: key
    label: Clave
  - path: featured
    label: Destacada
  - path: description
    label: Descripción
  - path: html_url
    label: Enlace
    format: link
args:
  license: mit
```

## Ejemplo compatible

Texto legal completo de la licencia.

```composio
type: value
tool: GITHUB_GET_LICENSE
path: body
label: Texto de la licencia
format: text
args:
  license: mit
```
