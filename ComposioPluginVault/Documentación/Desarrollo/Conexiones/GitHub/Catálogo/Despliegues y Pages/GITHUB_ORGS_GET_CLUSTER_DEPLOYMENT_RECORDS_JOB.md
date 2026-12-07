---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_GET_CLUSTER_DEPLOYMENT_RECORDS_JOB"
nombre: "Registros de despliegue por clúster"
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
estado: "parcial"
aliases:
  - "Registros de despliegue por clúster"
---

# Registros de despliegue por clúster

Tool `GITHUB_ORGS_GET_CLUSTER_DEPLOYMENT_RECORDS_JOB` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_GET_CLUSTER_DEPLOYMENT_RECORDS_JOB`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando existan datos; hoy la lectura no devuelve nada
- **Limitaciones**: Devuelve 404 en `SiberIA-Solutions`: los registros de despliegue por clúster son de GitHub Enterprise Cloud y la organización no los tiene.

Sin ejemplo: la organización no tiene registros de despliegue por clúster.
