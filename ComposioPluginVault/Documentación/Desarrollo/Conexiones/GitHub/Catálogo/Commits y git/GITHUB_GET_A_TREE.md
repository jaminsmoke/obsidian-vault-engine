---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_TREE"
nombre: "List repository files and directories"
familia: "Commits y git"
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
  - "List repository files and directories"
---

# List repository files and directories

Tool `GITHUB_GET_A_TREE` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `table`, `list`, `value`, `form`
- **Recomendado**: `table` con ruta, tipo y tamaño
- **Limitaciones**: `tree_sha` acepta rama, tag, commit o SHA de árbol. Con `recursive: true` puede truncarse; revisa `truncated`.

## Árbol del repositorio

```composio
type: table
tool: GITHUB_GET_A_TREE
path: tree
label: Archivos y carpetas
limit: 30
empty: Sin entradas.
refresh: manual
columns:
  - label: Ruta
    path: path
  - label: Tipo
    path: type
  - label: Tamaño
    path: size
    format: number
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  tree_sha: main
  recursive: true
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_TREE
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
- key: tree_sha
  label: Tree sha
  default: main
  required: true
- key: recursive
  label: Recursivo
  type: checkbox
  default: true
args:
  recursive: true
```
