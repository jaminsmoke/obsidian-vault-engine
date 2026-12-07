---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_USER_LISTS_FOR_ITEM"
nombre: "Asignar un elemento a listas"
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
  - "Asignar un elemento a listas"
---

# Asignar un elemento a listas

Tool `GITHUB_UPDATE_USER_LISTS_FOR_ITEM` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_USER_LISTS_FOR_ITEM`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Usa GraphQL: `item_id` es el node ID del usuario o repositorio y `list_ids` la lista completa de listas a las que pertenece, así que reemplaza la pertenencia anterior.

Define a qué listas personales pertenece un usuario o repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_USER_LISTS_FOR_ITEM
label: Asignar un elemento a listas
description: Define a qué listas personales pertenece un usuario o repositorio.
submit: Guardar listas
result: notice
fields:
  - key: item_id
    label: "Node ID del elemento"
    required: true
args:
  list_ids:
    - LIST_NODE_ID
```

> [!warning] Escritura
> Reemplaza la pertenencia del elemento a las listas indicadas. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
