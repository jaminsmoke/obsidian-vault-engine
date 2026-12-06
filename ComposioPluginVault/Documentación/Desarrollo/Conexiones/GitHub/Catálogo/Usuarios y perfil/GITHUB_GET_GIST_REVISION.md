---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GIST_REVISION"
nombre: "Revisión de un gist"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Revisión de gist"
---
# Revisión de un gist

Tool `GITHUB_GET_GIST_REVISION` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GIST_REVISION`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: Revisión `db0e88b5…` del gist `67c8397a…`: +567 líneas, 2026-12-06.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Devuelve el gist tal como estaba en una revisión concreta; el SHA sale de `history[0].version`.

```composio
type: fields
tool: GITHUB_GET_GIST_REVISION
label: "Revisión del gist"
refresh: manual
args:
  gist_id: "67c8397ab64ca4005e001d33561d7523"
  sha: "db0e88b528873d5a5790769bab8f3c9046c12de2"
props:
- path: "description"
  label: "Descripción"
- path: "history.0.version"
  label: "SHA"
- path: "history.0.committed_at"
  label: "Fecha"
  format: date
- path: "history.0.change_status.additions"
  label: "Líneas añadidas"
  format: number
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_GET_GIST_REVISION
label: "SHA de la revisión"
path: "history.0.version"
format: text
refresh: manual
args:
  gist_id: "67c8397ab64ca4005e001d33561d7523"
  sha: "db0e88b528873d5a5790769bab8f3c9046c12de2"
```
