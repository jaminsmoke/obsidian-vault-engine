---
tags:
  - composio
  - github-tool
slug: "GITHUB_REVIEW_PENDING_DEPLOYMENTS_FOR_A_WORKFLOW_RUN"
nombre: "Aprobar o rechazar despliegues"
familia: "Actions y workflows"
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
  - "Aprobar o rechazar despliegues"
---

# Aprobar o rechazar despliegues

Tool `GITHUB_REVIEW_PENDING_DEPLOYMENTS_FOR_A_WORKFLOW_RUN` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REVIEW_PENDING_DEPLOYMENTS_FOR_A_WORKFLOW_RUN`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `environment_ids` es una lista de ids de entorno y va en `args`; el run debe estar esperando aprobación en esos entornos. Aprobar **ejecuta** el despliegue.

Aprueba o rechaza los despliegues pendientes de un run.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REVIEW_PENDING_DEPLOYMENTS_FOR_A_WORKFLOW_RUN
label: Aprobar o rechazar despliegues
description: Aprueba o rechaza los despliegues pendientes de un run.
submit: Enviar revisión
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: run_id
    label: "ID del run"
    type: number
    required: true
    default: "123456789"
  - key: state
    label: "Decisión"
    type: select
    options:
      - approved
      - rejected
    required: true
    default: "approved"
  - key: comment
    label: "Comentario"
    type: textarea
    default: "Aprobado desde Obsidian"
args:
  environment_ids:
    - 123456789
```

> [!warning] Escritura
> Aprobar publica el despliegue en el entorno; rechazar lo cancela. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
