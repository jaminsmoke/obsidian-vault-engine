---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_DISABLE_SEL_REPO_SELFHOSTED_RUNNERS_ORG"
nombre: "Quitar runners propios a un repositorio"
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
  - "Quitar runners propios a un repositorio"
---

# Quitar runners propios a un repositorio

Tool `GITHUB_ACTIONS_DISABLE_SEL_REPO_SELFHOSTED_RUNNERS_ORG` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIONS_DISABLE_SEL_REPO_SELFHOSTED_RUNNERS_ORG`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, así que respondería 403. Los jobs con `runs-on: self-hosted` de ese repositorio quedan en cola sin runner.

Retira el acceso de un repositorio a los runners autohospedados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACTIONS_DISABLE_SEL_REPO_SELFHOSTED_RUNNERS_ORG
label: Quitar runners propios a un repositorio
description: Retira el acceso de un repositorio a los runners autohospedados.
submit: Quitar acceso
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: repository_id
    label: "ID del repositorio"
    required: true
    default: "123456789"
```

> [!danger] Escritura destructiva
> Los workflows de ese repositorio que usan runners propios dejan de ejecutarse. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
