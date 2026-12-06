---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_FOLLOWERS_OF_A_USER"
nombre: "List followers of a user"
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
  - "Seguidores de un usuario"
---

# Seguidores de un usuario

Tool `GITHUB_LIST_FOLLOWERS_OF_A_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_FOLLOWERS_OF_A_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `list` con `login` y enlace al perfil
- **Limitaciones**: `username` es obligatorio. La lista va en `followers`; el usuario debe existir.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Lista

```composio
type: list
tool: GITHUB_LIST_FOLLOWERS_OF_A_USER
path: followers
label: Seguidores
item: "{{login}}"
subtitle: "{{html_url}}"
link: "{{html_url}}"
limit: 5
empty: Sin seguidores.
refresh: manual
args:
  username: jaminsmoke
  per_page: 5
```

## Tabla

```composio
type: table
tool: GITHUB_LIST_FOLLOWERS_OF_A_USER
path: followers
label: Seguidores
link: "{{html_url}}"
limit: 10
refresh: manual
columns:
  - label: Usuario
    path: login
    link: true
  - label: Tipo
    path: type
args:
  username: jaminsmoke
  per_page: 10
```
