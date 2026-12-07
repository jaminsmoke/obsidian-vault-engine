---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_CHECK_IMMUTABLE_RELEASES"
nombre: "Check if immutable releases are enabled for a repository"
familia: "Releases y tags"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Check if immutable releases are enabled for a repository"
---

# Check if immutable releases are enabled for a repository

Tool `GITHUB_REPOS_CHECK_IMMUTABLE_RELEASES` · lectura · Releases y tags.

## Ficha

- **Bloques compatibles**: `value`, `fields`
- **Recomendado**: `value` con formato booleano
- **Limitaciones**: el usuario autenticado necesita acceso de administración de lectura al repositorio.

## Estado de inmutabilidad

```composio
type: value
tool: GITHUB_REPOS_CHECK_IMMUTABLE_RELEASES
path: enabled
label: Releases inmutables
format: boolean
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_REPOS_CHECK_IMMUTABLE_RELEASES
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
```
