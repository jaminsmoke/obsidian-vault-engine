---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_CODE_SCANNING_ANALYSIS"
nombre: "Borrar análisis de code scanning"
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
  - "Borrar análisis de code scanning"
---
# Borrar análisis de code scanning

Tool `GITHUB_DELETE_CODE_SCANNING_ANALYSIS` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_CODE_SCANNING_ANALYSIS`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita `analysis_id` y el texto exacto en `confirm_delete`; el id sale de la lista de análisis.

Elimina un análisis concreto del historial de code scanning.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_CODE_SCANNING_ANALYSIS
label: "Borrar análisis de code scanning"
description: "Elimina un análisis concreto del historial de code scanning."
submit: Ejecutar
result: notice
fields:
  - key: analysis_id
    label: "Id del análisis"
    type: number
    required: true
    placeholder: "123456"
  - key: confirm_delete
    label: "Confirmación"
    required: true
    default: confirm
    placeholder: "confirm"
args:
  owner: "jaminsmoke"
  repo: "PersonalBar"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra el análisis y sus resultados asociados.
