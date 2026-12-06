---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_BRANCHES"
nombre: "List branches"
familia: "Ramas"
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
  - "Ramas"
---

# Ramas

Tool `GITHUB_LIST_BRANCHES` · lectura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_BRANCHES`
- **Familia**: Repositorios
- **Bloques compatibles**: `table`, `list`, `button`, `actions`
- **Recomendado**: `table` con SHA corto
- **Limitaciones**: Necesita `owner`/`repo` en `args` (en inline, `args.owner=` y `args.repo=`). `protected` es booleano y se traduce con `format: boolean`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


```composio
type: table
tool: GITHUB_LIST_BRANCHES
path: branches
label: Ramas
limit: 20
empty: Sin ramas.
refresh: manual
columns:
  - label: Rama
    path: name
  - label: SHA
    path: commit.sha
    format: short
  - label: Protegida
    path: protected
    format: boolean
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 20
```

`protected` es booleano y se traduce con `format: boolean`.

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_BRANCHES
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
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 20
```
