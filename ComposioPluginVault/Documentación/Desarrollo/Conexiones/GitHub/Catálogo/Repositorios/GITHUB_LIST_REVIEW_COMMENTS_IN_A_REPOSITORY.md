---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REVIEW_COMMENTS_IN_A_REPOSITORY"
nombre: "List review comments in a repository"
familia: "Repositorios"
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
  - "Comentarios de revisión del repositorio"
---

# Comentarios de revisión del repositorio

Tool `GITHUB_LIST_REVIEW_COMMENTS_IN_A_REPOSITORY` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REVIEW_COMMENTS_IN_A_REPOSITORY`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Puede estar vacío si no hay comentarios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REVIEW_COMMENTS_IN_A_REPOSITORY
path: comments
label: Comentarios de revisión
limit: 10
empty: Sin comentarios.
refresh: manual
columns:
  - label: Usuario
    path: user.login
  - label: Comentario
    path: body
    format: line
  - label: Fecha
    path: created_at
    format: relative
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
