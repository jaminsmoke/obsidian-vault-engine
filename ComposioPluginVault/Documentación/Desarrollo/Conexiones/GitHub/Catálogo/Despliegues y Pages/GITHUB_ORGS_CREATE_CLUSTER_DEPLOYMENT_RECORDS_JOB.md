---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_CREATE_CLUSTER_DEPLOYMENT_RECORDS_JOB"
nombre: "Crear trabajo de registros de despliegue"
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
  - "Crear trabajo de registros de despliegue"
---

# Crear trabajo de registros de despliegue

Tool `GITHUB_ORGS_CREATE_CLUSTER_DEPLOYMENT_RECORDS_JOB` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_CREATE_CLUSTER_DEPLOYMENT_RECORDS_JOB`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Los registros de despliegue por clúster son de GitHub Enterprise Cloud y `SiberIA-Solutions` no los tiene (404). `deployments` va en `args`.

Registra despliegues por clúster en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_CREATE_CLUSTER_DEPLOYMENT_RECORDS_JOB
label: Crear trabajo de registros de despliegue
description: Registra despliegues por clúster en la organización.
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

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
