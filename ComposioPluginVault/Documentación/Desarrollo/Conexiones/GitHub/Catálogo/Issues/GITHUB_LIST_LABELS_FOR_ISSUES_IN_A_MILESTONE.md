---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_LABELS_FOR_ISSUES_IN_A_MILESTONE"
nombre: "Etiquetas de un milestone"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - table
  - list
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Etiquetas de un milestone"
---
# Etiquetas de un milestone

Tool `GITHUB_LIST_LABELS_FOR_ISSUES_IN_A_MILESTONE` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_LABELS_FOR_ISSUES_IN_A_MILESTONE`
- **Familia**: Issues
- **Bloques compatibles**: `table`, `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Datos verificados**: `details: [5]` en el milestone 1 `v0.6.0` de `jaminsmoke/hibernation-harness`: `tipo/spec`, `area/contrato`, `area/operativa`, `decision` y `area/camaras`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista las etiquetas que usan los issues de un milestone, con su descripción y color.

```composio
type: table
tool: GITHUB_LIST_LABELS_FOR_ISSUES_IN_A_MILESTONE
path: details
label: Etiquetas del milestone v0.6.0
limit: 20
empty: Sin etiquetas en el milestone.
refresh: manual
columns:
  - label: Etiqueta
    path: name
  - label: Descripción
    path: description
    format: line
  - label: Color
    path: color
args:
  owner: jaminsmoke
  repo: hibernation-harness
  milestone_number: 1
  per_page: 5
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_LABELS_FOR_ISSUES_IN_A_MILESTONE
path: details
label: Etiquetas del milestone
item: "{{name}}"
subtitle: "{{description}}"
limit: 20
empty: Sin etiquetas.
refresh: manual
args:
  owner: jaminsmoke
  repo: hibernation-harness
  milestone_number: 1
  per_page: 5
```
