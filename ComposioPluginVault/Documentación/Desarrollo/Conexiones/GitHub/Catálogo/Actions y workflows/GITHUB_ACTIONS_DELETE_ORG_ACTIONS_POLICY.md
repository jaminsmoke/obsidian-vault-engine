---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_DELETE_ORG_ACTIONS_POLICY"
nombre: "Borrar una política de Actions"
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
  - "Borrar una política de Actions"
---

# Borrar una política de Actions

Tool `GITHUB_ACTIONS_DELETE_ORG_ACTIONS_POLICY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_DELETE_ORG_ACTIONS_POLICY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. Es idempotente; los workflows que la política bloqueaba dejan de estarlo al desaparecer.

Elimina una política de Actions de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_DELETE_ORG_ACTIONS_POLICY
label: Borrar una política de Actions
description: Elimina una política de Actions de la organización.
submit: Borrar política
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
```

> [!danger] Escritura destructiva
> Se pierden las reglas y su historial de evaluación. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
