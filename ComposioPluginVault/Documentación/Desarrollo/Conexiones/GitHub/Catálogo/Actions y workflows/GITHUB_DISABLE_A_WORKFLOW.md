---
tags:
  - composio
  - github-tool
slug: "GITHUB_DISABLE_A_WORKFLOW"
nombre: "Desactivar un workflow"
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
  - "Desactivar un workflow"
---

# Desactivar un workflow

Tool `GITHUB_DISABLE_A_WORKFLOW` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DISABLE_A_WORKFLOW`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `workflow_id` acepta el id numérico o el nombre del archivo (`ci.yml`); los runs en curso no se cancelan.

Desactiva un workflow para que no se dispare automáticamente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DISABLE_A_WORKFLOW
label: Desactivar un workflow
description: Desactiva un workflow para que no se dispare automáticamente.
submit: Desactivar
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
> Los disparadores automáticos dejan de ejecutarse hasta reactivarlo; es reversible. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
