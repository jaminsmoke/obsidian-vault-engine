---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_DISMISS_SUGGESTION"
nombre: "Descartar sugerencia de issue"
familia: "Issues"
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
  - "Descartar sugerencia de issue"
---
# Descartar sugerencia de issue

Tool `GITHUB_ISSUES_DISMISS_SUGGESTION` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_DISMISS_SUGGESTION`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Misma limitación que aprobar: la función no está disponible para estas cuentas y falta un `suggestion_id` real.

Descarta una sugerencia de cambio sin aplicarla al issue.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_DISMISS_SUGGESTION
label: "Descartar sugerencia de issue"
description: "Descarta una sugerencia de cambio sin aplicarla al issue."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: suggestion_id
    label: "Id de la sugerencia"
    required: true
    placeholder: "SUG_kwDO..."
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Descarta la sugerencia; hay que volver a crearla para recuperarla.
