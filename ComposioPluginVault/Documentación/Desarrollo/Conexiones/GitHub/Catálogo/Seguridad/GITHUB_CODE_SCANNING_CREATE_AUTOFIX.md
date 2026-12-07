---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SCANNING_CREATE_AUTOFIX"
nombre: "Crear autofix de una alerta"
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
  - "Crear autofix de una alerta"
---
# Crear autofix de una alerta

Tool `GITHUB_CODE_SCANNING_CREATE_AUTOFIX` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SCANNING_CREATE_AUTOFIX`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Solo funciona con alertas abiertas: los repositorios disponibles no tienen ninguna (30 en `PersonalBar` pasaron a cerradas), y una alerta corregida devuelve 400.

Pide a GitHub un parche automático para una alerta de code scanning abierta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SCANNING_CREATE_AUTOFIX
label: "Crear autofix de una alerta"
description: "Pide a GitHub un parche automático para una alerta de code scanning abierta."
submit: Ejecutar
result: notice
fields:
  - key: alert_number
    label: "Número de alerta"
    type: number
    required: true
    default: 1
args:
  owner: "jaminsmoke"
  repo: "PersonalBar"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
