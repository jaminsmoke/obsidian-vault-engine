---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_COMMONLY_USED_LICENSES"
nombre: "Get all commonly used licenses"
familia: "Licencias y cumplimiento"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - value
  - list
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Licencias de uso común"
---

# Licencias de uso común

Tool `GITHUB_LIST_COMMONLY_USED_LICENSES` · lectura · Licencias y cumplimiento.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_COMMONLY_USED_LICENSES`
- **Familia**: Licencias y cumplimiento
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` sobre `licenses`
- **Limitaciones**: Solo devuelve el catálogo de licencias (13 en total), no el texto legal: para eso usa [[GITHUB_GET_LICENSE]]. `featured: true` reduce la lista a 3 (`apache-2.0`, `gpl-3.0`, `mit`). `per_page` admite 1–100.

> [!note] Respuesta verificada
> Solo devuelve el catálogo de licencias (13 en total), no el texto legal: para eso usa [[GITHUB_GET_LICENSE]].

```composio
type: table
tool: GITHUB_LIST_COMMONLY_USED_LICENSES
path: licenses
label: Licencias de uso común
limit: 15
empty: Sin licencias.
refresh: manual
columns:
  - label: Clave
    path: key
  - label: Nombre
    path: name
  - label: SPDX
    path: spdx_id
  - label: Enlace
    path: url
    format: link
args:
  per_page: 100
```

## Ejemplo compatible

Solo las licencias destacadas por GitHub.

```composio
type: table
tool: GITHUB_LIST_COMMONLY_USED_LICENSES
path: licenses
label: Licencias destacadas
empty: Sin licencias destacadas.
refresh: manual
columns:
  - label: Clave
    path: key
  - label: Nombre
    path: name
  - label: SPDX
    path: spdx_id
args:
  featured: true
  per_page: 100
```
