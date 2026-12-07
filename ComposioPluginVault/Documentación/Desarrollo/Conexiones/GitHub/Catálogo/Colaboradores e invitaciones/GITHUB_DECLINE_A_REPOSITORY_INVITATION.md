---
tags:
  - composio
  - github-tool
slug: "GITHUB_DECLINE_A_REPOSITORY_INVITATION"
nombre: "Rechazar una invitación de repositorio"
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
  - "Rechazar una invitación de repositorio"
---

# Rechazar una invitación de repositorio

Tool `GITHUB_DECLINE_A_REPOSITORY_INVITATION` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DECLINE_A_REPOSITORY_INVITATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo aplica a invitaciones pendientes de la cuenta autenticada; para invitar de nuevo hay que crear otra invitación.

Rechaza una invitación pendiente a un repositorio de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DECLINE_A_REPOSITORY_INVITATION
label: Rechazar una invitación de repositorio
description: Rechaza una invitación pendiente a un repositorio de la cuenta autenticada.
submit: Rechazar invitación
result: notice
fields:
  - key: invitation_id
    label: "ID de invitación"
    type: number
    required: true
```

> [!warning] Escritura
> Descarta la invitación; quien la envió tendrá que repetirla. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
