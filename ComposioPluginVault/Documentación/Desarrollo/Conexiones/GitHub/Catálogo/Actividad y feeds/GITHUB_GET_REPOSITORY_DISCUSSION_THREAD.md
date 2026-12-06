---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_DISCUSSION_THREAD"
nombre: "Get repository discussion thread"
familia: "Actividad y feeds"
tipo: "lectura"
bloque_recomendado:
  - fields
  - table
bloque_compatible:
  - value
  - fields
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
aliases:
  - "Discusión de repositorio"
---

# Discusión de repositorio

Tool `GITHUB_GET_REPOSITORY_DISCUSSION_THREAD` · lectura · Actividad y feeds.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_DISCUSSION_THREAD`
- **Familia**: Actividad y feeds
- **Bloques compatibles**: `value`, `fields`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `fields` para la cabecera y `table` para los comentarios
- **Limitaciones**: `owner`, `repo` y `discussion_number` son obligatorios. El número es local al repositorio y solo funciona si las Discussions están habilitadas. Los comentarios están en `comments.nodes`; `comments_first` y `replies_first` limitan la respuesta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Cabecera

```composio
type: fields
tool: GITHUB_GET_REPOSITORY_DISCUSSION_THREAD
label: Discusión
refresh: manual
props:
  - path: title
    label: Título
  - path: author.login
    label: Autor
  - path: category.name
    label: Categoría
  - path: createdAt
    label: Creada
    format: date
args:
  owner: vercel
  repo: next.js
  discussion_number: 32223
  comments_first: 3
  replies_first: 2
```

## Comentarios

```composio
type: table
tool: GITHUB_GET_REPOSITORY_DISCUSSION_THREAD
path: comments.nodes
label: Comentarios
limit: 10
refresh: manual
columns:
  - label: Autor
    path: author.login
  - label: Comentario
    path: body
    format: line
  - label: Respuesta
    path: isAnswer
    format: boolean
args:
  owner: vercel
  repo: next.js
  discussion_number: 32223
  comments_first: 10
  replies_first: 2
```
