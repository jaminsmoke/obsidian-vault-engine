---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ENVIRONMENT_VARIABLES"
nombre: "Variables de un entorno"
familia: "Despliegues y Pages"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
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
  - "Variables de un entorno"
---

# Variables de un entorno

Tool `GITHUB_LIST_ENVIRONMENT_VARIABLES` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ENVIRONMENT_VARIABLES`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: El entorno no tiene variables: `total_count` es 0.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_ENVIRONMENT_VARIABLES
label: Variables de un entorno
refresh: manual
props:
  - path: total_count
    label: "Variables"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
