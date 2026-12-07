---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_USERS_TO_CODESPACES_ACCESS_FOR_ORGANIZATION"
nombre: "Dar acceso a Codespaces a usuarios"
familia: "Codespaces"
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
  - "Dar acceso a Codespaces a usuarios"
---

# Dar acceso a Codespaces a usuarios

Tool `GITHUB_ADD_USERS_TO_CODESPACES_ACCESS_FOR_ORGANIZATION` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_USERS_TO_CODESPACES_ACCESS_FOR_ORGANIZATION`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. GitHub marca este endpoint como **obsoleto** a favor de la política de acceso; `selected_usernames` es una lista y va en `args`.

Añade miembros a la lista con acceso a Codespaces facturados a la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_USERS_TO_CODESPACES_ACCESS_FOR_ORGANIZATION
label: Dar acceso a Codespaces a usuarios
description: Añade miembros a la lista con acceso a Codespaces facturados a la organización.
submit: Añadir usuarios
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
args:
  selected_usernames:
    - jaminsmoke
```

> [!warning] Escritura
> Da acceso a Codespaces que paga la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
