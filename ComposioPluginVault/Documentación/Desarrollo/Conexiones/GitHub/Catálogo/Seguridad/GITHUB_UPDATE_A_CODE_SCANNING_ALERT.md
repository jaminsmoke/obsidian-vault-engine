---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_CODE_SCANNING_ALERT"
nombre: "Actualizar alerta de code scanning"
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
  - "Actualizar alerta de code scanning"
---
# Actualizar alerta de code scanning

Tool `GITHUB_UPDATE_A_CODE_SCANNING_ALERT` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_CODE_SCANNING_ALERT`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Los repositorios disponibles no tienen alertas abiertas; `dismissed_reason` usa los textos exactos `false positive`, `won't fix` y `used in tests`.

Descarta o reabre una alerta de code scanning, con motivo y comentario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_CODE_SCANNING_ALERT
label: "Actualizar alerta de code scanning"
description: "Descarta o reabre una alerta de code scanning, con motivo y comentario."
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
    default: dismissed
    options:
      - "open"
      - "dismissed"
  - key: dismissed_reason
    label: "Motivo"
    type: select
    default: won't fix
    options:
      - "false positive"
      - "won't fix"
      - "used in tests"
  - key: dismissed_comment
    label: "Comentario"
  - key: create_request
    label: "Pedir revisión"
    type: checkbox
    default: false
args:
  owner: "jaminsmoke"
  repo: "PersonalBar"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
