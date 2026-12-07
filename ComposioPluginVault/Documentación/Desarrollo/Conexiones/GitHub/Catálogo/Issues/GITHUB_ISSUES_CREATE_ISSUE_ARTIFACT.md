---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_CREATE_ISSUE_ARTIFACT"
nombre: "Crear artefacto de issue"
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
  - "Crear artefacto de issue"
---
# Crear artefacto de issue

Tool `GITHUB_ISSUES_CREATE_ISSUE_ARTIFACT` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_CREATE_ISSUE_ARTIFACT`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Los artefactos de issue son una función nueva; ningún issue probado tenía artefactos, así que no hay respuesta de referencia.

Crea un artefacto dentro de un issue: un plan, un enlace o HTML incrustado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_CREATE_ISSUE_ARTIFACT
label: "Crear artefacto de issue"
description: "Crea un artefacto dentro de un issue: un plan, un enlace o HTML incrustado."
submit: Ejecutar
result: notice
fields:
  - key: issue_number
    label: "Número de issue"
    type: number
    required: true
    default: 1
  - key: name
    label: "Nombre"
    required: true
    default: Plan de trabajo
  - key: body
    label: "Contenido"
    type: textarea
    required: true
    placeholder: "Pasos para cerrar el issue"
  - key: type
    label: "Tipo"
    type: select
    default: plan
    options:
      - "generic"
      - "link"
      - "plan"
      - "embedded_html"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
