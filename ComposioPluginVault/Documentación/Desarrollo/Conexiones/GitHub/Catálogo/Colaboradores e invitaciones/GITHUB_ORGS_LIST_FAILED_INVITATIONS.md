---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_LIST_FAILED_INVITATIONS"
nombre: "Listar invitaciones fallidas"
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
  - "Listar invitaciones fallidas"
---

# Listar invitaciones fallidas

Tool `GITHUB_ORGS_LIST_FAILED_INVITATIONS` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_LIST_FAILED_INVITATIONS`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Requiere administración de la organización; solo incluye invitaciones que GitHub no pudo entregar.

Lista las invitaciones a la organización que fallaron.

> [!note] Respuesta verificada
> En `SiberIA-Solutions` devuelve `{ "details": [] }`: no hay invitaciones fallidas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_LIST_FAILED_INVITATIONS
label: Listar invitaciones fallidas
description: Lista las invitaciones a la organización que fallaron.
submit: Listar fallidas
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
```
