---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_UPDATE_ISSUE_ARTIFACT"
nombre: "Actualizar artefacto de issue"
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
  - "Actualizar artefacto de issue"
---
# Actualizar artefacto de issue

Tool `GITHUB_ISSUES_UPDATE_ISSUE_ARTIFACT` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_UPDATE_ISSUE_ARTIFACT`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita `artifact_number` real; los issues probados no tenían artefactos.

Cambia el nombre o el contenido de un artefacto existente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_UPDATE_ISSUE_ARTIFACT
label: "Actualizar artefacto de issue"
description: "Cambia el nombre o el contenido de un artefacto existente."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: artifact_number
    label: "Número de artefacto"
    type: number
    required: true
    placeholder: "1"
  - key: name
    label: "Nombre"
    placeholder: "Plan de trabajo"
  - key: body
    label: "Contenido"
    type: textarea
    placeholder: "Pasos actualizados"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
