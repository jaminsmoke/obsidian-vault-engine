---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY"
nombre: "Quitar el límite de un repositorio"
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
  - "Quitar el límite de un repositorio"
---

# Quitar el límite de un repositorio

Tool `GITHUB_REMOVE_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Retira el límite del repositorio aunque no haya caducado; no afecta a otros repositorios.

Elimina la restricción de interacción de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY
label: Quitar el límite de un repositorio
description: Elimina la restricción de interacción de un repositorio.
submit: Quitar límite
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
```

> [!warning] Escritura
> Se reabre la interacción a cuentas nuevas en ese repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
