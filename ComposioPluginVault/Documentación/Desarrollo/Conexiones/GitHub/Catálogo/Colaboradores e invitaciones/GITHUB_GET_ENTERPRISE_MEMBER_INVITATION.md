---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ENTERPRISE_MEMBER_INVITATION"
nombre: "Ver una invitación de miembro de empresa"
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
  - "Ver una invitación de miembro de empresa"
---

# Ver una invitación de miembro de empresa

Tool `GITHUB_GET_ENTERPRISE_MEMBER_INVITATION` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ENTERPRISE_MEMBER_INVITATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin empresa de verdad la respuesta es `{}`: la cuenta no tiene invitaciones pendientes ni acceso a la empresa indicada.

Devuelve la invitación pendiente de un usuario en una empresa.

> [!note] Respuesta verificada
> Con `enterprise_slug: "jaminsmoke"` y `user_login: "jaminsmoke"` devuelve `{}` sin error, que es la respuesta correcta cuando no hay invitación.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_ENTERPRISE_MEMBER_INVITATION
label: Ver una invitación de miembro de empresa
description: Devuelve la invitación pendiente de un usuario en una empresa.
submit: Ver invitación
result: notice
fields:
  - key: enterprise_slug
    label: "Slug de la empresa"
    required: true
    default: "jaminsmoke"
  - key: user_login
    label: "Usuario"
    required: true
    default: "jaminsmoke"

```
