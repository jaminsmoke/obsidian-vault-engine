---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_SET_SELF_HOSTED_RUNNERS_IN_GROUP_FOR_ORG"
nombre: "Definir los runners de un grupo"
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
  - "Definir los runners de un grupo"
---

# Definir los runners de un grupo

Tool `GITHUB_ACTIONS_SET_SELF_HOSTED_RUNNERS_IN_GROUP_FOR_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_SET_SELF_HOSTED_RUNNERS_IN_GROUP_FOR_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. **Reemplaza** la lista completa: `runners` es una lista de ids numéricos y va en `args`.

Establece todos los runners que pertenecen a un grupo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_SET_SELF_HOSTED_RUNNERS_IN_GROUP_FOR_ORG
label: Definir los runners de un grupo
description: Establece todos los runners que pertenecen a un grupo.
submit: Guardar runners
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: runner_group_id
    label: "ID del grupo"
    required: true
    default: "1"
args:
  runners:
    - 23
    - 24
```

> [!warning] Escritura
> Los runners omitidos salen del grupo y dejan de recibir jobs. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
