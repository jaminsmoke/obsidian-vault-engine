---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_SET_CLUSTER_DEPLOYMENT_RECORDS"
nombre: "Fijar registros de despliegue por clúster"
familia: "Despliegues y Pages"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Fijar registros de despliegue por clúster"
---

# Fijar registros de despliegue por clúster

Tool `GITHUB_ORGS_SET_CLUSTER_DEPLOYMENT_RECORDS` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_SET_CLUSTER_DEPLOYMENT_RECORDS`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Los registros de despliegue por clúster son de GitHub Enterprise Cloud y `SiberIA-Solutions` no los tiene (404).

Sustituye los registros de despliegue de un clúster.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_SET_CLUSTER_DEPLOYMENT_RECORDS
label: Fijar registros de despliegue por clúster
description: Sustituye los registros de despliegue de un clúster.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
  - key: cluster
    label: "Clúster"
    required: true
    default: default
  - key: logical_environment
    label: "Entorno lógico"
    required: true
    default: production
args:
  deployments: []
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Sustituye el conjunto de registros de ese entorno lógico.
