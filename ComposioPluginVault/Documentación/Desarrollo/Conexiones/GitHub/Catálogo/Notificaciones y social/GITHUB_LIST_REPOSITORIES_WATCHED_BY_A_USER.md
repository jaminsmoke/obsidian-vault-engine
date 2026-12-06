---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORIES_WATCHED_BY_A_USER"
nombre: "List repositories watched by a user"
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
  - "Repositorios observados de un usuario"
---

# Repositorios observados de un usuario

Tool `GITHUB_LIST_REPOSITORIES_WATCHED_BY_A_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORIES_WATCHED_BY_A_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con nombre y estrellas
- **Limitaciones**: `username` es obligatorio. La lista va en `repositories`; puede venir vacía si el usuario no tiene repositorios observados públicos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_REPOSITORIES_WATCHED_BY_A_USER
path: repositories
label: Repositorios observados
link: "{{html_url}}"
limit: 10
empty: Sin repositorios observados.
refresh: manual
columns:
  - label: Repositorio
    path: full_name
    link: true
  - label: Estrellas
    path: stargazers_count
    format: text
  - label: Lenguaje
    path: language
args:
  username: jaminsmoke
  per_page: 10
```
