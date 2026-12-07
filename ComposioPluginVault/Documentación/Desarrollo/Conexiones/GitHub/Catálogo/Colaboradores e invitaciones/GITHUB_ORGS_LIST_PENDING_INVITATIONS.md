---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_LIST_PENDING_INVITATIONS"
nombre: "Listar invitaciones pendientes"
familia: "Colaboradores e invitaciones"
tipo: "lectura"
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
  - "Listar invitaciones pendientes"
---

# Listar invitaciones pendientes

Tool `GITHUB_ORGS_LIST_PENDING_INVITATIONS` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_LIST_PENDING_INVITATIONS`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Requiere administración de la organización; `role` y `invitation_source` filtran por rol y por origen (miembro o SCIM).

Lista las invitaciones pendientes a una organización.

> [!note] Respuesta verificada
> En `SiberIA-Solutions` devuelve `{ "details": [] }`: no hay invitaciones pendientes.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_LIST_PENDING_INVITATIONS
label: Listar invitaciones pendientes
description: Lista las invitaciones pendientes a una organización.
submit: Listar pendientes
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
      - "all"
      - "admin"
      - "direct_member"
      - "billing_manager"
      - "hiring_manager"
    default: "all"
```
