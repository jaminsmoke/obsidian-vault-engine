---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_LABELS_FOR_A_REPOSITORY"
nombre: "List labels for a repository"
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
  - "Etiquetas del repositorio"
---

# Etiquetas del repositorio

Tool `GITHUB_LIST_LABELS_FOR_A_REPOSITORY` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_LABELS_FOR_A_REPOSITORY`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Puede devolver una lista vacía si no hay etiquetas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_LABELS_FOR_A_REPOSITORY
path: labels
label: Etiquetas
limit: 10
empty: Sin etiquetas.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Color
    path: color
  - label: Descripción
    path: description
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
