---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_CREATE_INVITATION"
nombre: "Invitar a una organización"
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
  - "Invitar a una organización"
---

# Invitar a una organización

Tool `GITHUB_ORGS_CREATE_INVITATION` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_CREATE_INVITATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y el token no tiene `admin:org`, así que la llamada daría 403. Hace falta `email` o `invitee_id`; `team_ids` va en `args` porque es una lista. La persona invitada recibe un correo o una notificación.

Invita a una persona a la organización por correo o por id de usuario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_CREATE_INVITATION
label: Invitar a una organización
description: Invita a una persona a la organización por correo o por id de usuario.
submit: Enviar invitación
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: role
    label: "Rol"
    type: select
    options:
      - direct_member
      - admin
      - billing_manager
      - reinstate
    required: true
    default: "direct_member"
  - key: email
    label: "Correo"
```

> [!warning] Escritura
> Envía una invitación real que, al aceptarse, da acceso a los repositorios de la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
