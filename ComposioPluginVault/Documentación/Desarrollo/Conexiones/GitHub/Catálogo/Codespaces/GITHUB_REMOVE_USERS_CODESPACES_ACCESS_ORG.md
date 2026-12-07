---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_USERS_CODESPACES_ACCESS_ORG"
nombre: "Quitar acceso a Codespaces a usuarios"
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
  - "Quitar acceso a Codespaces a usuarios"
---

# Quitar acceso a Codespaces a usuarios

Tool `GITHUB_REMOVE_USERS_CODESPACES_ACCESS_ORG` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_USERS_CODESPACES_ACCESS_ORG`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. GitHub lo marca como **obsoleto**; retira usuarios de la lista de acceso y no borra sus codespaces existentes.

Quita miembros de la lista con acceso a Codespaces de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_USERS_CODESPACES_ACCESS_ORG
label: Quitar acceso a Codespaces a usuarios
description: Quita miembros de la lista con acceso a Codespaces de la organización.
submit: Quitar usuarios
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
> Esos usuarios dejan de poder crear codespaces facturados a la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
