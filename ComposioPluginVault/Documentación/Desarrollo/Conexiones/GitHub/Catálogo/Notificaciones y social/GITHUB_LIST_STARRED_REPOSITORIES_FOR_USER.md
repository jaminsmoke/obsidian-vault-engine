---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_STARRED_REPOSITORIES_FOR_USER"
nombre: "List starred repositories for a user"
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
  - "Destacados públicos de un usuario"
---

# Destacados públicos de un usuario

Tool `GITHUB_LIST_STARRED_REPOSITORIES_FOR_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_STARRED_REPOSITORIES_FOR_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con nombre, estrellas e idioma
- **Limitaciones**: `username` es obligatorio. Devuelve repositorios públicos; la lista va en `repositories`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_STARRED_REPOSITORIES_FOR_USER
path: repositories
label: Destacados públicos
link: "{{html_url}}"
limit: 10
empty: Sin repositorios destacados.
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
  - label: Actualizado
    path: updated_at
    format: relative
args:
  username: jaminsmoke
  per_page: 10
```
