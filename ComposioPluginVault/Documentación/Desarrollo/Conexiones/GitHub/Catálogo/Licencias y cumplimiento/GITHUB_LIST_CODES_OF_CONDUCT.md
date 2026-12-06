---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CODES_OF_CONDUCT"
nombre: "Get all codes of conduct"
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
  - "Códigos de conducta disponibles"
---

# Códigos de conducta disponibles

Tool `GITHUB_LIST_CODES_OF_CONDUCT` · lectura · Licencias y cumplimiento.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CODES_OF_CONDUCT`
- **Familia**: Licencias y cumplimiento
- **Bloques compatibles**: `table`, `value`, `list`, `button`, `actions`, `form`
- **Recomendado**: `table` sobre `details`
- **Limitaciones**: GitHub solo publica dos códigos (`django` y `contributor_covenant`) y la lista llega bajo `details`, no bajo `codes_of_conduct`. No admite argumentos ni paginación.

```composio
type: table
tool: GITHUB_LIST_CODES_OF_CONDUCT
path: details
label: Códigos de conducta
empty: Sin códigos de conducta.
refresh: manual
columns:
  - label: Clave
    path: key
  - label: Nombre
    path: name
  - label: Enlace
    path: url
    format: link
```
