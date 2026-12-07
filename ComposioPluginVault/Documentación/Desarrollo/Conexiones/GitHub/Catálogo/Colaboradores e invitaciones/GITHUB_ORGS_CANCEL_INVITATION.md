---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_CANCEL_INVITATION"
nombre: "Cancelar una invitación de organización"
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
  - "Cancelar una invitación de organización"
---

# Cancelar una invitación de organización

Tool `GITHUB_ORGS_CANCEL_INVITATION` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_CANCEL_INVITATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. `invitation_id` es texto y se obtiene de la lista de invitaciones pendientes; la organización de prueba no tiene ninguna, así que no hay un id real que probar.

Anula una invitación pendiente a la organización antes de que se acepte.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_CANCEL_INVITATION
label: Cancelar una invitación de organización
description: Anula una invitación pendiente a la organización antes de que se acepte.
submit: Cancelar invitación
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: invitation_id
    label: "ID de invitación"
    required: true
```

> [!danger] Escritura
> Destructiva: la invitación deja de ser válida y hay que volver a enviarla. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
