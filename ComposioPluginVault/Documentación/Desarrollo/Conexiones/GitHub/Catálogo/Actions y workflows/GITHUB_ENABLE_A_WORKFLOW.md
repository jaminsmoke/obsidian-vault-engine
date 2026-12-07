---
tags:
  - composio
  - github-tool
slug: "GITHUB_ENABLE_A_WORKFLOW"
nombre: "Reactivar un workflow"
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
  - "Reactivar un workflow"
---

# Reactivar un workflow

Tool `GITHUB_ENABLE_A_WORKFLOW` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ENABLE_A_WORKFLOW`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `workflow_id` acepta id o nombre de archivo; solo funciona con workflows que existen en la rama por defecto.

Reactiva un workflow desactivado de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ENABLE_A_WORKFLOW
label: Reactivar un workflow
description: Reactiva un workflow desactivado de un repositorio.
submit: Reactivar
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
  - key: workflow_id
    label: "Workflow (id o archivo)"
    required: true
    default: "ci.yml"
```

> [!warning] Escritura
> Vuelve a permitir ejecuciones automáticas, incluidas las de push. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
