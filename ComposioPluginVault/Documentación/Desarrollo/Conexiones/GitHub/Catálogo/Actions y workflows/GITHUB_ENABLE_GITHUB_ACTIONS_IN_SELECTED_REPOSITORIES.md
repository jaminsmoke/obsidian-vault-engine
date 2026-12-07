---
tags:
  - composio
  - github-tool
slug: "GITHUB_ENABLE_GITHUB_ACTIONS_IN_SELECTED_REPOSITORIES"
nombre: "Elegir los repositorios con Actions"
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
  - "Elegir los repositorios con Actions"
---

# Elegir los repositorios con Actions

Tool `GITHUB_ENABLE_GITHUB_ACTIONS_IN_SELECTED_REPOSITORIES` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ENABLE_GITHUB_ACTIONS_IN_SELECTED_REPOSITORIES`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. **Reemplaza** la lista completa de repositorios permitidos: `selected_repository_ids` son ids numéricos y van en `args`. Los omitidos pierden Actions.

Define qué repositorios de la organización pueden usar Actions.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ENABLE_GITHUB_ACTIONS_IN_SELECTED_REPOSITORIES
label: Elegir los repositorios con Actions
description: Define qué repositorios de la organización pueden usar Actions.
submit: Guardar repositorios
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
args:
  selected_repository_ids:
    - 123456789
```

> [!warning] Escritura
> Los repositorios fuera de la lista dejan de ejecutar workflows de inmediato. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
