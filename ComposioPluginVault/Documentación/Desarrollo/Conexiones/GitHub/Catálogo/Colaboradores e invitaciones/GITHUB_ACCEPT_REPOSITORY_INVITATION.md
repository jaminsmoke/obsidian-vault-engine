---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACCEPT_REPOSITORY_INVITATION"
nombre: "Aceptar una invitación de repositorio"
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
  - "Aceptar una invitación de repositorio"
---

# Aceptar una invitación de repositorio

Tool `GITHUB_ACCEPT_REPOSITORY_INVITATION` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACCEPT_REPOSITORY_INVITATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo funciona con una invitación **pendiente dirigida a la cuenta autenticada**; no sirve para aceptar en nombre de otra persona. La cuenta no tiene invitaciones pendientes, así que no hay id real.

Acepta una invitación pendiente a un repositorio de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ACCEPT_REPOSITORY_INVITATION
label: Aceptar una invitación de repositorio
description: Acepta una invitación pendiente a un repositorio de la cuenta autenticada.
submit: Aceptar invitación
result: notice
fields:
  - key: invitation_id
    label: "ID de invitación"
    type: number
    required: true
```

> [!warning] Escritura
> Aceptar otorga acceso al repositorio con el permiso que traiga la invitación. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
