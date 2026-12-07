---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_REPOSITORY_INVITATION"
nombre: "Cambiar el permiso de una invitación"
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
  - "Cambiar el permiso de una invitación"
---

# Cambiar el permiso de una invitación

Tool `GITHUB_UPDATE_A_REPOSITORY_INVITATION` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_REPOSITORY_INVITATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo modifica invitaciones activas; `permissions` admite `read`, `write`, `maintain`, `triage` y `admin`, y el repositorio de prueba no tiene invitaciones.

Cambia el nivel de permiso de una invitación a repositorio todavía sin aceptar.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_REPOSITORY_INVITATION
label: Cambiar el permiso de una invitación
description: Cambia el nivel de permiso de una invitación a repositorio todavía sin aceptar.
submit: Actualizar invitación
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
  - key: permissions
    label: "Permiso"
    type: select
    options:
      - read
      - write
      - maintain
      - triage
      - admin
    required: true
    default: "read"
```

> [!warning] Escritura
> Puede elevar el permiso que recibirá la persona al aceptar. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
