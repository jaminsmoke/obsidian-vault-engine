---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_UPDATE_ORG_ACTIONS_POLICY"
nombre: "Editar una política de Actions"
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
  - "Editar una política de Actions"
---

# Editar una política de Actions

Tool `GITHUB_ACTIONS_UPDATE_ORG_ACTIONS_POLICY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_UPDATE_ORG_ACTIONS_POLICY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. Solo cambia lo enviado; pasar de `evaluate` a `active` empieza a bloquear de verdad.

Cambia el nombre, las reglas o la aplicación de una política de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_UPDATE_ORG_ACTIONS_POLICY
label: Editar una política de Actions
description: Cambia el nombre, las reglas o la aplicación de una política de organización.
submit: Guardar política
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: policy_id
    label: "ID de la política"
    required: true
    default: "1"
  - key: name
    label: "Nombre"
  - key: enforcement
    label: "Aplicación"
    type: select
    options:
      - "disabled"
      - "active"
      - "evaluate"
    default: "evaluate"
```

> [!warning] Escritura
> Activar una política cambia lo que pueden hacer todos los repositorios de la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
