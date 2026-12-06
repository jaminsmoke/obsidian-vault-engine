---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORIES_STARRED_BY_THE_AUTHENTICATED_USER"
nombre: "List repositories starred by the authenticated user"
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
  - "Mis destacados"
---

# Mis destacados

Tool `GITHUB_LIST_REPOSITORIES_STARRED_BY_THE_AUTHENTICATED_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORIES_STARRED_BY_THE_AUTHENTICATED_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con nombre, estrellas e idioma
- **Limitaciones**: No necesita `args`; la lista va en `repositories`. `per_page` admite hasta 100.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_REPOSITORIES_STARRED_BY_THE_AUTHENTICATED_USER
path: repositories
label: Mis destacados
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
  per_page: 10
```
