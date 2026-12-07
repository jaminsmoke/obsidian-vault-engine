---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_REPOSITORY_INVITATION"
nombre: "Borrar una invitación de repositorio"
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
  - "Borrar una invitación de repositorio"
---

# Borrar una invitación de repositorio

Tool `GITHUB_DELETE_A_REPOSITORY_INVITATION` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_REPOSITORY_INVITATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente y no afecta a colaboradores ya aceptados; para volver a invitar hay que crear otra invitación.

Elimina una invitación a repositorio que sigue sin aceptarse.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_REPOSITORY_INVITATION
label: Borrar una invitación de repositorio
description: Elimina una invitación a repositorio que sigue sin aceptarse.
submit: Borrar invitación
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
  - key: invitation_id
    label: "ID de invitación"
    type: number
    required: true
```

> [!warning] Escritura
> Anula la invitación sin avisar al invitado. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
