---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_A_REPOSITORY_COLLABORATOR"
nombre: "Quitar un colaborador de un repositorio"
familia: "Colaboradores e invitaciones"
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
  - "Quitar un colaborador de un repositorio"
---

# Quitar un colaborador de un repositorio

Tool `GITHUB_REMOVE_A_REPOSITORY_COLLABORATOR` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_A_REPOSITORY_COLLABORATOR`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Revoca el acceso de inmediato y el usuario debe ser colaborador existente; si no, responde 404.

Elimina a una persona de los colaboradores de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_A_REPOSITORY_COLLABORATOR
label: Quitar un colaborador de un repositorio
description: Elimina a una persona de los colaboradores de un repositorio.
submit: Quitar colaborador
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
```

> [!danger] Escritura
> Destructiva: retira el acceso al repositorio y puede cortar su trabajo en curso. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
