---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_TAGS"
nombre: "List repository tags"
familia: "Releases y tags"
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
  - "List repository tags"
---

# List repository tags

Tool `GITHUB_LIST_REPOSITORY_TAGS` · lectura · Releases y tags.

## Ficha

- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`
- **Recomendado**: `table` con el SHA corto
- **Limitaciones**: La lista va en `tags`. El SHA es el del commit asociado al tag.

## Tags del repositorio

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_TAGS
path: tags
label: Tags
link: "https://github.com/jaminsmoke/obsidian-composio-tools/releases/tag/{{name}}"
limit: 20
empty: Sin tags.
refresh: manual
columns:
  - label: Tag
    path: name
  - label: SHA
    path: commit.sha
    format: short
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 20
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_REPOSITORY_TAGS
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
- key: per_page
  label: Resultados por página
  type: number
  default: 10
args:
  per_page: 20
```
