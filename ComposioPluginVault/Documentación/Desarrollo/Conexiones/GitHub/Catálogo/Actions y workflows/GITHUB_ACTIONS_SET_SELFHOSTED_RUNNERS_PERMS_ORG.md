---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_SELFHOSTED_RUNNERS_PERMS_ORG"
nombre: "Permitir runners autohospedados"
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
  - "Permitir runners autohospedados"
---

# Permitir runners autohospedados

Tool `GITHUB_ACTIONS_SET_SELFHOSTED_RUNNERS_PERMS_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_SELFHOSTED_RUNNERS_PERMS_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. `enabled_repositories` decide si todos, ninguno o solo los seleccionados pueden usar runners autohospedados de la organización.

Define qué repositorios pueden usar runners autohospedados de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_SELFHOSTED_RUNNERS_PERMS_ORG
label: Permitir runners autohospedados
description: Define qué repositorios pueden usar runners autohospedados de la organización.
submit: Guardar política
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: enabled_repositories
    label: "Repositorios"
    type: select
    options:
      - "all"
      - "selected"
      - "none"
    required: true
    default: "selected"
```

> [!warning] Escritura
> `none` corta los jobs de todos los repositorios que dependen de runners propios. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
