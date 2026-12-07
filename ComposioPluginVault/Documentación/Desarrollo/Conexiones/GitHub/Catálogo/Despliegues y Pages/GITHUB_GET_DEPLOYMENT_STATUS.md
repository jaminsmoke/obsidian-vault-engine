---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DEPLOYMENT_STATUS"
nombre: "Estado de un despliegue"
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
  - "Estado de un despliegue"
---

# Estado de un despliegue

Tool `GITHUB_GET_DEPLOYMENT_STATUS` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_DEPLOYMENT_STATUS`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: `description` puede venir vacía aunque el estado sea `success`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_DEPLOYMENT_STATUS
label: Estado de un despliegue
refresh: manual
props:
  - path: id
    label: "Id"
  - path: state
    label: "Estado"
  - path: environment
    label: "Entorno"
  - path: created_at
    label: "Creado"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
