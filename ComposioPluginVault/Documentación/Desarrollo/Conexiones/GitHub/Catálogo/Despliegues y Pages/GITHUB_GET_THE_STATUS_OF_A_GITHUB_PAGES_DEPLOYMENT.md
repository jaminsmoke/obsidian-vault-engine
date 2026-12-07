---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_STATUS_OF_A_GITHUB_PAGES_DEPLOYMENT"
nombre: "Estado de un despliegue de Pages"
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
  - "Estado de un despliegue de Pages"
---

# Estado de un despliegue de Pages

Tool `GITHUB_GET_THE_STATUS_OF_A_GITHUB_PAGES_DEPLOYMENT` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_THE_STATUS_OF_A_GITHUB_PAGES_DEPLOYMENT`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Con el build legacy la API devuelve `status` como cadena vacía; no hay despliegue de Pages que consultar.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_THE_STATUS_OF_A_GITHUB_PAGES_DEPLOYMENT
label: Estado de un despliegue de Pages
refresh: manual
props:
  - path: status
    label: "Estado"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
