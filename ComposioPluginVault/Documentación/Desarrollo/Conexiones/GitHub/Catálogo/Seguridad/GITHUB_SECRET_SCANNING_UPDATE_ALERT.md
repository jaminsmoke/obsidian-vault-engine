---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECRET_SCANNING_UPDATE_ALERT"
nombre: "Actualizar alerta de secret scanning"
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
  - "Actualizar alerta de secret scanning"
---
# Actualizar alerta de secret scanning

Tool `GITHUB_SECRET_SCANNING_UPDATE_ALERT` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECRET_SCANNING_UPDATE_ALERT`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Ningún repositorio disponible tiene secret scanning activo, así que no hay alertas reales que actualizar.

Resuelve o reabre una alerta de secret scanning, con motivo y comentario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SECRET_SCANNING_UPDATE_ALERT
label: "Actualizar alerta de secret scanning"
description: "Resuelve o reabre una alerta de secret scanning, con motivo y comentario."
submit: Ejecutar
result: notice
fields:
  - key: alert_number
    label: "Número de alerta"
    type: number
    required: true
    default: 1
  - key: state
    label: "Estado"
    type: select
    required: true
    default: resolved
    options:
      - "open"
      - "resolved"
  - key: resolution
    label: "Resolución"
    type: select
    default: revoked
    options:
      - "false_positive"
      - "wont_fix"
      - "revoked"
      - "used_in_tests"
  - key: resolution_comment
    label: "Comentario"
    placeholder: "Clave rotada"
  - key: validity
    label: "Validez"
    type: select
    options:
      - "active"
      - "inactive"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
