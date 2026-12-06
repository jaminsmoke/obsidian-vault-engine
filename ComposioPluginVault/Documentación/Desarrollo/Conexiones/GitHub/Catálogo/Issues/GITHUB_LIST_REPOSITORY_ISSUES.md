---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_ISSUES"
nombre: "List repository issues"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - list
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
  - "Issues"
---

# Issues

Tool `GITHUB_LIST_REPOSITORY_ISSUES` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ISSUES_ASSIGNED_TO_THE_AUTHENTICATED_USER` · `GITHUB_LIST_REPOSITORY_ISSUES`
- **Familia**: Repositorios
- **Bloques compatibles**: `list`, `table`, `button`, `actions`
- **Recomendado**: `list` con enlace y subtítulo de estado
- **Limitaciones**: Solo lectura. La lista va en `issues`; `list`/`table` exigen un array en `path`. Para un repo concreto, `GITHUB_LIST_REPOSITORY_ISSUES` necesita `owner`/`repo` en `args` (en inline, `args.owner=` y `args.repo=`).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Issues asignados a mí

```composio
type: list
tool: GITHUB_LIST_ISSUES_ASSIGNED_TO_THE_AUTHENTICATED_USER
path: issues
label: Mis issues
item: "#{{number}} {{title}}"
subtitle: "{{repository.full_name}} · {{state}}"
link: "{{html_url}}"
limit: 10
empty: Sin issues asignados.
refresh: manual
```

## Issues de un repositorio

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_ISSUES
path: issues
label: Issues
link: "{{html_url}}"
limit: 10
empty: Sin issues abiertos.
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
  state: open
  per_page: 10
```

Para responder en un issue, usa [[GITHUB_CREATE_AN_ISSUE_COMMENT|Comentario]].

---
← [[GitHub]] · [[GITHUB_GET_A_REPOSITORY|Repositorio]] →

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_REPOSITORY_ISSUES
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
  default: obsidian-composio-tools
  required: true
- key: state
  label: Estado
  type: select
  options:
  - open
  - closed
  - all
- key: labels
  label: Etiquetas
  placeholder: bug,ui
- key: per_page
  label: Resultados por página
  type: number
  default: 10
```
