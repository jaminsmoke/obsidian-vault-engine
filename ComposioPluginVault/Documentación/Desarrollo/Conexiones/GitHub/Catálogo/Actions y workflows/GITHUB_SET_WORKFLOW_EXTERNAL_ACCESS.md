---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_WORKFLOW_EXTERNAL_ACCESS"
nombre: "Permitir reutilizar workflows externos"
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
  - "Permitir reutilizar workflows externos"
---

# Permitir reutilizar workflows externos

Tool `GITHUB_SET_WORKFLOW_EXTERNAL_ACCESS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_WORKFLOW_EXTERNAL_ACCESS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `none` bloquea `uses:` de otros repositorios; `user` permite los de la misma cuenta y `organization` los de la organización.

Define desde dónde puede llamar workflows reutilizables un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_WORKFLOW_EXTERNAL_ACCESS
label: Permitir reutilizar workflows externos
description: Define desde dónde puede llamar workflows reutilizables un repositorio.
submit: Guardar acceso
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
  - key: access_level
    label: "Acceso"
    type: select
    options:
      - none
      - user
      - organization
    required: true
    default: "organization"
```

> [!warning] Escritura
> `none` rompe los workflows que reutilizan acciones o workflows de otros repositorios. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
