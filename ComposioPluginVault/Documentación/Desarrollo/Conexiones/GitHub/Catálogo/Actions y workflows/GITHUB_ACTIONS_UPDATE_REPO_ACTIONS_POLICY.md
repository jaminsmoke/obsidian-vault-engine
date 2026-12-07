---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_UPDATE_REPO_ACTIONS_POLICY"
nombre: "Editar una política del repositorio"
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
  - "Editar una política del repositorio"
---

# Editar una política del repositorio

Tool `GITHUB_ACTIONS_UPDATE_REPO_ACTIONS_POLICY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_UPDATE_REPO_ACTIONS_POLICY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Los campos omitidos conservan su valor; el id de la política es el que devuelve la creación.

Cambia una política de Actions existente en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_UPDATE_REPO_ACTIONS_POLICY
label: Editar una política del repositorio
description: Cambia una política de Actions existente en un repositorio.
submit: Guardar política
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
> Pasar a `active` aplica las reglas a los workflows ya existentes. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
