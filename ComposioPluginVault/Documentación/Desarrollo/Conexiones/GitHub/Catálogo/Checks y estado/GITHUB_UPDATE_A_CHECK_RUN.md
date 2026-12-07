---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_CHECK_RUN"
nombre: "Actualizar una comprobación"
familia: "Checks y estado"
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
  - "Actualizar una comprobación"
---

# Actualizar una comprobación

Tool `GITHUB_UPDATE_A_CHECK_RUN` · escritura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_CHECK_RUN`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. La API de comprobaciones exige un token de GitHub App: con el token de usuario de la conexión responde 403, así que solo se documenta el formulario. Ojo con los nombres: aquí la salida usa doble guion bajo (`output__summary`).

Cambia el estado, la conclusión o la salida de una comprobación existente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_CHECK_RUN
label: Actualizar una comprobación
description: Cambia el estado, la conclusión o la salida de una comprobación existente.
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: check_run_id
    label: "Id de la comprobación"
    type: number
    required: true
    default: 146378289226
  - key: status
    label: "Estado"
    type: select
    default: "completed"
    options:
      - "queued"
      - "in_progress"
      - "completed"
  - key: conclusion
    label: "Conclusión"
    type: select
    default: "success"
    options:
      - "action_required"
      - "cancelled"
      - "failure"
      - "neutral"
      - "success"
      - "skipped"
      - "stale"
      - "timed_out"
  - key: output__summary
    label: "Resumen"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
