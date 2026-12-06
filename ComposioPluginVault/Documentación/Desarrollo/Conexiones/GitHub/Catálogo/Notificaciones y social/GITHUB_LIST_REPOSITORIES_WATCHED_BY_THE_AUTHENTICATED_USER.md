---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORIES_WATCHED_BY_THE_AUTHENTICATED_USER"
nombre: "List repositories watched by the authenticated user"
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
  - "Mis repositorios observados"
---

# Mis repositorios observados

Tool `GITHUB_LIST_REPOSITORIES_WATCHED_BY_THE_AUTHENTICATED_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORIES_WATCHED_BY_THE_AUTHENTICATED_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con nombre y estrellas
- **Limitaciones**: No necesita `args`; la lista va en `details`, no en `repositories`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_REPOSITORIES_WATCHED_BY_THE_AUTHENTICATED_USER
path: details
label: Mis repositorios observados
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
  per_page: 10
```
