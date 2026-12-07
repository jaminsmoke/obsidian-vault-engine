---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_ORG_ALLOWED_ACTIONS"
nombre: "Permitir acciones en la organización"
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
  - "Permitir acciones en la organización"
---

# Permitir acciones en la organización

Tool `GITHUB_SET_ORG_ALLOWED_ACTIONS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_ORG_ALLOWED_ACTIONS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `patterns_allowed` es una lista de patrones (`owner/repo@*`) y va en `args`; los dos booleanos permiten acciones verificadas y de GitHub.

Define qué acciones de terceros puede usar la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_ORG_ALLOWED_ACTIONS
label: Permitir acciones en la organización
description: Define qué acciones de terceros puede usar la organización.
submit: Guardar política
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: github_owned_allowed
    label: "Permitir acciones de GitHub"
    type: checkbox
    default: "true"
  - key: verified_allowed
    label: "Permitir acciones verificadas"
    type: checkbox
    default: "true"
args:
  patterns_allowed:
    - "actions/*"
```

> [!warning] Escritura
> Restringir patrones rompe workflows que usan acciones no listadas. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
