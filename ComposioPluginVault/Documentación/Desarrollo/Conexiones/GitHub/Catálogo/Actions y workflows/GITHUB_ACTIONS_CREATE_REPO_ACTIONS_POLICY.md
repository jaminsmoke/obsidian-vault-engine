---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_CREATE_REPO_ACTIONS_POLICY"
nombre: "Crear una política en un repositorio"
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
  - "Crear una política en un repositorio"
---

# Crear una política en un repositorio

Tool `GITHUB_ACTIONS_CREATE_REPO_ACTIONS_POLICY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_CREATE_REPO_ACTIONS_POLICY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `rules` y `conditions` van en `args`; `enforcement: evaluate` permite probarla sin bloquear.

Crea una política de Actions en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_CREATE_REPO_ACTIONS_POLICY
label: Crear una política en un repositorio
description: Crea una política de Actions en un repositorio.
submit: Crear política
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
  - key: name
    label: "Nombre"
    required: true
    default: "Workflows obligatorios"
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
> Con `active` puede impedir que se ejecuten workflows del repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
