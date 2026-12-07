---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_DEPLOYMENT_STATUSES"
nombre: "Estados de un despliegue"
familia: "Despliegues y Pages"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - value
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
  - "Estados de un despliegue"
---

# Estados de un despliegue

Tool `GITHUB_LIST_DEPLOYMENT_STATUSES` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_DEPLOYMENT_STATUSES`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list` con los datos de la respuesta
- **Limitaciones**: Cada despliegue de Pages tiene un único estado `success` en este repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_LIST_DEPLOYMENT_STATUSES
path: deployment_statuses
label: Estados de un despliegue
item: "{{state}} · {{environment}}"
subtitle: "#{{id}}"
limit: 10
empty: Sin estados de despliegue.
args:
  owner: jaminsmoke
  repo: PersonalBar
```
