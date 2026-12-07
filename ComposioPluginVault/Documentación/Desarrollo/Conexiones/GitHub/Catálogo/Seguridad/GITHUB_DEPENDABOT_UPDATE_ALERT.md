---
tags:
  - composio
  - github-tool
slug: "GITHUB_DEPENDABOT_UPDATE_ALERT"
nombre: "Actualizar alerta de Dependabot"
familia: "Seguridad"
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
  - "Actualizar alerta de Dependabot"
---
# Actualizar alerta de Dependabot

Tool `GITHUB_DEPENDABOT_UPDATE_ALERT` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DEPENDABOT_UPDATE_ALERT`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `assignees` y `agent_assignment` son listas u objetos y van en `args`; el número de alerta es el del repositorio.

Descarta o reabre una alerta de Dependabot, con motivo, comentario y personas asignadas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DEPENDABOT_UPDATE_ALERT
label: "Actualizar alerta de Dependabot"
description: "Descarta o reabre una alerta de Dependabot, con motivo, comentario y personas asignadas."
submit: Ejecutar
result: notice
fields:
  - key: alert_number
    label: "Número de alerta"
    type: number
    required: true
    default: 50
  - key: state
    label: "Estado"
    type: select
    required: true
    default: dismissed
    options:
      - "dismissed"
      - "open"
  - key: dismissed_reason
    label: "Motivo"
    type: select
    default: tolerable_risk
    options:
      - "fix_started"
      - "inaccurate"
      - "no_bandwidth"
      - "not_used"
      - "tolerable_risk"
  - key: dismissed_comment
    label: "Comentario"
    placeholder: "Riesgo aceptado"
args:
  owner: "jaminsmoke"
  repo: "PersonalBar"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
