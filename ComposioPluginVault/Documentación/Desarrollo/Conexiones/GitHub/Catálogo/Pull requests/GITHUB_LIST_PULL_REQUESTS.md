---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PULL_REQUESTS"
nombre: "List pull requests"
familia: "Pull requests"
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
  - "Pull requests"
---

# Pull requests

Tool `GITHUB_LIST_PULL_REQUESTS` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PULL_REQUESTS`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `button`, `actions`
- **Recomendado**: `table` con enlace en el título
- **Limitaciones**: Necesita `owner`/`repo` en `args`. `state: all` trae abiertos y cerrados; la lista va en `pull_requests`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


Pull requests de `jaminsmoke/Freemings`:

```composio
type: table
tool: GITHUB_LIST_PULL_REQUESTS
path: pull_requests
label: Pull requests
link: "{{html_url}}"
limit: 10
empty: Sin pull requests.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
  - label: Estado
    path: state
  - label: Autor
    path: user.login
  - label: Creado
    path: created_at
    format: date
args:
  owner: jaminsmoke
  repo: Freemings
  state: all
  per_page: 10
```

Para comentar en un PR, usa [[GITHUB_CREATE_AN_ISSUE_COMMENT|Comentario]].

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_PULL_REQUESTS
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: Freemings
  required: true
- key: state
  label: Estado
  type: select
  default: all
  options:
  - open
  - closed
  - all
- key: head
  label: Head
  placeholder: user:branch
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  state: all
  per_page: 10
```
