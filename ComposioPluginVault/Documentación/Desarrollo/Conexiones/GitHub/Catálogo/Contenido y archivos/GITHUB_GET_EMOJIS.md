---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_EMOJIS"
nombre: "Get emojis"
familia: "Contenido y archivos"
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
  - "Mapa de emojis"
---

# Mapa de emojis

Tool `GITHUB_GET_EMOJIS` · lectura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_EMOJIS`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `fields`, `value`, `form`
- **Recomendado**: `fields` con algunos emojis; el mapa completo es muy grande
- **Limitaciones**: Solo lee. La respuesta es un objeto `nombre → URL`; no es una lista, así que `table` y `list` no sirven directamente.

```composio
type: fields
tool: GITHUB_GET_EMOJIS
label: Emojis de GitHub
refresh: manual
props:
  - path: "+1"
    label: +1
    format: image
  - path: "-1"
    label: -1
    format: image
  - path: tada
    label: tada
    format: image
  - path: heart
    label: heart
    format: image
```
