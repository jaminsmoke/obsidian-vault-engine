---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GIST_COMMENTS"
nombre: "Comentarios de un gist"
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
  - "Comentarios de gist"
---
# Comentarios de un gist

Tool `GITHUB_LIST_GIST_COMMENTS` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_GIST_COMMENTS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `data: []` para el gist `67c8397a…` (0 comentarios).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Comentarios del gist, bajo la clave `data`. Ojo: no es `details` como en otras listas.

```composio
type: list
tool: GITHUB_LIST_GIST_COMMENTS
label: "Comentarios"
path: "data"
limit: 20
item: "{{user.login}}"
subtitle: "{{body}}"
empty: "Este gist no tiene comentarios."
refresh: open
args:
  gist_id: "67c8397ab64ca4005e001d33561d7523"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_GIST_COMMENTS
label: "Revisar comentarios"
args:
  gist_id: "67c8397ab64ca4005e001d33561d7523"
```
