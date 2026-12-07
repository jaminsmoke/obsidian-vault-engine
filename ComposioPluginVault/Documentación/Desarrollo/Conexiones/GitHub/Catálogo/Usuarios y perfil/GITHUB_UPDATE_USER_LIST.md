---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_USER_LIST"
nombre: "Editar una lista de usuarios"
familia: "Usuarios y perfil"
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
  - "Editar una lista de usuarios"
---

# Editar una lista de usuarios

Tool `GITHUB_UPDATE_USER_LIST` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_USER_LIST`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Usa GraphQL y el node ID de la lista; `is_private` controla su visibilidad.

Cambia el nombre, la descripción o la visibilidad de una lista de usuarios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_USER_LIST
label: Editar una lista de usuarios
description: Cambia el nombre, la descripción o la visibilidad de una lista de usuarios.
submit: Guardar lista
result: notice
fields:
  - key: list_id
    label: "Node ID de la lista"
    required: true
  - key: name
    label: "Nombre"
  - key: description
    label: "Descripción"
  - key: is_private
    label: "Privada"
    type: checkbox
    default: "true"
```

> [!warning] Escritura
> Cambia la visibilidad de la lista y su nombre en toda la cuenta. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
