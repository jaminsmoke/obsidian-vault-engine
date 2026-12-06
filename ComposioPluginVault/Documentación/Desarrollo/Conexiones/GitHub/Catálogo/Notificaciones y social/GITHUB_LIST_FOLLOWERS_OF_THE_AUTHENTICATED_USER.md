---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_FOLLOWERS_OF_THE_AUTHENTICATED_USER"
nombre: "List followers of the authenticated user"
familia: "Notificaciones y social"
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
  - "Mis seguidores"
---

# Mis seguidores

Tool `GITHUB_LIST_FOLLOWERS_OF_THE_AUTHENTICATED_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_FOLLOWERS_OF_THE_AUTHENTICATED_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `list` con `login` y enlace al perfil
- **Limitaciones**: No necesita `args`; la lista va en `followers` y puede venir vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Lista

```composio
type: list
tool: GITHUB_LIST_FOLLOWERS_OF_THE_AUTHENTICATED_USER
path: followers
label: Mis seguidores
item: "{{login}}"
subtitle: "{{html_url}}"
link: "{{html_url}}"
limit: 5
empty: Sin seguidores.
refresh: manual
args:
  per_page: 5
```
