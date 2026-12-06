---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_COMMITS"
nombre: "List commits"
familia: "Commits y git"
tipo: "lectura"
bloque_recomendado:
  - table
  - timeline
bloque_compatible:
  - value
  - list
  - table
  - timeline
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
estado: "completado"
aliases:
  - "Commits"
---

# Commits

Tool `GITHUB_LIST_COMMITS` · lectura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_COMMITS`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `timeline`, `button`, `actions`
- **Recomendado**: `table` para columnas; `timeline` para la actividad reciente
- **Limitaciones**: Necesita `owner`/`repo` en `args`. La lista va en `commits`; sin array, `list`/`table` dan error.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


Últimos commits de `jaminsmoke/Freemings`:

```composio
type: table
tool: GITHUB_LIST_COMMITS
path: commits
label: Commits
link: "{{html_url}}"
limit: 10
empty: Sin commits.
refresh: manual
columns:
  - label: SHA
    path: sha
    format: short
    link: true
  - label: Mensaje
    path: commit.message
    format: line
  - label: Autor
    path: author.login
  - label: Fecha
    path: commit.author.date
    format: date
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 10
```

## Cronología de commits

Con fecha relativa («hace 2 días»), ideal para ver la actividad reciente:

```composio
type: timeline
tool: GITHUB_LIST_COMMITS
path: commits
label: Actividad reciente
item: "{{commit.message}}"
subtitle: "{{author.login}}"
datePath: commit.author.date
link: "{{html_url}}"
limit: 10
empty: Sin commits.
refresh: manual
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 10
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_COMMITS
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
- key: path
  label: Ruta
  placeholder: src/main.ts
- key: author
  label: Autor
  placeholder: jaminsmoke
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 10
```
