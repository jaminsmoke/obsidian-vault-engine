---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GIST_FORKS"
nombre: "Forks de un gist"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - list
  - table
  - timeline
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - chart
estado: "completado"
aliases:
  - "Forks de gist"
---
# Forks de un gist

Tool `GITHUB_LIST_GIST_FORKS` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_GIST_FORKS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `details: []` para el gist `67c8397a…` (sin forks).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Bifurcaciones del gist, envueltas en `details`.

```composio
type: list
tool: GITHUB_LIST_GIST_FORKS
label: "Forks"
path: "details"
limit: 20
item: "{{html_url}}"
empty: "Este gist no tiene forks."
refresh: open
args:
  gist_id: "67c8397ab64ca4005e001d33561d7523"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_GIST_FORKS
label: "Revisar forks"
args:
  gist_id: "67c8397ab64ca4005e001d33561d7523"
```
