---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ISSUE_COMMENTS_FOR_A_REPOSITORY"
nombre: "Comentarios de todo el repositorio"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - list
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
estado: "completado"
aliases:
  - "Comentarios de todo el repositorio"
---
# Comentarios de todo el repositorio

Tool `GITHUB_LIST_ISSUE_COMMENTS_FOR_A_REPOSITORY` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ISSUE_COMMENTS_FOR_A_REPOSITORY`
- **Familia**: Issues
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: 5 comentarios en `ComposioHQ/composio` con el orden por defecto, cada uno con su `issue_url`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los comentarios de todos los issues del repositorio, ordenables por fecha de creación o actualización.

```composio
type: table
tool: GITHUB_LIST_ISSUE_COMMENTS_FOR_A_REPOSITORY
path: comments
label: Comentarios del repositorio
link: "{{html_url}}"
limit: 10
empty: Sin comentarios.
refresh: manual
columns:
  - label: Autor
    path: user.login
  - label: Texto
    path: body
    format: line
    link: true
  - label: Creado
    path: created_at
    format: relative
  - label: Issue
    path: issue_url
args:
  owner: ComposioHQ
  repo: composio
  sort: created
  direction: desc
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_ISSUE_COMMENTS_FOR_A_REPOSITORY
path: comments
label: Últimos comentarios
item: "{{user.login}}"
subtitle: "{{body}}"
link: "{{html_url}}"
limit: 10
empty: Sin comentarios.
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  per_page: 5
```
