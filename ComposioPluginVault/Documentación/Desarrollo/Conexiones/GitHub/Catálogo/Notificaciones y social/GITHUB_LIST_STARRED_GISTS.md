---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_STARRED_GISTS"
nombre: "List starred gists"
familia: "Notificaciones y social"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Gists destacados"
---

# Gists destacados

Tool `GITHUB_LIST_STARRED_GISTS` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_STARRED_GISTS`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con descripción, autor y fecha
- **Limitaciones**: No necesita `args`. La lista va en `gists`; puede venir vacía si no has destacado ningún gist.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_STARRED_GISTS
path: gists
label: Gists destacados
link: "{{html_url}}"
limit: 10
empty: Sin gists destacados.
refresh: manual
columns:
  - label: Descripción
    path: description
  - label: Autor
    path: owner.login
  - label: Actualizado
    path: updated_at
    format: relative
args:
  per_page: 10
```

## Lista

```composio
type: list
tool: GITHUB_LIST_STARRED_GISTS
path: gists
label: Gists destacados
item: "{{description}}"
subtitle: "{{owner.login}} · {{updated_at}}"
link: "{{html_url}}"
limit: 5
empty: Sin gists destacados.
refresh: manual
args:
  per_page: 5
```
