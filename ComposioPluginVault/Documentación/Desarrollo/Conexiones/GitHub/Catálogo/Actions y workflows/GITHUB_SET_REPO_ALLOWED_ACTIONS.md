---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_REPO_ALLOWED_ACTIONS"
nombre: "Permitir acciones en un repositorio"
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
  - "Permitir acciones en un repositorio"
---

# Permitir acciones en un repositorio

Tool `GITHUB_SET_REPO_ALLOWED_ACTIONS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_REPO_ALLOWED_ACTIONS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `patterns_allowed` es una lista de patrones y va en `args`; afecta solo a este repositorio.

Define qué acciones de terceros puede usar un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_REPO_ALLOWED_ACTIONS
label: Permitir acciones en un repositorio
description: Define qué acciones de terceros puede usar un repositorio.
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
  - key: github_owned_allowed
    label: "Permitir acciones de GitHub"
    type: checkbox
    default: "true"
  - key: verified_allowed
    label: "Permitir acciones verificadas"
    type: checkbox
    default: "true"
args:
  patterns_allowed:
    - "actions/*"
```

> [!warning] Escritura
> Los workflows con acciones fuera de la lista fallan al resolver el paso. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
