---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_CREATE_ORG_ACTIONS_POLICY"
nombre: "Crear una política de Actions"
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
  - "Crear una política de Actions"
---

# Crear una política de Actions

Tool `GITHUB_ACTIONS_CREATE_ORG_ACTIONS_POLICY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_CREATE_ORG_ACTIONS_POLICY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `enforcement` puede ser `disabled`, `active` o `evaluate` (solo avisa); `rules` y `conditions` son objetos y listas que van en `args`.

Crea una política de Actions en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_CREATE_ORG_ACTIONS_POLICY
label: Crear una política de Actions
description: Crea una política de Actions en la organización.
submit: Crear política
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: name
    label: "Nombre"
    required: true
    default: "Solo acciones verificadas"
  - key: enforcement
    label: "Aplicación"
    type: select
    options:
      - "disabled"
      - "active"
      - "evaluate"
    required: true
    default: "evaluate"
args:
  rules:
    - type: required_workflows
      parameters:
        workflows: []
```

> [!warning] Escritura
> Una política `active` puede bloquear workflows existentes en toda la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
