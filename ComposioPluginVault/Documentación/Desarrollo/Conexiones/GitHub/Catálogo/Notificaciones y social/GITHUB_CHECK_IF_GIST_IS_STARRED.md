---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_GIST_IS_STARRED"
nombre: "Check if a gist is starred"
familia: "Notificaciones y social"
tipo: "lectura"
bloque_recomendado:
  - value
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
  - "Comprobar gist destacado"
---

# Comprobar gist destacado

Tool `GITHUB_CHECK_IF_GIST_IS_STARRED` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_IF_GIST_IS_STARRED`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` con `is_starred` y `format: boolean`
- **Limitaciones**: `gist_id` es obligatorio. Devuelve `false` si el gist no está destacado; el valor está en `is_starred`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## ¿Está destacado?

```composio
type: value
tool: GITHUB_CHECK_IF_GIST_IS_STARRED
path: is_starred
label: ¿Gist destacado?
format: boolean
refresh: manual
args:
  gist_id: e14e4549d3afca24fa96f0afab405586
```
