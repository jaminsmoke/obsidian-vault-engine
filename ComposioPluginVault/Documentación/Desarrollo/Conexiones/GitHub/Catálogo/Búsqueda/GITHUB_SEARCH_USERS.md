---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_USERS"
nombre: "Search users"
familia: "Búsqueda"
tipo: "lectura"
bloque_recomendado:
  - list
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
  - "Search users"
---

# Search users

Tool `GITHUB_SEARCH_USERS` · lectura · Búsqueda.

## Ficha

- **Bloques compatibles**: `list`, `table`, `value`, `form`
- **Recomendado**: `list` con enlace al perfil y el tipo de cuenta como subtítulo
- **Limitaciones**: `q` es obligatorio. Los resultados van en `items`; `sort` admite `followers`, `repositories` o `joined`.

## Búsqueda fija

```composio
type: list
tool: GITHUB_SEARCH_USERS
path: items
label: Usuarios
item: "{{login}}"
subtitle: "{{type}}"
link: "{{html_url}}"
limit: 10
empty: Sin usuarios.
refresh: manual
args:
  q: jaminsmoke
  sort: followers
  per_page: 10
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_SEARCH_USERS
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: q
  label: Consulta
  default: jaminsmoke
  required: true
- key: sort
  label: Ordenar por
  type: select
  options:
  - followers
  - repositories
  - joined
- key: order
  label: Dirección
  type: select
  options:
  - desc
  - asc
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  sort: followers
  per_page: 10
```
