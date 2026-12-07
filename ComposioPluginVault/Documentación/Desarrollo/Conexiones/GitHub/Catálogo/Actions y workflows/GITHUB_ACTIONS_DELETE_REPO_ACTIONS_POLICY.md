---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_DELETE_REPO_ACTIONS_POLICY"
nombre: "Borrar una política del repositorio"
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
  - "Borrar una política del repositorio"
---

# Borrar una política del repositorio

Tool `GITHUB_ACTIONS_DELETE_REPO_ACTIONS_POLICY` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_DELETE_REPO_ACTIONS_POLICY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Al borrarla, los workflows vuelven a regirse solo por la política de la organización.

Elimina una política de Actions de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_DELETE_REPO_ACTIONS_POLICY
label: Borrar una política del repositorio
description: Elimina una política de Actions de un repositorio.
submit: Borrar política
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
```

> [!danger] Escritura destructiva
> Desaparecen las reglas que bloqueaban o exigían workflows en ese repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
