---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_SEL_REPOS_SELFHOSTED_RUNNERS_ORG"
nombre: "Elegir repositorios con runners propios"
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
  - "Elegir repositorios con runners propios"
---

# Elegir repositorios con runners propios

Tool `GITHUB_ACTIONS_SET_SEL_REPOS_SELFHOSTED_RUNNERS_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_SEL_REPOS_SELFHOSTED_RUNNERS_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. **Reemplaza** la lista: `selected_repository_ids` son ids numéricos y van en `args`.

Define la lista completa de repositorios con acceso a runners autohospedados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_SEL_REPOS_SELFHOSTED_RUNNERS_ORG
label: Elegir repositorios con runners propios
description: Define la lista completa de repositorios con acceso a runners autohospedados.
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
> Los repositorios omitidos pierden el acceso de inmediato. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
